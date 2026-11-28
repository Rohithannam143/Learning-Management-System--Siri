import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  CirclePlay,
  Clock3,
  Flame,
  Target,
} from "lucide-react";
import { Link } from "react-router-dom";
import CourseCard from "../components/CourseCard";
import StatCard from "../components/StatCard";
import { courses } from "../data/courses";

const enrolledCourses = courses.filter((course) => typeof course.progress === "number");
const tasks = [
  { title: "Complete database normalization notes", due: "Today · 5:00 PM", priority: "High" },
  { title: "Submit React component exercise", due: "Tomorrow · 11:59 PM", priority: "Medium" },
  { title: "Revise SQL joins", due: "Saturday · 7:00 PM", priority: "Low" },
];

export default function StudentDashboard() {
  return (
    <div className="dashboard-page">
      <section className="welcome-row">
        <div>
          <p className="eyebrow">SATURDAY, 28 NOVEMBER 2026</p>
          <h1>Welcome back, Rohith <span aria-hidden="true">✦</span></h1>
          <p className="welcome-subtitle">A little progress each day adds up to big results. Let’s keep going.</p>
        </div>
        <div className="streak-pill"><Flame size={17} /> <span><strong>12 day streak</strong><small>You're building a habit</small></span></div>
      </section>

      <section className="stats-grid" aria-label="Learning overview">
        <StatCard label="Enrolled courses" value="4" detail="Across 3 categories" icon={BookOpen} tone="violet" />
        <StatCard label="Lessons completed" value="18" detail="Keep your momentum" icon={CirclePlay} tone="blue" />
        <StatCard label="Overall progress" value="72%" detail="Across active courses" icon={Target} tone="mint" />
        <StatCard label="Certificates earned" value="2" detail="A record of your work" icon={Award} tone="amber" />
      </section>

      <section className="dashboard-feature glass-panel">
        <div className="section-heading">
          <div><p className="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2>Continue learning</h2></div>
          <Link to="/courses" className="text-action">All courses <ArrowRight size={16} /></Link>
        </div>
        <div className="continue-course">
          <div className="continue-art">
            <span className="continue-art-label">FEATURED COURSE</span>
            <div className="code-window"><span /><span /><span /><div className="code-lines"><i /><i /><i /><i /></div><strong>React.js</strong></div>
          </div>
          <div className="continue-copy">
            <span className="tag tag-violet">WEB DEVELOPMENT</span>
            <h3>React.js Complete Guide</h3>
            <p>Module 4 · State Management &amp; Hooks</p>
            <div className="continue-meta"><span><Clock3 size={15} /> 32 min remaining</span><span><BookOpen size={15} /> Lesson 18 of 32</span></div>
            <div className="course-progress">
              <div className="progress-copy"><span>Your progress</span><strong>68%</strong></div>
              <div className="progress-track" role="progressbar" aria-valuenow={68} aria-valuemin={0} aria-valuemax={100} aria-label="React course progress"><span style={{ width: "68%" }} /></div>
            </div>
            <button className="button-primary" type="button" disabled> <CirclePlay size={17} /> Continue lesson</button>
          </div>
        </div>
      </section>

      <div className="dashboard-lower-grid">
        <section className="course-section">
          <div className="section-heading">
            <div><p className="eyebrow">YOUR LEARNING SPACE</p><h2>My courses</h2></div>
            <Link to="/courses" className="text-action">View all <ArrowRight size={16} /></Link>
          </div>
          <div className="course-grid">
            {enrolledCourses.map((course) => <CourseCard key={course.id} course={course} enrolled />)}
          </div>
        </section>

        <aside className="dashboard-side-column">
          <section className="side-panel glass-panel">
            <div className="side-panel-heading"><h2><CalendarDays size={18} /> Upcoming tasks</h2><span className="muted-label">This week</span></div>
            <div className="task-list">
              {tasks.map((task) => (
                <div className="task-item" key={task.title}>
                  <span className="task-check"><CheckCircle2 size={17} /></span>
                  <div><strong>{task.title}</strong><small>{task.due}</small></div>
                  <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                </div>
              ))}
            </div>
          </section>
          <section className="side-panel glass-panel progress-summary">
            <div className="side-panel-heading"><h2>Weekly goal</h2><span className="tag tag-mint">On track</span></div>
            <div className="goal-number">4.5 <span>/ 6 hours</span></div>
            <div className="progress-track" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100} aria-label="Weekly learning goal"><span style={{ width: "75%" }} /></div>
            <p><CheckCircle2 size={15} /> 1.5 hours left to reach your goal</p>
          </section>
        </aside>
      </div>
    </div>
  );
}