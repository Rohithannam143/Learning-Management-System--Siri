import {useEffect,useState} from "react";
import {ArrowDown,ArrowRight,BookOpen,ChevronLeft,ChevronRight,Code2,Database,GraduationCap,Layers3,Play,ShieldCheck,Sparkles} from "lucide-react";
import {Link} from "react-router-dom";
import Brand from "../components/Brand";
import {courses} from "../data/courses";

const showcases=[
 {eyebrow:"LEARN WITHOUT LIMITS",title:"Your next skill starts here.",description:"Explore practical, completely free courses. Learn at your pace, build real skills and keep every milestone in view.",image:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=2200&q=88",label:"A community of curious minds",count:"01"},
 {eyebrow:"BUILD YOUR FUTURE",title:"Turn curiosity into capability.",description:"From your first line of code to your next big project, find a clear path forward with guided learning.",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2200&q=88",label:"Learn by doing, every day",count:"02"},
 {eyebrow:"MAKE PROGRESS VISIBLE",title:"Small steps. Real momentum.",description:"Keep your courses, lessons and progress together in one focused learning space designed around you.",image:"https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2200&q=88",label:"Your learning journey, organised",count:"03"}
];
const categoryTiles=[
 {name:"Web development",detail:"Build for the modern web",icon:Code2,image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=82"},
 {name:"Backend & APIs",detail:"Power applications behind the scenes",icon:Layers3,image:"https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=82"},
 {name:"Data & databases",detail:"Turn information into insight",icon:Database,image:"https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=82"},
 {name:"Career-ready skills",detail:"Keep growing with every lesson",icon:GraduationCap,image:"https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=82"}
];

export default function LandingPage(){
 const [active,setActive]=useState(0);const [paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=window.setInterval(()=>setActive(current=>(current+1)%showcases.length),6500);return()=>window.clearInterval(timer);},[paused]);
 const slide=showcases[active];
 const move=(direction:number)=>setActive(current=>(current+direction+showcases.length)%showcases.length);
 return <div className="public-page edusphere-home">
  <section className="cinematic-hero" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}>
   <div className="hero-backdrop" style={{backgroundImage:`linear-gradient(90deg,rgba(10,20,35,.94) 0%,rgba(10,20,35,.78) 42%,rgba(10,20,35,.2) 100%),linear-gradient(0deg,rgba(10,20,35,.86),transparent 45%),url("${slide.image}")`}} key={slide.image}/>
   <header className="public-header cinematic-header">
    <Brand/>
    <nav aria-label="Main navigation"><a href="#why-edusphere">Discover</a><a href="#learning-paths">Learning paths</a><a href="#featured-courses">Courses</a></nav>
    <div className="public-header-actions"><Link to="/login" className="nav-login">Log in</Link><Link to="/register" className="button-primary">Start learning <ArrowRight size={16}/></Link></div>
   </header>
   <main className="cinematic-content">
    <div className="cinematic-copy" key={slide.count}>
     <span className="hero-kicker"><span className="live-dot"/>{slide.eyebrow}</span>
     <h1>{slide.title.split(" ").slice(0,-1).join(" ")} <span>{slide.title.split(" ").slice(-1)}</span></h1>
     <p>{slide.description}</p>
     <div className="hero-actions"><Link to="/register" className="button-primary button-large">Explore free learning <ArrowRight size={17}/></Link><Link to="/catalogue" className="hero-secondary"><Play size={15}/> Browse courses</Link></div>
     <div className="hero-proof"><span><ShieldCheck size={16}/> Always free courses</span><span><BookOpen size={16}/> Learn at your own pace</span></div>
    </div>
    <div className="hero-caption"><span className="caption-line"/><span>{slide.label}</span></div>
   </main>
   <div className="hero-bottom">
    <div className="hero-pagination"><strong>{slide.count}</strong><span className="pagination-track"><i style={{width:`${((active+1)/showcases.length)*100}%`}}/></span><span>03</span></div>
    <div className="hero-controls"><button type="button" aria-label="Previous slide" onClick={()=>move(-1)}><ChevronLeft size={19}/></button><button type="button" aria-label="Next slide" onClick={()=>move(1)}><ChevronRight size={19}/></button></div>
    <a className="scroll-cue" href="#learning-paths">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
   </div>
   <div className="hero-glow"/>
  </section>
  <section className="learning-paths-section" id="learning-paths">
   <div className="section-heading"><div><p className="eyebrow">FIND YOUR DIRECTION</p><h2>Explore what you can learn.</h2><p>Choose a path. Discover a skill. Build something meaningful.</p></div><Link to="/catalogue" className="text-action">View all courses <ArrowRight size={16}/></Link></div>
   <div className="path-card-grid">{categoryTiles.map((tile,index)=>{const Icon=tile.icon;return <Link to="/catalogue" className="path-card" key={tile.name}><img src={tile.image} alt="" loading="lazy"/><span className="path-card-shade"/><span className="path-card-index">0{index+1}</span><span className="path-card-content"><span className="path-card-icon"><Icon size={19}/></span><strong>{tile.name}</strong><small>{tile.detail}</small></span><ArrowRight className="path-card-arrow" size={19}/></Link>})}</div>
  </section>
  <section className="featured-section cinematic-featured" id="featured-courses">
   <div className="section-heading"><div><p className="eyebrow">START SOMEWHERE GOOD</p><h2>Popular learning paths</h2><p>Practical courses to help you build your next skill — completely free.</p></div><Link to="/catalogue" className="text-action">Browse catalogue <ArrowRight size={16}/></Link></div>
   <div className="catalogue-grid">{courses.slice(0,3).map(course=><article className="course-card glass-panel public-course-card" key={course.id}><div className={`course-art art-${course.accent}`}><span className="course-art-icon"><BookOpen size={30}/></span><span className="course-category">{course.category}</span><span className="course-art-orbit"/></div><div className="course-card-body"><h3>{course.title}</h3><p>By {course.instructor}</p><div className="course-meta"><span>{course.lessons} lessons</span><span>{course.duration}</span><span>Free</span></div><Link to="/register" className="text-action">Start learning <ArrowRight size={15}/></Link></div></article>)}</div>
  </section>
  <section className="closing-banner" id="why-edusphere"><div><p className="eyebrow">YOUR NEXT CHAPTER STARTS NOW</p><h2>Make learning a part of your everyday.</h2><p>One place for courses, progress and the skills you're building.</p></div><Link to="/register" className="button-primary button-large">Create your free account <ArrowRight size={17}/></Link></section>
  <footer className="public-footer"><Brand/><span>© 2026 EduSphere LMS. Learn with purpose.</span></footer>
 </div>;
}
