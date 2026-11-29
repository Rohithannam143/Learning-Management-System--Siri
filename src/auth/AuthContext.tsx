import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import {api,getToken,setToken} from "../lib/api";
export interface SessionUser{id:string;_id?:string;name:string;email:string;role:"student"|"instructor"|"admin";status:string;bio?:string;avatarUrl?:string;}
interface AuthContextValue{user:SessionUser|null;loading:boolean;acceptSession:(result:{token:string;user:SessionUser})=>void;updateUser:(user:SessionUser)=>void;logout:()=>void;}
const AuthContext=createContext<AuthContextValue|null>(null);
export function AuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<SessionUser|null>(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{const token=getToken();if(!token){setLoading(false);return;}api<{user:SessionUser}>("/auth/me").then(result=>setUser(result.user)).catch(()=>{setToken(null);setUser(null);}).finally(()=>setLoading(false));},[]);
 const acceptSession=(result:{token:string;user:SessionUser})=>{setToken(result.token);setUser(result.user);};
 const updateUser=(nextUser:SessionUser)=>setUser(nextUser);
 const logout=()=>{setToken(null);setUser(null);};
 const value=useMemo(()=>({user,loading,acceptSession,updateUser,logout}),[user,loading]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be used inside AuthProvider");return value;}
