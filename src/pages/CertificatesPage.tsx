import {useEffect,useState} from "react";
import {Award,Printer} from "lucide-react";
import {api} from "../lib/api";
import {useAuth} from "../auth/AuthContext";
interface Certificate{id:string;course:string;instructor:string;completedAt:string;certificateCode:string;}
export default function CertificatesPage(){
 const {user}=useAuth();
 const [items,setItems]=useState<Certificate[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{api<{items:Certificate[]}>("/certificates/mine").then(r=>setItems(r.items)).catch(e=>setError(e.message||"Unable to load certificates")).finally(()=>setLoading(false));},[]);
 return <div><div className="page-heading no-print"><div><p className="eyebrow">YOUR ACHIEVEMENTS</p><h1>Certificates</h1><p>Print your course completion certificates or save them as PDF from your browser.</p></div></div>{loading?<p className="muted-label">Loading certificates…</p>:error?<p className="form-error">{error}</p>:items.length?<div className="certificate-grid">{items.map(x=><article className="certificate-paper" key={x.id}><div className="certificate-inner"><Award size={38}/><p className="eyebrow">EDUSPHERE LEARNING</p><h2>Certificate of Completion</h2><p className="certificate-caption">This certifies that</p><h3>{user?.name||"Learner"}</h3><p className="certificate-caption">has successfully completed the course</p><h3>{x.course}</h3><p className="certificate-caption">Instructor: {x.instructor||"EduSphere"}</p><div className="certificate-footer"><span>Certificate ID: {x.certificateCode}</span><span>{x.completedAt?new Date(x.completedAt).toLocaleDateString():"Completed"}</span></div></div><button className="button-primary no-print" onClick={()=>window.print()}><Printer size={16}/> Print / Save as PDF</button></article>)}</div>:<div className="empty-state glass-panel"><Award/><h2>Your certificates will appear here</h2><p>Complete every lesson in an enrolled course to earn a certificate.</p></div>}</div>;
}
