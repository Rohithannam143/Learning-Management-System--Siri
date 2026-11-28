import {Router} from "express";
import User from "../models/User.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const router=Router();router.use(authenticate,authorize("admin"));
router.get("/overview",asyncHandler(async(req,res)=>{
 const [users,courses,enrollments,pendingInstructors]=await Promise.all([
 User.countDocuments(),Course.countDocuments(),Enrollment.countDocuments(),User.countDocuments({role:"instructor",status:"pending"})
 ]);
 res.json({users,courses,enrollments,pendingInstructors});
}));
router.get("/users",asyncHandler(async(req,res)=>{
 const page=Math.max(1,Number(req.query.page)||1),limit=Math.min(100,Math.max(1,Number(req.query.limit)||25));
 const [items,total]=await Promise.all([User.find().select("-passwordHash").sort({createdAt:-1}).skip((page-1)*limit).limit(limit),User.countDocuments()]);
 res.json({items,total,page,pages:Math.ceil(total/limit)});
}));
router.patch("/users/:id/status",asyncHandler(async(req,res)=>{
 const status=req.body.status;
 if(!["active","pending","suspended"].includes(status))return res.status(400).json({message:"Invalid status"});
 const user=await User.findByIdAndUpdate(req.params.id,{status},{new:true}).select("-passwordHash");
 if(!user)return res.status(404).json({message:"User not found"});
 res.json({user});
}));
router.patch("/users/:id/role",asyncHandler(async(req,res)=>{
 const role=req.body.role;
 if(!["student","instructor","admin"].includes(role))return res.status(400).json({message:"Invalid role"});
 if(String(req.user.id)===req.params.id&&role!=="admin")return res.status(400).json({message:"You cannot remove your own admin role"});
 const user=await User.findByIdAndUpdate(req.params.id,{role,status:role==="instructor"?"active":"active"},{new:true}).select("-passwordHash");
 if(!user)return res.status(404).json({message:"User not found"});
 res.json({user});
}));
router.get("/courses",asyncHandler(async(req,res)=>{
 const items=await Course.find().populate("instructor","name email").sort({createdAt:-1});
 res.json({items});
}));
router.patch("/courses/:id/status",asyncHandler(async(req,res)=>{
 const status=req.body.status;
 if(!["draft","published","archived"].includes(status))return res.status(400).json({message:"Invalid status"});
 const course=await Course.findByIdAndUpdate(req.params.id,{status},{new:true});
 if(!course)return res.status(404).json({message:"Course not found"});
 res.json({course});
}));
router.get("/reports",asyncHandler(async(req,res)=>{
 const [usersByRole,coursesByStatus,monthlyEnrollments]=await Promise.all([
 User.aggregate([{$group:{_id:"$role",count:{$sum:1}}}]),
 Course.aggregate([{$group:{_id:"$status",count:{$sum:1}}}]),
 Enrollment.aggregate([{$group:{_id:{$dateToString:{format:"%Y-%m",date:"$createdAt"}},count:{$sum:1}}},{$sort:{_id:1}},{$limit:12}])
 ]);
 res.json({usersByRole,coursesByStatus,monthlyEnrollments});
}));
export default router;
