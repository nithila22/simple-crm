import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon, AlertCircle } from 'lucide-react';
import API from '../api.js';

const parseError = err => {
  if (!err.response) return null;
  const detail = err.response?.data?.detail;
  if (!detail) return 'Something went wrong. Please try again.';
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) return detail.map(d => d.msg).join(', ');
  return 'Something went wrong. Please try again.';
};

const sleep = ms => new Promise(r => setTimeout(r, ms));

const LoginPage = ({ dark, setDark, onLogout }) => {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');
  const [status, setStatus] = React.useState('');
  const [toast, setToast] = React.useState(null);
  const toastColorClass = toast && toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600';

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        setStatus(attempt === 1 ? 'Signing in...' : `Retrying (${attempt}/3)`);
        const res = await API.post('/auth/login', { email, password });
        localStorage.setItem('token', res.data.access_token);
        if (res.data.display_name) localStorage.setItem('display_name', res.data.display_name);
        if (res.data.user_id) localStorage.setItem('user_id', String(res.data.user_id));
        if (res.data.email) localStorage.setItem('user_email', res.data.email);
        navigate('/dashboard');
        return;
      } catch (err) {
        const msg = parseError(err);
        if (msg) { setError(msg); setStatus(null); setLoading(false); return; }
        if (attempt < 3) { await sleep(15000); }
      }
    }
    setError('Backend took too long. Wait 30 seconds then try again.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="animate-float-slow absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 opacity-20 dark:opacity-10 blur-3xl" />
        <div className="animate-float-slower absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-gradient-to-br from-sky-500 to-cyan-500 opacity-10 dark:opacity-[0.07] blur-3xl" />
      </div>
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-cyan-500 mx-auto mb-3 flex items-center justify-center shadow-lg shadow-sky-500/30">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm ring-1 ring-black/5 dark:ring-white/5 border border-slate-100 dark:border-slate-700 p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" className="input" required />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 dark:text-slate-300">Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="input" required />
          </div>
          {error && (
            <div className="flex items-center text-sm text-red-600">
              <AlertCircle size={16} className="mr-1" /> {error}
            </div>
          )}
          {status && <p className="text-sm text-slate-500 dark:text-slate-400">{status}</p>}
          <button type="submit" disabled={loading} className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-white font-medium bg-gradient-to-r from-sky-500 to-cyan-500 hover:opacity-90 active:scale-[0.97] shadow-lg shadow-sky-500/25 transition-all duration-150">
            Sign In
          </button>
        </form>
        <p className="text-center text-sm text-slate-500 mt-4">
          Don't have an account? <Link to="/register" className="font-medium underline bg-gradient-to-r from-sky-500 to-cyan-500 bg-clip-text text-transparent">Sign up</Link>
        </p>
        {toast && (
          <div className={`animate-scale-in fixed bottom-4 right-4 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white z-50 ${toastColorClass}`}>
            {toast.msg}
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
