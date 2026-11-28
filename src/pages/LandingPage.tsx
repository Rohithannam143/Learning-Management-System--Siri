import { ArrowRight, BookOpen, GraduationCap, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";
import { courses } from "../data/courses";

export default function LandingPage() {
  return (
    <div className="public-page">
      <header className="public-header glass-panel">
        <Brand />
        <nav aria-label="Main navigation"><a href="#why-edusphere">Why EduSphere</a><a href="#featured-courses">Courses</a></nav>
        <div className="public-header-actions"><Link to="/login" className="button-quiet">Log in</Link><Link to="/register" className="button-primary">Get started <ArrowRight size={16} /></Link></div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <span className="tag tag-violet"><Sparkles size={14} /> LEARN AT YOUR OWN PACE</span>
            <h1>Make room for<br /><span>what’s next.</span></h1>
            <p>Build useful skills with structured courses, clear learning paths and a space that helps you stay focused.</p>
            <div className="hero-actions"><Link to="/register" className="button-primary button-large">Create your account <ArrowRight size={17} /></Link><Link to="/catalogue" className="button-secondary button-large">Explore courses</Link></div>
            <div className="hero-trust"><span><ShieldCheck size={16} /> Structured learning</span><span><BookOpen size={16} /> Learn step by step</span></div>
          </div>
          <div className="hero-visual" aria-label="Learning dashboard preview">
            <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
            <div className="preview-window glass-panel">
              <div className="preview-top"><span /><span /><span /><small>My learning overview</small></div>
              <div className="preview-welcome"><div><small>YOUR WEEKLY OVERVIEW</small><strong>You're making progress.</strong></div><span className="preview-avatar">RA</span></div>
              <div className="preview-metrics"><div><small>Active courses</small><strong>04</strong></div><div><small>Learning progress</small><strong>72%</strong></div></div>
              <div className="preview-progress"><span style={{ width: "72%" }} /></div>
              <div className="preview-course"><span className="preview-course-icon"><GraduationCap size={22} /></span><div><strong>React.js Complete Guide</strong><small>Continue where you left off</small></div><ArrowRight size={17} /></div>
            </div>
            <div className="floating-note"><span><Sparkles size={17} /></span><div><strong>A little every day</strong><small>Progress that adds up</small></div></div>
          </div>
        </section>

        <section className="trust-strip" id="why-edusphere">
          <div><strong>One place to learn</strong><span>Courses, progress and resources together.</span></div>
          <div><strong>Clear learning paths</strong><span>Know what to study next.</span></div>
          <div><strong>Progress you can see</strong><span>Keep track of every milestone.</span></div>
        </section>

        <section className="featured-section" id="featured-courses">
          <div className="section-heading"><div><p className="eyebrow">START SOMEWHERE GOOD</p><h2>Explore popular courses</h2><p>Practical topics to help you build your next skill.</p></div><Link to="/catalogue" className="text-action">Browse catalogue <ArrowRight size={16} /></Link></div>
          <div className="catalogue-grid">
            {courses.slice(0, 3).map((course) => (
              <article className="course-card glass-panel public-course-card" key={course.id}>
                <div className={`course-art art-${course.accent}`}><span className="course-art-icon"><BookOpen size={30} /></span><span className="course-category">{course.category}</span><span className="course-art-orbit" /></div>
                <div className="course-card-body"><h3>{course.title}</h3><p>By {course.instructor}</p><div className="course-meta"><span>{course.lessons} lessons</span><span>{course.duration}</span></div><Link to="/register" className="text-action">View course <ArrowRight size={15} /></Link></div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="public-footer"><Brand /><span>© 2026 EduSphere LMS. Learn with purpose.</span></footer>
    </div>
  );
}