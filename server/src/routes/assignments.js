import {Router} from "express";
import {z} from "zod";
import Assignment from "../models/Assignment.js";
import Submission from "../models/Submission.js";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const router=Router();router.use(authenticate);
const owns=async(courseId,user)=>{const course=await Course.findById(courseId);return course&&(user.role==="admin"||String(course.instructor)===user.id)?course:null;};
router.get("/course/:courseId",asyncHandler(async(req,res)=>{
 const course=await Course.findById(req.params.courseId);if(!course)return res.status(404).json({message:"Course not found"});
 const isOwner=req.user.role==="admin"||String(course.instructor)===req.user.id;
 const enrolled=await Enrollment.exists({course:course.id,student:req.user.id});
 if(!isOwner&&!enrolled)return res.status(403).json({message:"Enroll in this course to view assignments"});
 const filter={course:course.id};if(!isOwner)filter.status="published";
 const items=await Assignment.find(filter).sort({dueAt:1});
 res.json({items});
}));
router.post("/course/:courseId",authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const course=await owns(req.params.courseId,req.user);if(!course)return res.status(404).json({message:"Course not found or not yours"});
 const parsed=z.object({title:z.string().min(3).max(140),description:z.string().min(10).max(5000),dueAt:z.string().datetime().optional(),maxPoints:z.number().min(1).max(10000).optional()}).safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Invalid assignment details",errors:parsed.error.flatten().fieldErrors});
 const item=await Assignment.create({...parsed.data,dueAt:parsed.data.dueAt?new Date(parsed.data.dueAt):null,course:course.id,instructor:req.user.id,status:"published"});
 res.status(201).json({assignment:item});
}));
router.post("/:id/submit",authorize("student"),asyncHandler(async(req,res)=>{
 const assignment=await Assignment.findOne({_id:req.params.id,status:"published"});
 if(!assignment)return res.status(404).json({message:"Assignment not found"});
 if(assignment.dueAt&&assignment.dueAt<new Date())return res.status(400).json({message:"Submission deadline has passed"});
 const enrolled=await Enrollment.exists({course:assignment.course,student:req.user.id,status:"active"});
 if(!enrolled)return res.status(403).json({message:"You must be enrolled to submit"});
 const parsed=z.object({answer:z.string().trim().min(1).max(10000)}).safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Please enter your answer"});
 const submission=await Submission.findOneAndUpdate({assignment:assignment.id,student:req.user.id},{...parsed.data,submittedAt:new Date(),grade:null,feedback:""},{upsert:true,new:true,setDefaultsOnInsert:true});
 res.status(201).json({submission});
}));
router.get("/:id/submissions",authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const assignment=await Assignment.findById(req.params.id);if(!assignment)return res.status(404).json({message:"Assignment not found"});
 if(req.user.role!=="admin"&&String(assignment.instructor)!==req.user.id)return res.status(403).json({message:"Not your assignment"});
 const items=await Submission.find({assignment:assignment.id}).populate("student","name email").sort({submittedAt:-1});res.json({items});
}));
router.patch("/submissions/:id/grade",authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const submission=await Submission.findById(req.params.id).populate("assignment");if(!submission)return res.status(404).json({message:"Submission not found"});
 if(req.user.role!=="admin"&&String(submission.assignment.instructor)!==req.user.id)return res.status(403).json({message:"Not your submission"});
 const parsed=z.object({grade:z.number().min(0).max(submission.assignment.maxPoints),feedback:z.string().max(3000).optional()}).safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Invalid grade"});
 submission.grade=parsed.data.grade;submission.feedback=parsed.data.feedback||"";submission.gradedAt=new Date();await submission.save();res.json({submission});
}));
export default router;
