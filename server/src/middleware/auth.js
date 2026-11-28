import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {getFirebaseAdminAuth} from "../config/firebase.js";

export async function authenticate(req,res,next){
 try{
  const header=req.headers.authorization||"";
  const token=header.startsWith("Bearer ")?header.slice(7):null;
  if(!token)return res.status(401).json({message:"Authentication required"});
  let user=null;
  try{
   const decoded=await getFirebaseAdminAuth().verifyIdToken(token);
   user=await User.findOne({$or:[{firebaseUid:decoded.uid},{email:decoded.email?.toLowerCase()}]});
   if(user&&!user.firebaseUid){user.firebaseUid=decoded.uid;await user.save();}
  }catch(firebaseError){
   const payload=jwt.verify(token,process.env.JWT_SECRET);
   user=await User.findById(payload.sub);
  }
  if(!user||user.status!=="active")return res.status(401).json({message:"Account is unavailable"});
  req.user=user;next();
 }catch(error){return res.status(401).json({message:"Invalid or expired session"});}
}
export function authorize(...roles){
 return (req,res,next)=>req.user&&roles.includes(req.user.role)?next():res.status(403).json({message:"You do not have permission to perform this action"});
}
