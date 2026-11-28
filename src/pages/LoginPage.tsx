import {useState,type FormEvent} from "react";
import {ArrowLeft,LockKeyhole,Mail} from "lucide-react";
import {Link,useLocation,useNavigate} from "react-router-dom";
import Brand from "../components/Brand";
import {useAuth} from "../auth/AuthContext";
export default function LoginPage(){
 const {login,resetPassword}=useAuth();const navigate=useNavigate();const location=useLocation();
 const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [error,setError]=useState("");const [notice,setNotice]=useState("");const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent){event.preventDefault();setError("");setNotice("");setBusy(true);try{await login(email,password);navigate((location.state as {from?:string}|null)?.from||"/dashboard",{replace:true});}catch(e){setError(e instanceof Error?e.message:"Unable to sign in");}finally{setBusy(false);}}
 async function forgot(){if(!email.trim()){setError("Enter your email address first.");return;}setError("");setNotice("");setBusy(true);try{await resetPassword(email);setNotice("Password reset email sent. Check your inbox.");}catch(e){setError(e instanceof Error?e.message:"Unable to send reset email");}finally{setBusy(false);}}
 return <div className="auth-page"><Link to="/" className="auth-back"><ArrowLeft size={16}/> Back to home</Link><section className="auth-card glass-panel"><Brand/><div className="auth-heading"><p className="eyebrow">WELCOME BACK</p><h1>Sign in to learn</h1><p>Pick up where you left off. Your next step is waiting.</p></div>
 <form onSubmit={submit}><label className="form-field"><span>Email address</span><div><Mail size={17}/><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></div></label><label className="form-field"><span>Password</span><div><LockKeyhole size={17}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" minLength={8} required/></div></label>{error&&<p className="form-error" role="alert">{error}</p>}{notice&&<p className="form-success" role="status">{notice}</p>}<button className="button-primary auth-submit" type="submit" disabled={busy}>{busy?"Signing in…":"Sign in"}</button></form>
 <button className="text-action" type="button" onClick={forgot} disabled={busy}>Forgot password?</button><p className="auth-switch">New to EduSphere? <Link to="/register">Create an account</Link></p><p className="auth-note">A verified email address is required to access your learning account.</p></section></div>;
}
