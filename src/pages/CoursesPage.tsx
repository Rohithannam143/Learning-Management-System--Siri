import {useEffect,useMemo,useState} from "react";
import {Search,SlidersHorizontal} from "lucide-react";
import CourseCard from "../components/CourseCard";
import {api} from "../lib/api";
import type {Course} from "../types";
const categories=["All courses","Web Development","Backend Development","Database Management","Data Science","Cloud Computing","Cybersecurity"];
interface ApiCourse{_id:string;title:string;category:string;description:string;level:Course["level"];lessons:unknown[];instructor:{name:string};}
export default function CoursesPage(){
 const [query,setQuery]=useState("");const [category,setCategory]=useState("All courses");
 const [courses,setCourses]=useState<Course[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
 useEffect(()=>{const params=new URLSearchParams();if(query.trim())params.set("q",query.trim());if(category!=="All courses")params.set("category",category);
 const controller=new AbortController();setLoading(true);api<{items:ApiCourse[]}>(`/courses?${params.toString()}`,{signal:controller.signal}).then(r=>setCourses(r.items.map(c=>({id:c._id,title:c.title,category:c.category,instructor:c.instructor?.name||"EduSphere instructor",description:c.description,lessons:c.lessons.length,duration:"Self-paced",level:c.level,accent:"violet" as const,icon:"code" as const})))).catch(e=>{if(e.name!=="AbortError")setError(e.message);}).finally(()=>setLoading(false));
 return ()=>controller.abort();
 },[query,category]);
 const visibleCourses=useMemo(()=>courses,[courses]);
 return <div className="catalogue-page"><div className="page-heading"><div><p className="eyebrow">EXPLORE AND GROW</p><h1>Course catalogue</h1><p>Find a course that moves you closer to your goals.</p></div><span className="catalogue-count">{visibleCourses.length} courses shown</span></div>
 <section className="catalogue-toolbar glass-panel" aria-label="Course filters"><label className="catalogue-search"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by course, topic or instructor" aria-label="Search courses"/></label><div className="filter-label"><SlidersHorizontal size={16}/> Category</div><div className="category-filters">{categories.map(item=><button key={item} type="button" className={`filter-chip ${category===item?"selected":""}`} onClick={()=>setCategory(item)} aria-pressed={category===item}>{item}</button>)}</div></section>
 <div className="catalogue-results"><strong>{visibleCourses.length} results</strong><span>Published learning paths</span></div>
 {loading?<div className="empty-state glass-panel"><p>Loading published courses…</p></div>:error?<div className="empty-state glass-panel"><h2>Unable to load courses</h2><p>{error}. Please check your API connection and try again.</p></div>:visibleCourses.length>0?<div className="catalogue-grid">{visibleCourses.map(course=><CourseCard key={course.id} course={course}/>)}</div>:<div className="empty-state glass-panel"><Search size={26}/><h2>No courses found</h2><p>Try a different keyword or select another category.</p><button className="button-secondary" type="button" onClick={()=>{setQuery("");setCategory("All courses");}}>Clear filters</button></div>}</div>;
}
