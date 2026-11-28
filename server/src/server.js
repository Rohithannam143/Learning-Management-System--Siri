import "dotenv/config";
import app from "./app.js";
import {connectMongo} from "./config/db.js";
const port=Number(process.env.PORT)||5000;
try{await connectMongo();app.listen(port,()=>console.log(`EduSphere API listening on ${port}`));}
catch(error){console.error("Unable to start API",error);process.exit(1);}
