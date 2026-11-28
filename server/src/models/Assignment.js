import mongoose from "mongoose";
const assignmentSchema=new mongoose.Schema({
 course:{type:mongoose.Schema.Types.ObjectId,ref:"Course",required:true,index:true},
 instructor:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
 title:{type:String,required:true,trim:true,maxlength:140},
 description:{type:String,required:true,maxlength:5000},
 dueAt:{type:Date,default:null},
 maxPoints:{type:Number,default:100,min:1},
 status:{type:String,enum:["draft","published","closed"],default:"draft"}
},{timestamps:true});
export default mongoose.model("Assignment",assignmentSchema);
