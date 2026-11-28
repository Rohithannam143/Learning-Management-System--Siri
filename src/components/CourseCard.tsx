import { ArrowUpRight, BookOpen, Clock3, Code2, Database, LineChart, Cloud } from "lucide-react";
import type { Course } from "../types";
import {Link} from "react-router-dom";

interface CourseCardProps {
  course: Course;
  enrolled?: boolean;
}

const courseIcons = {
  code: Code2,
  database: Database,
  chart: LineChart,
  cloud: Cloud,
};

export default function CourseCard({ course, enrolled = false }: CourseCardProps) {
  const Icon = courseIcons[course.icon];

  return (
    <article className="course-card glass-panel">
      <div className={`course-art art-${course.accent}`}>
        <span className="course-art-icon"><Icon size={31} strokeWidth={1.7} /></span>
        <span className="course-category">{course.category}</span>
        <span className="course-art-orbit" />
      </div>
      <div className="course-card-body">
        <div className="course-card-heading">
          <div>
            <h3>{course.title}</h3>
            <p>By {course.instructor}</p>
          </div>
          <Link className="subtle-icon-button" to={"/course/"+course.id} aria-label={"Open "+course.title}>
            <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="course-meta">
          <span><BookOpen size={14} /> {course.lessons} lessons</span>
          <span><Clock3 size={14} /> {course.duration}</span>
          <span>{course.level}</span>
        </div>
        {enrolled && typeof course.progress === "number" ? (
          <div className="course-progress">
            <div className="progress-copy"><span>Course progress</span><strong>{course.progress}%</strong></div>
            <div className="progress-track" role="progressbar" aria-valuenow={course.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`${course.title} progress`}>
              <span style={{ width: `${course.progress}%` }} />
            </div>
          </div>
        ) : (
          <Link className="text-action" to={"/course/"+course.id}>{enrolled ? "Open course" : "View course"} <ArrowUpRight size={15} /></Link>
        )}
      </div>
    </article>
  );
}