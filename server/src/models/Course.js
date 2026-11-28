import mongoose from "mongoose";

const lessonSchema=new mongoose.Schema({
 title:{type:String,required:true,trim:true},
 description:{type:String,default:""},
 videoUrl:{type:String,default:""},
 durationMinutes:{type:Number,default:0,min:0},
 order:{type:Number,required:true,min:1},
 isPreview:{type:Boolean,default:false}
},{_id:true});

const courseSchema=new mongoose.Schema({
 title:{type:String,required:true,trim:true,maxlength:120},
 slug:{type:String,required:true,unique:true,index:true},
 subtitle:{type:String,default:"",maxlength:180},
 description:{type:String,required:true},
 category:{type:String,required:true,index:true},
 level:{type:String,enum:["Beginner","Intermediate","Advanced"],default:"Beginner"},
 thumbnailUrl:{type:String,default:""},
 instructor:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
 lessons:[lessonSchema],
 status:{type:String,enum:["draft","published","archived"],default:"draft",index:true},
 price:{type:Number,default:0,min:0},
 tags:[String]
},{timestamps:true});

courseSchema.index({title:"text",description:"text",tags:"text"});
export default mongoose.model("Course",courseSchema);
