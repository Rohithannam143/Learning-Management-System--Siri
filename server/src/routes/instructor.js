import {Router} from "express";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const router=Router();router.use(authenticate,authorize("instructor","admin"));
router.get("/courses",asyncHandler(async(req,res)=>{
 const filter=req.user.role==="admin"?{}:{instructor:req.user.id};
 const items=await Course.find(filter).populate("instructor","name email").sort({updatedAt:-1});
 res.json({items});
}));
router.get("/students",asyncHandler(async(req,res)=>{
 const owned=await Course.find(req.user.role==="admin"?{}:{instructor:req.user.id}).select("_id");
 const items=await Enrollment.find({course:{$in:owned.map(c=>c._id)}}).populate("student","name email").populate("course","title").sort({createdAt:-1});
 res.json({items});
}));
export default router;
