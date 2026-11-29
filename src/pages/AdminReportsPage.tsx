import {useEffect,useMemo,useState} from "react";
import {Activity,BookOpen,Users} from "lucide-react";
import {api} from "../lib/api";
interface ReportData{
 usersByRole:{_id:string;count:number}[];
 coursesByStatus:{_id:string;count:number}[];
 monthlyEnrollments:{_id:string;count:number}[];
}
function Bars({items,label}:{items:{_id:string;count:number}[];label:string}){
 const max=Math.max(1,...items.map(x=>x.count));
 return <div className="report-bars" aria-label={label}>{items.length?items.map(x=><div className="report-bar-row" key={x._id}><span>{x._id}</span><div className="report-bar-track"><span style={{width:(x.count/max*100)+"%"}}/></div><strong>{x.count}</strong></div>):<p className="muted-label">No data available yet.</p>}</div>;
}
export default function AdminReportsPage(){
 const [data,setData]=useState<ReportData|null>(null);const [error,setError]=useState("");const [loading,setLoading]=useState(true);
 useEffect(()=>{api<ReportData>("/admin/reports").then(setData).catch(e=>setError(e.message||"Unable to load reports")).finally(()=>setLoading(false));},[]);
 const totals=useMemo(()=>({users:data?.usersByRole.reduce((n,x)=>n+x.count,0)||0,courses:data?.coursesByStatus.reduce((n,x)=>n+x.count,0)||0,enrollments:data?.monthlyEnrollments.reduce((n,x)=>n+x.count,0)||0}),[data]);
 return <div className="dashboard-page"><div className="page-heading"><div><p className="eyebrow">PLATFORM INSIGHTS</p><h1>Reports & analytics</h1><p>Understand user roles, course lifecycle and recent enrollment activity.</p></div></div>
 {error&&<p className="form-error" role="alert">{error}</p>}{loading?<p className="muted-label">Loading platform reports…</p>:data&&<><section className="stats-grid"><article className="stat-card glass-panel"><span className="stat-icon tone-violet"><Users/></span><div className="stat-content"><strong className="stat-value">{totals.users}</strong><span className="stat-label">Total users</span></div></article><article className="stat-card glass-panel"><span className="stat-icon tone-blue"><BookOpen/></span><div className="stat-content"><strong className="stat-value">{totals.courses}</strong><span className="stat-label">Total courses</span></div></article><article className="stat-card glass-panel"><span className="stat-icon tone-mint"><Activity/></span><div className="stat-content"><strong className="stat-value">{totals.enrollments}</strong><span className="stat-label">Enrollments in report window</span></div></article></section>
 <section className="report-grid"><article className="dashboard-feature glass-panel"><p className="eyebrow">COMMUNITY</p><h2>Users by role</h2><Bars items={data.usersByRole} label="Users grouped by role"/></article><article className="dashboard-feature glass-panel"><p className="eyebrow">COURSE CATALOGUE</p><h2>Courses by status</h2><Bars items={data.coursesByStatus} label="Courses grouped by status"/></article><article className="dashboard-feature glass-panel report-wide"><p className="eyebrow">LEARNER ACTIVITY</p><h2>Monthly enrollments</h2><Bars items={data.monthlyEnrollments} label="Monthly enrollments"/></article></section></>}
 </div>;
}
