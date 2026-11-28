import { ArrowLeft, LockKeyhole, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";

export default function LoginPage() {
  return (
    <div className="auth-page">
      <Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link>
      <section className="auth-card glass-panel">
        <Brand />
        <div className="auth-heading"><p className="eyebrow">WELCOME BACK</p><h1>Sign in to learn</h1><p>Pick up where you left off. Your next step is waiting.</p></div>
        <form onSubmit={(event) => event.preventDefault()}>
          <label className="form-field"><span>Email address</span><div><Mail size={17} /><input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></div></label>
          <label className="form-field"><span>Password</span><div><LockKeyhole size={17} /><input type="password" name="password" placeholder="Enter your password" autoComplete="current-password" minLength={8} required /></div></label>
          <div className="form-options"><label className="checkbox-field"><input type="checkbox" /> Remember me</label><button type="button" className="inline-link" disabled>Forgot password?</button></div>
          <button className="button-primary auth-submit" type="submit">Sign in</button>
        </form>
        <p className="auth-switch">New to EduSphere? <Link to="/register">Create an account</Link></p>
        <p className="auth-note">Authentication will be connected to the secure API in the backend phase.</p>
      </section>
    </div>
  );
}