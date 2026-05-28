import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { findLocalAccount } from '../services/localAuth';
import { CheckCircle2, KeyRound, ShieldAlert, UserCheck } from 'lucide-react';

export default function Login() {
  const location = useLocation();
  const [username, setUsername] = useState(location.state?.username || 'admin');
  const [password, setPassword] = useState(location.state?.username ? '' : 'admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let account;

      try {
        const response = await authAPI.login(username, password);
        account = response.data;
      } catch {
        account = findLocalAccount(username, password);
        if (!account) {
          throw new Error('Invalid username or security key.');
        }
      }

      const { access_token, user_name, role } = account;
      login(user_name, access_token, role, account);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Invalid gateway authentication handshake.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-blue-600/10 flex items-center justify-center rounded-xl text-blue-500 mb-3">
            <KeyRound size={24} />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Enterprise Infrastructure</h2>
          <p className="text-sm text-slate-400 mt-1">Sign in to control your enterprise report engines</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-950/30 border border-rose-900 rounded-xl flex items-start gap-3 text-rose-400 text-sm">
            <ShieldAlert size={18} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {location.state?.signupSuccess && (
          <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-900 rounded-xl flex items-start gap-3 text-emerald-400 text-sm">
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <span>Account created successfully. Authenticate with the same username and security key.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500"><UserCheck size={18} /></span>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Security Key</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium py-3 rounded-xl text-sm transition-colors mt-2"
          >
            {loading ? 'Executing Secure Handshake...' : 'Authenticate'}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-400">
            Need a control profile?{' '}
            <Link to="/signup" className="text-blue-400 hover:text-blue-300 font-semibold">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
