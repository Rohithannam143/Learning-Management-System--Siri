export function notFound(req,res){res.status(404).json({message:"Route not found"});}
export function errorHandler(error,req,res,next){
 console.error(error);
 if(error.name==="ValidationError")return res.status(400).json({message:"Validation failed",details:Object.values(error.errors).map(e=>e.message)});
 if(error.code===11000)return res.status(409).json({message:"A record with this value already exists"});
 if(error.name==="CastError")return res.status(400).json({message:"Invalid resource identifier"});
 const status=error.statusCode||500;
 res.status(status).json({message:status===500?"Internal server error":error.message});
}
