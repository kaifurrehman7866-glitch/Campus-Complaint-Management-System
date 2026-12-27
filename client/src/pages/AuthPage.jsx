import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UniversityBrand from '../components/UniversityBrand';

export default function AuthPage({ registerMode = false }) {
  const { login, register, user } = useAuth();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={user.role === 'Administrator' ? '/admin' : '/dashboard'} replace />;

  const setField = (field) => (event) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (registerMode && form.password !== form.confirmPassword) {
      setError('The passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      if (registerMode) {
        await register({ fullName: form.fullName, email: form.email, password: form.password });
      } else {
        await login({ email: form.email, password: form.password });
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-orb orb-one" />
      <div className="auth-orb orb-two" />
      <section className="auth-story">
        <UniversityBrand inverse />
        <div className="auth-story-content">
          <span className="auth-kicker"><span /> SAHIWAL CAMPUS · STUDENT SERVICES</span>
          <h1>Better campus.<br /><em>One report at a time.</em></h1>
          <p>Report facility concerns, follow their progress, and help keep your campus running smoothly.</p>
        </div>
        <div className="auth-story-footer"><ShieldCheck /> A secure portal for the COMSATS community</div>
      </section>

      <section className="auth-main">
        <div className="auth-mobile-brand"><UniversityBrand /></div>
        <div className="auth-card">
          <div className="auth-heading">
            <span className="eyebrow">{registerMode ? 'JOIN THE CAMPUS PORTAL' : 'CAMPUS COMPLAINT PORTAL'}</span>
            <h2>{registerMode ? 'Create your account' : 'Welcome back'}</h2>
            <p>{registerMode ? 'Register as a student to submit and track complaints.' : 'Sign in to continue to your campus workspace.'}</p>
          </div>

          {error && <div className="alert error" role="alert"><AlertCircle />{error}</div>}

          <form onSubmit={submit} className="auth-form">
            {registerMode && (
              <label className="field-label">Full name
                <span className="input-wrap"><UserRound /><input autoComplete="name" value={form.fullName} onChange={setField('fullName')} placeholder="Enter your full name" minLength="2" required /></span>
              </label>
            )}
            <label className="field-label">Email address
              <span className="input-wrap"><Mail /><input type="email" autoComplete="email" value={form.email} onChange={setField('email')} placeholder="you@university.edu" required /></span>
            </label>
            <label className="field-label">Password
              <span className="input-wrap"><LockKeyhole /><input type={showPassword ? 'text' : 'password'} autoComplete={registerMode ? 'new-password' : 'current-password'} value={form.password} onChange={setField('password')} placeholder={registerMode ? 'At least 8 characters' : 'Enter your password'} minLength={registerMode ? 8 : undefined} required /><button className="password-toggle" type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff /> : <Eye />}</button></span>
            </label>
            {registerMode && (
              <label className="field-label">Confirm password
                <span className="input-wrap"><LockKeyhole /><input type={showConfirm ? 'text' : 'password'} autoComplete="new-password" value={form.confirmPassword} onChange={setField('confirmPassword')} placeholder="Re-enter your password" minLength="8" required /><button className="password-toggle" type="button" onClick={() => setShowConfirm((value) => !value)} aria-label={showConfirm ? 'Hide confirmation password' : 'Show confirmation password'}>{showConfirm ? <EyeOff /> : <Eye />}</button></span>
              </label>
            )}
            <button className="primary-btn auth-submit" disabled={submitting}>
              {submitting ? <><span className="button-spinner" />{registerMode ? 'Creating account...' : 'Signing in...'}</> : <>{registerMode ? 'Create student account' : 'Sign in to portal'}<ArrowRight /></>}
            </button>
          </form>

          <div className="auth-switch">
            {registerMode ? 'Already have an account?' : 'New to the portal?'}
            {' '}<Link to={registerMode ? '/login' : '/register'}>{registerMode ? 'Sign in' : 'Create a student account'}</Link>
          </div>
          <div className="auth-system-name">Campus Complaint and Maintenance Management System</div>
        </div>
        <footer className="auth-footer">COMSATS University Islamabad <span>·</span> Sahiwal Campus</footer>
      </section>
    </main>
  );
}
