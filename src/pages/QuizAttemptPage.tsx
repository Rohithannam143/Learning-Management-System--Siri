import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

interface Question { _id: string; prompt: string; options: string[]; }
interface Quiz { _id: string; title: string; description: string; questions: Question[]; passPercentage: number; }
interface Result { score: number; total: number; percentage: number; passed: boolean; }
export default function QuizAttemptPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { api<{ quiz: Quiz }>(`/quizzes/${id}`).then(r => setQuiz(r.quiz)).catch(e => setError(e instanceof Error ? e.message : "Unable to load quiz")).finally(() => setLoading(false)); }, [id]);
  async function submit() {
    if (!quiz || Object.keys(answers).length !== quiz.questions.length) { setError("Answer every question before submitting."); return; }
    setBusy(true); setError("");
    try {
      const payload = { answers: quiz.questions.map(q => ({ question: q._id, selectedOption: answers[q._id] })) };
      const r = await api<{ attempt: Result }>(`/quizzes/${id}/attempts`, { method: "POST", body: JSON.stringify(payload) });
      setResult(r.attempt);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to submit quiz"); }
    finally { setBusy(false); }
  }
  if (loading) return <div className="empty-state glass-panel">Loading quiz…</div>;
  if (!quiz) return <div className="empty-state glass-panel"><p>{error || "Quiz unavailable"}</p></div>;
  if (result) return <section className="dashboard-feature glass-panel"><p className="eyebrow">QUIZ RESULT</p><h1>{result.passed ? "Well done!" : "Keep practising"}</h1><h2>{result.score} / {result.total} · {result.percentage}%</h2><p>{result.passed ? "You passed this quiz." : "You did not reach the pass mark yet."}</p><Link className="button-primary" to="/dashboard">Back to dashboard</Link></section>;
  return <section className="dashboard-feature glass-panel"><button type="button" className="text-action" onClick={() => navigate(-1)}>← Back</button><p className="eyebrow">KNOWLEDGE CHECK</p><h1>{quiz.title}</h1><p>{quiz.description}</p>
    {quiz.questions.map((q,i)=><fieldset className="quiz-question" key={q._id}><legend>{i+1}. {q.prompt}</legend>{q.options.map((option,index)=><label className="quiz-option" key={index}><input type="radio" name={q._id} checked={answers[q._id]===index} onChange={()=>setAnswers(prev=>({...prev,[q._id]:index}))}/><span>{option}</span></label>)}</fieldset>)}
    {error && <p className="form-error">{error}</p>}<button className="button-primary" disabled={busy} onClick={submit}>{busy ? "Submitting…" : "Submit answers"}</button>
  </section>;
}
