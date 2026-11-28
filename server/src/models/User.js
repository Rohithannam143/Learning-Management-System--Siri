import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,minlength:2,maxlength:80},
  email:{type:String,required:true,unique:true,lowercase:true,trim:true,index:true},
  firebaseUid:{type:String,unique:true,sparse:true,index:true},
  passwordHash:{type:String,select:false},
  role:{type:String,enum:["student","instructor","admin"],default:"student",index:true},
  status:{type:String,enum:["active","pending","suspended"],default:"active"},
  avatarUrl:{type:String,default:""},
  bio:{type:String,default:"",maxlength:500}
},{timestamps:true});

userSchema.methods.toSafeJSON=function(){
 const user=this.toObject();delete user.passwordHash;delete user.firebaseUid;delete user.__v;return user;
};
export default mongoose.model("User",userSchema);
