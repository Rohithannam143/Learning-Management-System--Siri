import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../lib/api";

interface QuizItem { _id: string; title: string; description: string; questions: { _id: string }[]; passPercentage: number; }
export default function CourseQuizzesPage() {
  const { id = "" } = useParams();
  const [items, setItems] = useState<QuizItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    api<{ items: QuizItem[] }>(`/quizzes/course/${id}`)
      .then(r => setItems(r.items))
      .catch(e => setError(e instanceof Error ? e.message : "Unable to load quizzes"))
      .finally(() => setLoading(false));
  }, [id]);
  return <section className="dashboard-feature glass-panel">
    <Link to={`/course/${id}`} className="text-action">← Back to course</Link>
    <p className="eyebrow">CHECK YOUR UNDERSTANDING</p><h1>Course quizzes</h1>
    {loading ? <p>Loading quizzes…</p> : error ? <p className="form-error">{error}</p> : items.length === 0 ? <p className="muted-label">No published quizzes are available yet.</p> :
      items.map(q => <article className="lesson-row" key={q._id}><div className="lesson-copy"><strong>{q.title}</strong><small>{q.description || "Knowledge check"} · {q.questions.length} questions · Pass mark {q.passPercentage}%</small></div><Link className="button-primary" to={`/quiz/${q._id}`}>Start quiz</Link></article>)}
  </section>;
}
