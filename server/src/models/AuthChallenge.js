import mongoose from "mongoose";
const schema=new mongoose.Schema({
 email:{type:String,required:true,index:true},
 purpose:{type:String,enum:["register","login"],required:true},
 name:{type:String,default:""},
 passwordHash:{type:String,default:""},
 codeHash:{type:String,required:true,select:false},
 expiresAt:{type:Date,required:true,index:{expires:0}},
 attempts:{type:Number,default:0},
 resendAfter:{type:Date,required:true}
},{timestamps:true});
schema.index({email:1,purpose:1},{unique:true});
export default mongoose.model("AuthChallenge",schema);
