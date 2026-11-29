import {Router} from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {z} from "zod";
import User from "../models/User.js";
import AuthChallenge from "../models/AuthChallenge.js";
import {authenticate} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {generateCode,hashCode,sendOtp,verifyCaptcha} from "../services/authSecurity.js";
const router=Router();
const registerSchema=z.object({name:z.string().trim().min(2).max(80),email:z.string().email().max(160),password:z.string().min(8).max(72),captchaToken:z.string().min(1)});
const loginSchema=z.object({email:z.string().email().max(160),password:z.string().min(8).max(72),captchaToken:z.string().min(1)});
const otpSchema=z.object({email:z.string().email().max(160),code:z.string().regex(/^\d{6}$/)});
const profileSchema=z.object({name:z.string().trim().min(2).max(80),bio:z.string().trim().max(500).optional(),avatarUrl:z.string().trim().max(500).url().or(z.literal("")).optional()});
function issueToken(user){
 if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error("JWT_SECRET must contain at least 32 characters");
 return jwt.sign({sub:user.id},process.env.JWT_SECRET,{algorithm:"HS256",expiresIn:process.env.JWT_EXPIRES_IN||"1d",issuer:"edusphere-lms",audience:"edusphere-client"});
}
async function createChallenge({email,purpose,name="",passwordHash=""}){
 const now=new Date();const existing=await AuthChallenge.findOne({email,purpose});
 if(existing&&existing.resendAfter>now)throw Object.assign(new Error("Please wait before requesting another code"),{statusCode:429});
 const code=generateCode();
 await AuthChallenge.findOneAndUpdate({email,purpose},{email,purpose,name,passwordHash,codeHash:hashCode(code),expiresAt:new Date(now.getTime()+10*60*1000),attempts:0,resendAfter:new Date(now.getTime()+60*1000)},{upsert:true,new:true,setDefaultsOnInsert:true});
 try{await sendOtp(email,code,purpose);}catch(error){await AuthChallenge.deleteOne({email,purpose});throw error;}
}
router.post("/register",asyncHandler(async(req,res)=>{
 const parsed=registerSchema.safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Please check your details",errors:parsed.error.flatten().fieldErrors});
 const {name,email,password,captchaToken}=parsed.data;const normalized=email.toLowerCase();
 await verifyCaptcha(captchaToken,req.ip);
 if(await User.exists({email:normalized}))return res.status(409).json({message:"An account with this email already exists"});
 const passwordHash=await bcrypt.hash(password,Number(process.env.BCRYPT_ROUNDS)||12);
 await createChallenge({email:normalized,purpose:"register",name,passwordHash});
 res.status(202).json({message:"Verification code sent to your email",email:normalized,expiresIn:600});
}));
router.post("/register/verify",asyncHandler(async(req,res)=>{
 const parsed=otpSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter the 6-digit verification code"});
 const email=parsed.data.email.toLowerCase();const challenge=await AuthChallenge.findOne({email,purpose:"register"}).select("+codeHash");
 if(!challenge||challenge.expiresAt<=new Date())return res.status(400).json({message:"Code expired. Please register again."});
 if(challenge.attempts>=5){await AuthChallenge.deleteOne({_id:challenge._id});return res.status(429).json({message:"Too many incorrect attempts. Please register again."});}
 if(hashCode(parsed.data.code)!==challenge.codeHash){challenge.attempts+=1;await challenge.save();return res.status(400).json({message:"Incorrect verification code"});}
 if(await User.exists({email}))return res.status(409).json({message:"An account with this email already exists"});
 const user=await User.create({name:challenge.name,email,passwordHash:challenge.passwordHash,role:"student",status:"active"});
 await AuthChallenge.deleteOne({_id:challenge._id});
 res.status(201).json({token:issueToken(user),user:user.toSafeJSON()});
}));
router.post("/register/resend",asyncHandler(async(req,res)=>{
 const parsed=z.object({email:z.string().email()}).safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter a valid email"});
 const email=parsed.data.email.toLowerCase();const challenge=await AuthChallenge.findOne({email,purpose:"register"});
 if(!challenge||challenge.expiresAt<=new Date())return res.status(404).json({message:"Registration session expired. Please register again."});
 await createChallenge({email,purpose:"register",name:challenge.name,passwordHash:challenge.passwordHash});
 res.json({message:"A new verification code has been sent"});
}));
router.post("/login",asyncHandler(async(req,res)=>{
 const parsed=loginSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter a valid email, password and CAPTCHA"});
 const {email,password,captchaToken}=parsed.data;const normalized=email.toLowerCase();
 await verifyCaptcha(captchaToken,req.ip);
 const user=await User.findOne({email:normalized}).select("+passwordHash");
 const valid=user?.passwordHash&&await bcrypt.compare(password,user.passwordHash);
 if(!valid)return res.status(401).json({message:"Email or password is incorrect"});
 if(user.status!=="active")return res.status(403).json({message:"Your account is not active"});
 await createChallenge({email:normalized,purpose:"login"});
 res.status(202).json({message:"Sign-in code sent to your email",email:normalized,expiresIn:600});
}));
router.post("/login/verify",asyncHandler(async(req,res)=>{
 const parsed=otpSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter the 6-digit verification code"});
 const email=parsed.data.email.toLowerCase();const challenge=await AuthChallenge.findOne({email,purpose:"login"}).select("+codeHash");
 if(!challenge||challenge.expiresAt<=new Date())return res.status(400).json({message:"Code expired. Please sign in again."});
 if(challenge.attempts>=5){await AuthChallenge.deleteOne({_id:challenge._id});return res.status(429).json({message:"Too many incorrect attempts. Please sign in again."});}
 if(hashCode(parsed.data.code)!==challenge.codeHash){challenge.attempts+=1;await challenge.save();return res.status(400).json({message:"Incorrect verification code"});}
 const user=await User.findOne({email});await AuthChallenge.deleteOne({_id:challenge._id});
 if(!user||user.status!=="active")return res.status(403).json({message:"Your account is not active"});
 res.json({token:issueToken(user),user:user.toSafeJSON()});
}));
router.post("/login/resend",asyncHandler(async(req,res)=>{
 const parsed=z.object({email:z.string().email()}).safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter a valid email"});
 const email=parsed.data.email.toLowerCase();const challenge=await AuthChallenge.findOne({email,purpose:"login"});
 if(!challenge||challenge.expiresAt<=new Date())return res.status(404).json({message:"Sign-in session expired. Please sign in again."});
 await createChallenge({email,purpose:"login"});res.json({message:"A new verification code has been sent"});
}));
router.get("/me",authenticate,(req,res)=>res.json({user:req.user.toSafeJSON()}));
router.patch("/profile",authenticate,asyncHandler(async(req,res)=>{
 const parsed=profileSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Please check your profile details",errors:parsed.error.flatten().fieldErrors});
 Object.assign(req.user,parsed.data);await req.user.save();res.json({user:req.user.toSafeJSON()});
}));
router.patch("/password",authenticate,asyncHandler(async(req,res)=>{
 const parsed=z.object({currentPassword:z.string().min(8).max(72),newPassword:z.string().min(8).max(72)}).safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Enter your current password and a new password of at least 8 characters"});
 const user=await User.findById(req.user.id).select("+passwordHash");
 if(!user.passwordHash||!await bcrypt.compare(parsed.data.currentPassword,user.passwordHash))return res.status(400).json({message:"Current password is incorrect"});
 if(parsed.data.currentPassword===parsed.data.newPassword)return res.status(400).json({message:"Choose a password different from your current one"});
 user.passwordHash=await bcrypt.hash(parsed.data.newPassword,Number(process.env.BCRYPT_ROUNDS)||12);await user.save();res.json({message:"Password updated successfully"});
}));
export default router;
