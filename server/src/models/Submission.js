import mongoose from "mongoose";
const submissionSchema=new mongoose.Schema({
 assignment:{type:mongoose.Schema.Types.ObjectId,ref:"Assignment",required:true,index:true},
 student:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
 answer:{type:String,required:true,maxlength:10000},
 submittedAt:{type:Date,default:Date.now},
 grade:{type:Number,min:0,default:null},
 feedback:{type:String,default:"",maxlength:3000},
 gradedAt:{type:Date,default:null}
},{timestamps:true});
submissionSchema.index({assignment:1,student:1},{unique:true});
export default mongoose.model("Submission",submissionSchema);
