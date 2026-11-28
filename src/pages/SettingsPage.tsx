import {FormEvent,useState} from "react";
import {EmailAuthProvider,reauthenticateWithCredential,updatePassword} from "firebase/auth";
import {firebaseAuth} from "../lib/firebase";

export default function SettingsPage(){
 const [currentPassword,setCurrentPassword]=useState("");
 const [newPassword,setNewPassword]=useState("");
 const [confirmPassword,setConfirmPassword]=useState("");
 const [message,setMessage]=useState("");
 const [error,setError]=useState("");
 const [saving,setSaving]=useState(false);
 async function submit(event:FormEvent){
  event.preventDefault();setMessage("");setError("");
  if(newPassword!==confirmPassword){setError("New password and confirmation do not match");return;}
  if(newPassword.length<8){setError("New password must contain at least 8 characters");return;}
  const account=firebaseAuth?.currentUser;
  if(!account||!account.email){setError("Please sign in again before changing your password.");return;}
  setSaving(true);
  try{
   const credential=EmailAuthProvider.credential(account.email,currentPassword);
   await reauthenticateWithCredential(account,credential);
   await updatePassword(account,newPassword);
   setMessage("Password updated successfully.");
   setCurrentPassword("");setNewPassword("");setConfirmPassword("");
  }catch(e){setError(e instanceof Error?e.message:"Unable to update password");}
  finally{setSaving(false);}
 }
 return <section className="dashboard-feature glass-panel course-editor"><p className="eyebrow">SECURITY</p><h1>Account settings</h1><p className="welcome-subtitle">Change your password. Your current password is required to authorize this action.</p><form onSubmit={submit}><label className="form-field">Current password<input className="plain-field" type="password" autoComplete="current-password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)} required minLength={8}/></label><label className="form-field">New password<input className="plain-field" type="password" autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)} required minLength={8}/></label><label className="form-field">Confirm new password<input className="plain-field" type="password" autoComplete="new-password" value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} required minLength={8}/></label>{error&&<p className="form-error">{error}</p>}{message&&<p className="form-success">{message}</p>}<button className="button-primary" disabled={saving}>{saving?"Updating…":"Update password"}</button></form><p className="auth-note">Use a unique password that you do not reuse on other websites.</p></section>;
}
