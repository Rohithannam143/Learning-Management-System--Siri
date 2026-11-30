const API_URL=(import.meta.env.VITE_API_URL||"http://localhost:5000/api").replace(/\/$/,"");
const REQUEST_TIMEOUT_MS=15000;
export class ApiError extends Error{status:number;constructor(message:string,status:number){super(message);this.name="ApiError";this.status=status;}}
export function getToken(){return sessionStorage.getItem("edusphere_token");}
export function setToken(token:string|null){if(token)sessionStorage.setItem("edusphere_token",token);else sessionStorage.removeItem("edusphere_token");}
export async function api<T>(path:string,options:RequestInit={}):Promise<T>{
 const headers=new Headers(options.headers);
 if(options.body&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
 const token=getToken();if(token)headers.set("Authorization",`Bearer ${token}`);
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),REQUEST_TIMEOUT_MS);
 const abortFromCaller=()=>controller.abort();options.signal?.addEventListener("abort",abortFromCaller,{once:true});
 try{
  const response=await fetch(`${API_URL}${path}`,{...options,headers,signal:controller.signal});
  const body=await response.json().catch(()=>({message:"The server returned an unreadable response"}));
  if(!response.ok)throw new ApiError(body.message||"Request failed",response.status);
  return body as T;
 }catch(error){
  if(error instanceof ApiError)throw error;
  if(controller.signal.aborted)throw new Error("The request took too long or was cancelled. Please check your connection and try again.");
  if(error instanceof TypeError)throw new Error("Cannot reach EduSphere right now. Check your internet connection or try again shortly.");
  throw error;
 }finally{clearTimeout(timeout);options.signal?.removeEventListener("abort",abortFromCaller);}
}
