import {useState,type FormEvent} from "react";
import {ArrowLeft,LockKeyhole,Mail,ShieldCheck,ArrowRight} from "lucide-react";
import {Link,useLocation,useNavigate} from "react-router-dom";
import Brand from "../components/Brand";
import {useAuth} from "../auth/AuthContext";
import {api} from "../lib/api";
type Session={token:string;user:{id:string;name:string;email:string;role:"student"|"instructor"|"admin";status:string}};
export default function LoginPage(){
 const {acceptSession}=useAuth();const navigate=useNavigate();const location=useLocation();
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent){event.preventDefault();setError("");setBusy(true);try{const result=await api<Session>("/auth/login",{method:"POST",body:JSON.stringify({email,password})});acceptSession(result);navigate((location.state as {from?:string}|null)?.from||"/dashboard",{replace:true});}catch(e){setError(e instanceof Error?e.message:"Unable to sign in");}finally{setBusy(false);}}
 return <div className="auth-page"><Link to="/" className="auth-back"><ArrowLeft size={16}/> Back to home</Link><section className="auth-card glass-panel auth-card-animated"><Brand/><div className="auth-heading"><p className="eyebrow">WELCOME BACK</p><h1>Sign in to learn</h1><p>Access your courses, progress and learning community.</p></div><form onSubmit={submit}><label className="form-field"><span>Email address</span><div><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></div></label><label className="form-field"><span>Password</span><div><LockKeyhole size={17}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" minLength={8} required/></div></label>{error&&<p className="form-error" role="alert">{error}</p>}<button className="button-primary auth-submit" type="submit" disabled={busy}>{busy?<><span className="auth-spinner"/> Signing in…</>:<>Sign in securely <ArrowRight size={16}/></>}</button></form><p className="auth-switch">New to EduSphere? <Link to="/register">Create an account</Link></p><p className="auth-note"><ShieldCheck size={13}/> JWT sessions • bcrypt password hashing • protected routes</p></section></div>;
}
