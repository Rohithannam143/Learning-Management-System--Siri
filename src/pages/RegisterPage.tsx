import { ArrowLeft, LockKeyhole, Mail, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "../components/Brand";

export default function RegisterPage() {
  return (
    <div className="auth-page">
      <Link to="/" className="auth-back"><ArrowLeft size={16} /> Back to home</Link>
      <section className="auth-card glass-panel">
        <Brand />
        <div className="auth-heading"><p className="eyebrow">YOUR LEARNING JOURNEY STARTS HERE</p><h1>Create your account</h1><p>Set up your student profile to explore the course catalogue.</p></div>
        <form onSubmit={(event) => event.preventDefault()}>
          <label className="form-field"><span>Full name</span><div><UserRound size={17} /><input type="text" name="name" placeholder="Your full name" autoComplete="name" minLength={2} required /></div></label>
          <label className="form-field"><span>Email address</span><div><Mail size={17} /><input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></div></label>
          <label className="form-field"><span>Password</span><div><LockKeyhole size={17} /><input type="password" name="password" placeholder="At least 8 characters" autoComplete="new-password" minLength={8} required /></div></label>
          <label className="form-field"><span>Confirm password</span><div><LockKeyhole size={17} /><input type="password" name="confirmPassword" placeholder="Enter your password again" autoComplete="new-password" minLength={8} required /></div></label>
          <label className="checkbox-field terms-field"><input type="checkbox" required /> I agree to the terms and privacy policy.</label>
          <button className="button-primary auth-submit" type="submit">Create student account</button>
        </form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        <p className="auth-note">This form is a UI foundation. Account creation will be enabled after API integration.</p>
      </section>
    </div>
  );
}