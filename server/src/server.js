import "dotenv/config";
import app from "./app.js";
import {connectMongo} from "./config/db.js";
const port=Number(process.env.PORT)||5000;
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32){
 console.error("JWT_SECRET must be configured with at least 32 characters");
 process.exit(1);
}
try{await connectMongo();app.listen(port,()=>console.log(`EduSphere API listening on ${port}`));}
catch(error){console.error("Unable to start API",error);process.exit(1);}
