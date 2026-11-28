const API_URL=(import.meta.env.VITE_API_URL||"http://localhost:5000/api").replace(/\/$/,"");
export class ApiError extends Error{status:number;constructor(message:string,status:number){super(message);this.name="ApiError";this.status=status;}}
export function getToken(){return sessionStorage.getItem("edusphere_token");}
export function setToken(token:string|null){if(token)sessionStorage.setItem("edusphere_token",token);else sessionStorage.removeItem("edusphere_token");}
export async function api<T>(path:string,options:RequestInit={}):Promise<T>{
 const headers=new Headers(options.headers);
 if(options.body&&!headers.has("Content-Type"))headers.set("Content-Type","application/json");
 const token=getToken();if(token)headers.set("Authorization",`Bearer ${token}`);
 const response=await fetch(`${API_URL}${path}`,{...options,headers});
 const body=await response.json().catch(()=>({message:"Unexpected server response"}));
 if(!response.ok)throw new ApiError(body.message||"Request failed",response.status);
 return body as T;
}
