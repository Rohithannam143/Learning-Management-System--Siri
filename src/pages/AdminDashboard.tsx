import {useEffect,useState} from "react";
import {BookOpen,Users,GraduationCap,UserCheck,ShieldCheck} from "lucide-react";
import {Link} from "react-router-dom";
import {api} from "../lib/api";
interface Overview{users:number;courses:number;enrollments:number;pendingInstructors:number;}
export default function AdminDashboard(){
 const [data,setData]=useState<Overview|null>(null);const [error,setError]=useState("");
 useEffect(()=>{api<Overview>("/admin/overview").then(setData).catch(e=>setError(e.message));},[]);
 const cards=[{label:"Users",value:data?.users??"—",icon:Users,tone:"violet"},{label:"Courses",value:data?.courses??"—",icon:BookOpen,tone:"blue"},{label:"Enrollments",value:data?.enrollments??"—",icon:GraduationCap,tone:"mint"},{label:"Instructor approvals",value:data?.pendingInstructors??"—",icon:UserCheck,tone:"amber"}] as const;
 return <div className="dashboard-page"><section className="welcome-row"><div><p className="eyebrow">PLATFORM ADMINISTRATION</p><h1>Admin overview</h1><p className="welcome-subtitle">Monitor platform activity and manage your learning community.</p></div><span className="tag tag-violet"><ShieldCheck size={14}/> Administrator</span></section>
 <section className="stats-grid">{cards.map(({label,value,icon:Icon,tone})=><article className="stat-card glass-panel" key={label}><span className={`stat-icon tone-${tone}`}><Icon/></span><div className="stat-content"><strong className="stat-value">{value}</strong><span className="stat-label">{label}</span><small>Live platform totals</small></div></article>)}</section>
 <section className="dashboard-feature glass-panel"><div className="section-heading"><div><p className="eyebrow">CONTROL CENTRE</p><h2>Administration</h2></div></div><div className="role-link-grid"><Link to="/admin/users"><Users/> Manage users</Link><Link to="/admin/courses"><BookOpen/> Moderate courses</Link><Link to="/admin/reports"><GraduationCap/> Platform reports</Link></div>{error&&<p className="form-error">{error}. Check that the API is running.</p>}</section></div>;
}
