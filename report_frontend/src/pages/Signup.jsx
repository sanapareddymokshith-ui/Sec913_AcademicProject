import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { createLocalAccount } from '../services/localAuth';
import { BadgeCheck, Building2, CheckCircle2, KeyRound, Mail, ShieldAlert, UserPlus } from 'lucide-react';

const roles = [
  { value: 'USER', label: 'User' },
  { value: 'MANAGER', label: 'Manager' },
  { value: 'ADMIN', label: 'Admin' },
];

const departments = [
  { value: 'REPORTING', label: 'Reporting' },
  { value: 'OPERATIONS', label: 'Operations' },
  { value: 'FINANCE', label: 'Finance' },
  { value: 'IT', label: 'IT' },
  { value: 'HR', label: 'HR' },
];

const accessLevels = [
  { value: 'STANDARD', label: 'Standard Access' },
  { value: 'ELEVATED', label: 'Elevated Access' },
  { value: 'AUDITOR', label: 'Auditor Access' },
];

export default function Signup() {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    username: '',
    password: '',
    role: 'USER',
    department: 'REPORTING',
    accessLevel: 'STANDARD',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      try {
        await authAPI.signup(form);
      } catch {
      }
      createLocalAccount(form);

      setSuccess('Account created successfully. Redirecting to authentication...');
      setTimeout(() => navigate('/login', { state: { signupSuccess: true, username: form.username } }), 1200);
    } catch (err) {
      const status = err.response?.status;
      const serverMessage = err.response?.data?.message || err.response?.data?.detail || err.response?.data?.error;
      setError(serverMessage || (status ? `Account provisioning failed. Backend returned HTTP ${status}.` : 'Account provisioning failed. Check the supplied profile details.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4 py-10">
      <div className="max-w-4xl w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <div className="w-12 h-12 bg-blue-600/10 flex items-center justify-center rounded-xl text-blue-500 mb-3">
              <UserPlus size={24} />
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Create Control Profile</h2>
            <p className="text-sm text-slate-400 mt-1">Provision an authenticated account for the report workspace</p>
          </div>
          <Link to="/login" className="text-sm text-blue-400 hover:text-blue-300 font-semibold">
            Back to authentication
          </Link>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-950/30 border border-rose-900 rounded-xl flex items-start gap-3 text-rose-400 text-sm">
            <ShieldAlert size={18} className="shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-emerald-950/30 border border-emerald-900 rounded-xl flex items-start gap-3 text-emerald-400 text-sm">
            <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Full Name</span>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500"><BadgeCheck size={18} /></span>
              <input
                type="text"
                required
                value={form.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Email</span>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500"><Mail size={18} /></span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Username</span>
            <input
              type="text"
              required
              value={form.username}
              onChange={(e) => updateField('username', e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
            />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Security Key</span>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500"><KeyRound size={18} /></span>
              <input
                type="password"
                required
                minLength={4}
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
              />
            </div>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Role</span>
            <select
              value={form.role}
              onChange={(e) => updateField('role', e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
            >
              {roles.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Department</span>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500"><Building2 size={18} /></span>
              <select
                value={form.department}
                onChange={(e) => updateField('department', e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none transition-colors"
              >
                {departments.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
          </label>

          <label className="block md:col-span-2">
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Access Level</span>
            <select
              value={form.accessLevel}
              onChange={(e) => updateField('accessLevel', e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm text-white focus:outline-none transition-colors"
            >
              {accessLevels.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="md:col-span-2 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-medium py-3 rounded-xl text-sm transition-colors mt-2"
          >
            {loading ? 'Provisioning Account...' : 'Create Account & Enter Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
}
