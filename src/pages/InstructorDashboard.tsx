import {useEffect,useState} from "react";
import {BookOpen,Users,PlusCircle,ArrowUpRight} from "lucide-react";
import {Link} from "react-router-dom";
import {api} from "../lib/api";
interface Overview{courseCount:number;studentCount:number;}
export default function InstructorDashboard(){
 const [data,setData]=useState<Overview|null>(null);const [error,setError]=useState("");
 useEffect(()=>{api<Overview>("/enrollments/instructor/overview").then(setData).catch(e=>setError(e.message));},[]);
 return <div className="dashboard-page"><section className="welcome-row"><div><p className="eyebrow">INSTRUCTOR WORKSPACE</p><h1>Teaching overview</h1><p className="welcome-subtitle">Create courses, support learners and review your impact.</p></div><Link className="button-primary" to="/instructor/courses/new"><PlusCircle size={17}/> Create course</Link></section>
 <section className="stats-grid"><article className="stat-card glass-panel"><span className="stat-icon tone-violet"><BookOpen/></span><div className="stat-content"><strong className="stat-value">{data?.courseCount??"—"}</strong><span className="stat-label">Your courses</span><small>Courses you manage</small></div></article><article className="stat-card glass-panel"><span className="stat-icon tone-blue"><Users/></span><div className="stat-content"><strong className="stat-value">{data?.studentCount??"—"}</strong><span className="stat-label">Enrollments</span><small>Learners in your courses</small></div></article></section>
 <section className="dashboard-feature glass-panel"><div className="section-heading"><div><p className="eyebrow">COURSE MANAGEMENT</p><h2>Instructor tools</h2></div></div><div className="role-link-grid"><Link to="/instructor/courses"><BookOpen/> Manage courses <ArrowUpRight/></Link><Link to="/instructor/courses/new"><PlusCircle/> Create a course <ArrowUpRight/></Link></div>{error&&<p className="form-error">{error}. Check that the API is running.</p>}</section></div>;
}
