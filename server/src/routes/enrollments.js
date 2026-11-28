import {Router} from "express";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";

const router=Router();
router.use(authenticate);
router.post("/:courseId",authorize("student"),asyncHandler(async(req,res)=>{
 const course=await Course.findOne({_id:req.params.courseId,status:"published"});
 if(!course)return res.status(404).json({message:"Published course not found"});
 const enrollment=await Enrollment.findOneAndUpdate({student:req.user.id,course:course.id},{$setOnInsert:{student:req.user.id,course:course.id}},{upsert:true,new:true});
 res.status(201).json({enrollment});
}));
router.get("/mine",authorize("student"),asyncHandler(async(req,res)=>{
 const items=await Enrollment.find({student:req.user.id,status:{$ne:"cancelled"}}).populate({path:"course",populate:{path:"instructor",select:"name"}});
 res.json({items});
}));
router.patch("/:id/lessons/:lessonId/complete",authorize("student"),asyncHandler(async(req,res)=>{
 const enrollment=await Enrollment.findOne({_id:req.params.id,student:req.user.id}).populate("course");
 if(!enrollment)return res.status(404).json({message:"Enrollment not found"});
 const lessonExists=enrollment.course.lessons.some(lesson=>String(lesson._id)===req.params.lessonId);
 if(!lessonExists)return res.status(404).json({message:"Lesson not found"});
 if(!enrollment.completedLessons.some(id=>String(id)===req.params.lessonId))enrollment.completedLessons.push(req.params.lessonId);
 const total=enrollment.course.lessons.length;
 enrollment.progress=total?Math.round(enrollment.completedLessons.length/total*100):0;
 if(enrollment.progress===100){enrollment.status="completed";enrollment.completedAt=new Date();}
 await enrollment.save();res.json({enrollment});
}));
router.get("/instructor/overview",authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const owned=await Course.find(req.user.role==="admin"?{}:{instructor:req.user.id}).select("_id");
 const ids=owned.map(c=>c._id);
 const [courseCount,students]=await Promise.all([Course.countDocuments({_id:{$in:ids}}),Enrollment.countDocuments({course:{$in:ids}})]);
 res.json({courseCount,studentCount:students});
}));
export default router;
