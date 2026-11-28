import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function authenticate(req,res,next){
 try{
  const header=req.headers.authorization||"";
  const token=header.startsWith("Bearer ")?header.slice(7):null;
  if(!token)return res.status(401).json({message:"Authentication required"});
  const payload=jwt.verify(token,process.env.JWT_SECRET);
  const user=await User.findById(payload.sub);
  if(!user||user.status!=="active")return res.status(401).json({message:"Account is unavailable"});
  req.user=user; next();
 }catch(error){return res.status(401).json({message:"Invalid or expired session"});}
}
export function authorize(...roles){
 return (req,res,next)=>req.user&&roles.includes(req.user.role)?next():res.status(403).json({message:"You do not have permission to perform this action"});
}
