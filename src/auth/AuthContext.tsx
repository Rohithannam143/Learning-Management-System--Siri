import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import {api,getToken,setToken} from "../lib/api";

export interface SessionUser{id:string;_id?:string;name:string;email:string;role:"student"|"instructor"|"admin";status:string;}
interface AuthContextValue{user:SessionUser|null;loading:boolean;login:(email:string,password:string)=>Promise<void>;register:(name:string,email:string,password:string)=>Promise<void>;logout:()=>void;}
const AuthContext=createContext<AuthContextValue|null>(null);

export function AuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<SessionUser|null>(null);
 const [loading,setLoading]=useState(true);
 useEffect(()=>{
  const token=getToken();
  if(!token){setLoading(false);return;}
  api<{user:SessionUser}>("/auth/me").then(result=>setUser(result.user)).catch(()=>{setToken(null);setUser(null);}).finally(()=>setLoading(false));
 },[]);
 const login=async(email:string,password:string)=>{
  const result=await api<{token:string;user:SessionUser}>("/auth/login",{method:"POST",body:JSON.stringify({email,password})});
  setToken(result.token);setUser(result.user);
 };
 const register=async(name:string,email:string,password:string)=>{
  const result=await api<{token:string;user:SessionUser}>("/auth/register",{method:"POST",body:JSON.stringify({name,email,password})});
  setToken(result.token);setUser(result.user);
 };
 const logout=()=>{setToken(null);setUser(null);};
 const value=useMemo(()=>({user,loading,login,register,logout}),[user,loading]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be used inside AuthProvider");return value;}
