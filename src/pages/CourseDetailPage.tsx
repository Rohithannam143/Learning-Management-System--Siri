import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BookOpen, CheckCircle2, Clock3, PlayCircle } from "lucide-react";
import { api } from "../lib/api";

interface Lesson { _id: string; title: string; description: string; durationMinutes: number; isPreview: boolean; }
interface CourseDetail { _id: string; title: string; description: string; category: string; level: string; instructor: { name: string; bio?: string }; lessons: Lesson[]; }
interface Enrollment { _id: string; progress: number; completedLessons: string[]; status: string; }

export default function CourseDetailPage() {
  const { id = "" } = useParams();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");

  async function load() {
    try {
      const courseResponse = await api<{ course: CourseDetail }>("/courses/" + id);
      setCourse(courseResponse.course);
      const enrollmentResponse = await api<{ enrolled: boolean; enrollment: Enrollment | null }>("/courses/" + id + "/enrollment");
      setEnrollment(enrollmentResponse.enrollment);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to load course");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [id]);

  async function enroll() {
    setBusy("enroll");
    setError("");
    try {
      const response = await api<{ enrollment: Enrollment }>("/enrollments/" + id, { method: "POST" });
      setEnrollment(response.enrollment);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to enroll");
    } finally { setBusy(""); }
  }

  async function complete(lessonId: string) {
    if (!enrollment) return;
    setBusy(lessonId);
    setError("");
    try {
      const response = await api<{ enrollment: Enrollment }>("/enrollments/" + enrollment._id + "/lessons/" + lessonId + "/complete", { method: "PATCH" });
      setEnrollment(response.enrollment);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to update progress");
    } finally { setBusy(""); }
  }

  if (loading) return <div className="empty-state glass-panel">Loading course…</div>;
  if (!course) return <div className="empty-state glass-panel"><h2>Course unavailable</h2><p>{error || "This course could not be found."}</p><Link to="/catalogue" className="button-primary">Back to catalogue</Link></div>;

  const completed = new Set(enrollment?.completedLessons || []);
  return (
    <div className="course-detail-page">
      <Link to="/catalogue" className="text-action">← Back to catalogue</Link>
      <section className="dashboard-feature glass-panel course-detail-hero">
        <span className="tag tag-violet">{course.category}</span>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <div className="course-meta">
          <span><BookOpen size={14} />{course.lessons.length} lessons</span>
          <span><Clock3 size={14} />{course.level}</span>
          <span>By {course.instructor?.name || "EduSphere instructor"}</span>
        </div>
        {enrollment ? (
          <>
            <div className="course-progress">
              <div className="progress-copy"><span>Your progress</span><strong>{enrollment.progress}%</strong></div>
              <div className="progress-track"><span style={{ width: enrollment.progress + "%" }} /></div>
            </div>
            <Link to={"/course/" + id + "/quizzes"} className="button-secondary">View course quizzes</Link>
          </>
        ) : (
          <button className="button-primary" onClick={enroll} disabled={busy === "enroll"}>
            {busy === "enroll" ? "Enrolling…" : "Enroll in this course"}
          </button>
        )}
      </section>
      <section className="dashboard-feature glass-panel">
        <div className="section-heading">
          <div><p className="eyebrow">COURSE CONTENT</p><h2>Lessons</h2></div>
          <span className="muted-label">{completed.size} of {course.lessons.length} completed</span>
        </div>
        {course.lessons.length ? course.lessons.map((lesson, index) => (
          <div className="lesson-row" key={lesson._id}>
            <span className="lesson-number">{completed.has(lesson._id) ? <CheckCircle2 size={18} /> : <PlayCircle size={18} />}</span>
            <div className="lesson-copy">
              <strong>{index + 1}. {lesson.title}</strong>
              <small>{lesson.description || "Course lesson"} {lesson.durationMinutes ? "· " + lesson.durationMinutes + " min" : ""}</small>
            </div>
            {enrollment && !completed.has(lesson._id) && <button className="button-secondary" onClick={() => complete(lesson._id)} disabled={busy === lesson._id}>{busy === lesson._id ? "Saving…" : "Mark complete"}</button>}
            {!enrollment && lesson.isPreview && <span className="tag tag-mint">Preview</span>}
          </div>
        )) : <p className="muted-label">The instructor has not added lessons yet.</p>}
        {error && <p className="form-error">{error}</p>}
      </section>
    </div>
  );
}
