import {useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {api} from "../lib/api";
interface Course{_id:string;title:string;category:string;status:string;lessons:Array<{_id:string;title:string}>;}
export default function InstructorCoursesPage(){
 const [items,setItems]=useState<Course[]>([]);const [error,setError]=useState("");
 useEffect(()=>{api<{items:Course[]}>("/instructor/courses").then(r=>setItems(r.items)).catch(e=>setError(e.message));},[]);
 return <div className="catalogue-page"><div className="page-heading"><div><p className="eyebrow">INSTRUCTOR WORKSPACE</p><h1>Manage courses</h1><p>Create, update and publish your learning content.</p></div><Link className="button-primary" to="/instructor/courses/new">Create course</Link></div>
 {error&&<p className="form-error">{error}</p>}{items.length===0&&!error&&<div className="empty-state glass-panel"><h2>No courses yet</h2><p>Your courses will appear here after you create them.</p><Link className="button-primary" to="/instructor/courses/new">Create your first course</Link></div>}
 <div className="catalogue-grid">{items.map(course=><article className="course-card glass-panel" key={course._id}><div className="course-card-body"><span className="tag tag-violet">{course.status}</span><h3>{course.title}</h3><p>{course.category} · {course.lessons.length} lessons</p><Link className="text-action" to={"/instructor/courses/"+course._id+"/edit"}>Manage lessons →</Link></div></article>)}</div></div>;
}
