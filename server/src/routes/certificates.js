import {Router} from "express";
import Enrollment from "../models/Enrollment.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const router=Router();router.use(authenticate,authorize("student"));
router.get("/mine",asyncHandler(async(req,res)=>{
 const items=await Enrollment.find({student:req.user.id,status:"completed"}).populate({path:"course",populate:{path:"instructor",select:"name"}});
 res.json({items:items.map(item=>({id:item.id,course:item.course?.title,instructor:item.course?.instructor?.name,completedAt:item.completedAt,certificateCode:`EDU-${String(item.id).slice(-8).toUpperCase()}`}))});
}));
export default router;
