import {Router} from "express";
import {z} from "zod";
import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";
import {authenticate,authorize} from "../middleware/auth.js";
import {asyncHandler} from "../utils/asyncHandler.js";

const router=Router();
const courseInput=z.object({
 title:z.string().trim().min(4).max(120),subtitle:z.string().max(180).optional(),
 description:z.string().min(20),category:z.string().min(2),level:z.enum(["Beginner","Intermediate","Advanced"]).optional(),
 thumbnailUrl:z.string().url().or(z.literal("")).optional(),price:z.number().min(0).optional(),
 tags:z.array(z.string()).optional()
});
const slugify=value=>value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");

router.get("/",asyncHandler(async(req,res)=>{
 const {q,category,level,page="1",limit="12"}=req.query;
 const filter={status:"published"};
 if(category)filter.category=category;
 if(level)filter.level=level;
 if(q)filter.$text={$search:String(q)};
 const pageNumber=Math.max(1,Number(page)||1),pageSize=Math.min(50,Math.max(1,Number(limit)||12));
 const [items,total]=await Promise.all([
  Course.find(filter).populate("instructor","name avatarUrl").sort({createdAt:-1}).skip((pageNumber-1)*pageSize).limit(pageSize),
  Course.countDocuments(filter)
 ]);
 res.json({items,total,page:pageNumber,pages:Math.ceil(total/pageSize)});
}));
router.get("/:id",asyncHandler(async(req,res)=>{
 const course=await Course.findOne({_id:req.params.id,status:"published"}).populate("instructor","name bio avatarUrl");
 if(!course)return res.status(404).json({message:"Course not found"});
 res.json({course});
}));
router.post("/",authenticate,authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const parsed=courseInput.safeParse(req.body);
 if(!parsed.success)return res.status(400).json({message:"Invalid course details",errors:parsed.error.flatten().fieldErrors});
 const base=slugify(parsed.data.title),slug=base+"-"+Date.now().toString(36);
 const course=await Course.create({...parsed.data,slug,instructor:req.user.id,status:"draft"});
 res.status(201).json({course});
}));
router.patch("/:id",authenticate,authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const course=await Course.findById(req.params.id);
 if(!course)return res.status(404).json({message:"Course not found"});
 if(req.user.role!=="admin"&&String(course.instructor)!==req.user.id)return res.status(403).json({message:"You can only edit your own courses"});
 const allowed=["title","subtitle","description","category","level","thumbnailUrl","price","tags","lessons","status"];
 for(const key of allowed)if(req.body[key]!==undefined)course[key]=req.body[key];
 await course.save();res.json({course});
}));
router.post("/:id/publish",authenticate,authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const course=await Course.findById(req.params.id);
 if(!course)return res.status(404).json({message:"Course not found"});
 if(req.user.role!=="admin"&&String(course.instructor)!==req.user.id)return res.status(403).json({message:"Not your course"});
 if(!course.lessons.length)return res.status(400).json({message:"Add at least one lesson before publishing"});
 course.status="published";await course.save();res.json({course});
}));
router.delete("/:id",authenticate,authorize("instructor","admin"),asyncHandler(async(req,res)=>{
 const course=await Course.findById(req.params.id);
 if(!course)return res.status(404).json({message:"Course not found"});
 if(req.user.role!=="admin"&&String(course.instructor)!==req.user.id)return res.status(403).json({message:"Not your course"});
 course.status="archived";await course.save();res.json({message:"Course archived"});
}));
router.get("/:id/enrollment",authenticate,asyncHandler(async(req,res)=>{
 const enrollment=await Enrollment.findOne({course:req.params.id,student:req.user.id});
 res.json({enrolled:Boolean(enrollment),enrollment});
}));
export default router;
