import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../lib/api";

interface DraftQuestion { prompt: string; options: string[]; correctOption: number; explanation: string; }
const blankQuestion = (): DraftQuestion => ({ prompt: "", options: ["", ""], correctOption: 0, explanation: "" });

export default function InstructorQuizCreatePage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [passPercentage, setPassPercentage] = useState(60);
  const [questions, setQuestions] = useState<DraftQuestion[]>([blankQuestion()]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function updateQuestion(index: number, patch: Partial<DraftQuestion>) {
    setQuestions(current => current.map((q, i) => i === index ? { ...q, ...patch } : q));
  }
  async function save(status: "draft" | "published") {
    setBusy(true); setError("");
    try {
      await api(`/quizzes/course/${id}`, { method: "POST", body: JSON.stringify({ title, description, passPercentage, questions, status }) });
      navigate(`/instructor/courses/${id}/edit`);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save quiz"); }
    finally { setBusy(false); }
  }
  return <section className="dashboard-feature glass-panel">
    <Link to={`/instructor/courses/${id}/edit`} className="text-action">← Back to course editor</Link>
    <p className="eyebrow">ASSESSMENT BUILDER</p><h1>Create a quiz</h1>
    <label className="form-field">Quiz title<input value={title} onChange={e => setTitle(e.target.value)} minLength={3} maxLength={140} required /></label>
    <label className="form-field">Instructions<textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} maxLength={2000} /></label>
    <label className="form-field">Pass percentage<input type="number" min={0} max={100} value={passPercentage} onChange={e => setPassPercentage(Number(e.target.value))} /></label>
    {questions.map((q, i) => <fieldset className="quiz-question" key={i}><legend>Question {i + 1}</legend>
      <label className="form-field">Question<input value={q.prompt} onChange={e => updateQuestion(i, { prompt: e.target.value })} minLength={5} maxLength={1000} required /></label>
      {q.options.map((option, j) => <label className="form-field" key={j}>Option {j + 1}<span className="quiz-option"><input type="radio" name={`correct-${i}`} checked={q.correctOption === j} onChange={() => updateQuestion(i, { correctOption: j })} aria-label={`Mark option ${j + 1} correct`} /><input value={option} onChange={e => updateQuestion(i, { options: q.options.map((v, k) => k === j ? e.target.value : v) })} maxLength={300} required /></span></label>)}
      <button type="button" className="button-secondary" onClick={() => updateQuestion(i, { options: [...q.options, ""] })} disabled={q.options.length >= 6}>Add option</button>
      <label className="form-field">Explanation (optional)<textarea value={q.explanation} onChange={e => updateQuestion(i, { explanation: e.target.value })} rows={2} maxLength={2000} /></label>
      {questions.length > 1 && <button type="button" className="text-action" onClick={() => setQuestions(current => current.filter((_, k) => k !== i))}>Remove question</button>}
    </fieldset>)}
    <button type="button" className="button-secondary" onClick={() => setQuestions(current => [...current, blankQuestion()])} disabled={questions.length >= 50}>Add question</button>
    {error && <p className="form-error">{error}</p>}
    <div className="form-actions"><button className="button-secondary" disabled={busy} onClick={() => save("draft")}>Save draft</button><button className="button-primary" disabled={busy} onClick={() => save("published")}>{busy ? "Saving…" : "Publish quiz"}</button></div>
  </section>;
}
