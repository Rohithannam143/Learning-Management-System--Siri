import {FormEvent,useState} from "react";
import {useAuth} from "../auth/AuthContext";
import {api} from "../lib/api";

export default function ProfilePage(){
 const {user}=useAuth();
 const [name,setName]=useState(user?.name||"");
 const [bio,setBio]=useState("");
 const [avatarUrl,setAvatarUrl]=useState("");
 const [message,setMessage]=useState("");
 const [error,setError]=useState("");
 const [saving,setSaving]=useState(false);
 async function submit(event:FormEvent){
  event.preventDefault();setSaving(true);setError("");setMessage("");
  try{await api("/auth/profile",{method:"PATCH",body:JSON.stringify({name,bio,avatarUrl})});setMessage("Profile saved. Refresh the page to see the updated account name throughout the app.");}
  catch(e){setError(e instanceof Error?e.message:"Unable to save profile");}
  finally{setSaving(false);}
 }
 return <section className="dashboard-feature glass-panel course-editor"><p className="eyebrow">YOUR ACCOUNT</p><h1>My profile</h1><p className="welcome-subtitle">Manage the personal information shown on your learning account.</p><form onSubmit={submit}><label className="form-field">Full name<input className="plain-field" value={name} onChange={e=>setName(e.target.value)} minLength={2} maxLength={80} required/></label><label className="form-field">Email address<input className="plain-field" value={user?.email||""} disabled readOnly/></label><label className="form-field">About you<textarea className="plain-field" rows={4} value={bio} onChange={e=>setBio(e.target.value)} maxLength={500} placeholder="A short introduction (optional)"/></label><label className="form-field">Avatar image URL<input className="plain-field" type="url" value={avatarUrl} onChange={e=>setAvatarUrl(e.target.value)} placeholder="https://example.com/avatar.jpg"/></label>{error&&<p className="form-error">{error}</p>}{message&&<p className="form-success">{message}</p>}<button className="button-primary" disabled={saving}>{saving?"Saving…":"Save profile"}</button></form></section>;
}
