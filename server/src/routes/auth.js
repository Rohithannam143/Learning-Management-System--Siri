import {Router} from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {z} from "zod";
import User from "../models/User.js";
import {authenticate} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const router=Router();
const registerSchema=z.object({name:z.string().trim().min(2).max(80),email:z.string().email().max(160),password:z.string().min(8).max(72)});
const loginSchema=z.object({email:z.string().email().max(160),password:z.string().min(8).max(72)});
const profileSchema=z.object({name:z.string().trim().min(2).max(80),bio:z.string().trim().max(500).optional(),avatarUrl:z.string().trim().max(500).url().or(z.literal("")).optional()});
function issueToken(user){
 if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32)throw new Error("JWT_SECRET must contain at least 32 characters");
 return jwt.sign({sub:user.id},process.env.JWT_SECRET,{algorithm:"HS256",expiresIn:process.env.JWT_EXPIRES_IN||"1d",issuer:"edusphere-lms",audience:"edusphere-client"});
}
router.post("/register",asyncHandler(async(req,res)=>{
 const parsed=registerSchema.safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Please check your details",errors:parsed.error.flatten().fieldErrors});
 const {name,email,password}=parsed.data;const normalized=email.toLowerCase();
 if(await User.exists({email:normalized}))return res.status(409).json({message:"An account with this email already exists"});
 const passwordHash=await bcrypt.hash(password,Number(process.env.BCRYPT_ROUNDS)||12);
 const user=await User.create({name,email:normalized,passwordHash,role:"student",status:"active"});
 res.status(201).json({token:issueToken(user),user:user.toSafeJSON()});
}));
router.post("/login",asyncHandler(async(req,res)=>{
 const parsed=loginSchema.safeParse(req.body);if(!parsed.success)return res.status(400).json({message:"Enter a valid email and password"});
 const {email,password}=parsed.data;const normalized=email.toLowerCase();
 const user=await User.findOne({email:normalized}).select("+passwordHash");
 const valid=user?.passwordHash&&await bcrypt.compare(password,user.passwordHash);
 if(!valid)return res.status(401).json({message:"Email or password is incorrect"});
 if(user.status!=="active")return res.status(403).json({message:"Your account is not active"});
 res.json({token:issueToken(user),user:user.toSafeJSON()});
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
