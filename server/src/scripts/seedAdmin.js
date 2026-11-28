import "dotenv/config";
import bcrypt from "bcryptjs";
import {connectMongo,disconnectMongo} from "../config/db.js";
import User from "../models/User.js";
const [,,name,email,password]=process.argv;
if(!name||!email||!password||password.length<12){console.error("Usage: npm run seed:admin -- \"Admin Name\" admin@example.com StrongPassword12");process.exit(1);}
try{
 await connectMongo();
 const passwordHash=await bcrypt.hash(password,Number(process.env.BCRYPT_ROUNDS)||12);
 await User.findOneAndUpdate({email:email.toLowerCase()},{name,email:email.toLowerCase(),passwordHash,role:"admin",status:"active"},{upsert:true,new:true,setDefaultsOnInsert:true});
 console.log("Admin account created/updated. Store its credentials securely.");
}finally{await disconnectMongo();}
