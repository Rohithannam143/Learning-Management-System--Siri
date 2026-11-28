import {createContext,useContext,useEffect,useMemo,useState,type ReactNode} from "react";
import {onAuthStateChanged,createUserWithEmailAndPassword,signInWithEmailAndPassword,sendEmailVerification,sendPasswordResetEmail,signOut,updateProfile} from "firebase/auth";
import {api,getToken,setToken} from "../lib/api";
import {firebaseAuth,firebaseConfigured} from "../lib/firebase";

export interface SessionUser{id:string;_id?:string;name:string;email:string;role:"student"|"instructor"|"admin";status:string;}
interface AuthContextValue{user:SessionUser|null;loading:boolean;login:(email:string,password:string)=>Promise<void>;register:(name:string,email:string,password:string)=>Promise<void>;logout:()=>void;resetPassword:(email:string)=>Promise<void>;}
const AuthContext=createContext<AuthContextValue|null>(null);

async function syncFirebaseSession(firebaseUser:import("firebase/auth").User){
 const token=await firebaseUser.getIdToken(true);setToken(token);
 const result=await api<{user:SessionUser}>("/auth/firebase/session",{method:"POST",body:JSON.stringify({idToken:token,name:firebaseUser.displayName||undefined})});
 return result.user;
}
export function AuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<SessionUser|null>(null);const [loading,setLoading]=useState(true);
 useEffect(()=>{
  if(!firebaseAuth){setLoading(false);return;}
  return onAuthStateChanged(firebaseAuth,async firebaseUser=>{
   if(!firebaseUser){setToken(null);setUser(null);setLoading(false);return;}
   if(!firebaseUser.emailVerified){setToken(null);setUser(null);setLoading(false);return;}
   try{setUser(await syncFirebaseSession(firebaseUser));}
   catch{setToken(null);setUser(null);}
   finally{setLoading(false);}
  });
 },[]);
 const login=async(email:string,password:string)=>{
  if(!firebaseAuth)throw new Error("Firebase is not configured yet. Add the VITE_FIREBASE_* environment variables during deployment.");
  const credential=await signInWithEmailAndPassword(firebaseAuth,email,password);
  if(!credential.user.emailVerified){await sendEmailVerification(credential.user);await signOut(firebaseAuth);throw new Error("Please verify your email first. We have sent you another verification link.");}
  setUser(await syncFirebaseSession(credential.user));
 };
 const register=async(name:string,email:string,password:string)=>{
  if(!firebaseAuth)throw new Error("Firebase is not configured yet. Add the VITE_FIREBASE_* environment variables during deployment.");
  const credential=await createUserWithEmailAndPassword(firebaseAuth,email,password);
  await updateProfile(credential.user,{displayName:name});
  await sendEmailVerification(credential.user);
  await signOut(firebaseAuth);
 };
 const logout=()=>{setToken(null);setUser(null);if(firebaseAuth)void signOut(firebaseAuth);};
 const resetPassword=async(email:string)=>{
  if(!firebaseAuth)throw new Error("Firebase is not configured yet. Add the VITE_FIREBASE_* environment variables during deployment.");
  await sendPasswordResetEmail(firebaseAuth,email);
 };
 const value=useMemo(()=>({user,loading,login,register,logout,resetPassword}),[user,loading]);
 return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("useAuth must be used inside AuthProvider");return value;}
