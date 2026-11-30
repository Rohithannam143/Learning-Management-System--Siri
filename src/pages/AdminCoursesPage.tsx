import {useEffect,useState} from "react";
import {api} from "../lib/api";
interface Course{_id:string;title:string;category:string;status:string;instructor?:{name:string;email:string};}
export default function AdminCoursesPage(){
 const [items,setItems]=useState<Course[]>([]);const [error,setError]=useState("");
 const load=()=>api<{items:Course[]}>("/admin/courses").then(r=>setItems(r.items)).catch(e=>setError(e.message));
 useEffect(()=>{load();},[]);
 async function moderate(id:string,status:string){try{await api(`/admin/courses/${id}/status`,{method:"PATCH",body:JSON.stringify({status})});await load();}catch(e){setError(e instanceof Error?e.message:"Update failed");}}
 return <div className="catalogue-page"><div className="page-heading"><div><p className="eyebrow">ADMINISTRATION</p><h1>Course moderation</h1><p>Review course publication status and keep the catalogue organised.</p></div></div>{error&&<p className="form-error">{error}</p>}<div className="catalogue-grid">{items.map(c=><article className="course-card glass-panel" key={c._id}><div className="course-card-body"><span className="tag tag-violet">{c.status}</span><h3>{c.title}</h3><p>{c.category} · {c.instructor?.name||"Instructor"}</p><select className="plain-field" value={c.status} onChange={e=>moderate(c._id,e.target.value)}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></div></article>)}</div></div>;
}
