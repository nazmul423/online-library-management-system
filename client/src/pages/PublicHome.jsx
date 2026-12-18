import React, { useState } from 'react';
import { BookMarked, LogIn, UserPlus, ShieldCheck, KeyRound, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function PublicHome({ mode, setActiveTab }) {
  const { loginSession } = useAuth();

  const [userIdentifier, setUserIdentifier] = useState('');
  const [userPassword, setUserPassword] = useState('');

  const [signupForm, setSignupForm] = useState({
    full_name: '',
    email: '',
    mobile_number: '',
    password: '',
    confirm_password: '',
  });
  const [createdStudentId, setCreatedStudentId] = useState('');

  const [showRecovery, setShowRecovery] = useState(false);
  const [recoveryForm, setRecoveryForm] = useState({
    student_id: '',
    email: '',
    mobile_number: '',
    new_password: '',
  });

  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const clearAlerts = () => {
    setError('');
    setSuccess('');
  };

  const handleUserLogin = async (e) => {
    e.preventDefault();
    clearAlerts();
    setBusy(true);
    try {
      const data = await apiRequest('/auth/user/login', {
        method: 'POST',
        body: JSON.stringify({ identifier: userIdentifier, password: userPassword }),
      });
      loginSession(data.token, data.user);
      setActiveTab('user-dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleUserSignup = async (e) => {
    e.preventDefault();
    clearAlerts();
    setCreatedStudentId('');
    if (signupForm.password !== signupForm.confirm_password) {
      setError('Password and Confirm Password do not match.');
      return;
    }
    setBusy(true);
    try {
      const data = await apiRequest('/auth/user/signup', {
        method: 'POST',
        body: JSON.stringify({
          full_name: signupForm.full_name,
          email: signupForm.email,
          mobile_number: signupForm.mobile_number,
          password: signupForm.password,
        }),
      });
      setCreatedStudentId(data.student.student_id);
      setSuccess(data.message);
      setSignupForm({ full_name: '', email: '', mobile_number: '', password: '', confirm_password: '' });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleRecoverPassword = async (e) => {
    e.preventDefault();
    clearAlerts();
    setBusy(true);
    try {
      const data = await apiRequest('/auth/user/recover-password', {
        method: 'POST',
        body: JSON.stringify(recoveryForm),
      });
      setSuccess(data.message);
      setRecoveryForm({ student_id: '', email: '', mobile_number: '', new_password: '' });
      setShowRecovery(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    clearAlerts();
    setBusy(true);
    try {
      const data = await apiRequest('/auth/admin/login', {
        method: 'POST',
        body: JSON.stringify({ username: adminUsername, password: adminPassword }),
      });
      loginSession(data.token, data.user);
      setActiveTab('admin-dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      {mode === 'home' && (
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#111827] via-[#0f172a] to-[#1e1b4b] border border-[#1f2937] p-8 sm:p-12 shadow-2xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <BookMarked className="w-3.5 h-3.5" />
              Digital Academic Library Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Discover, Borrow &amp; Manage Books Effortlessly
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Welcome to the Online Library Management System powered by MySQL, Express, and React.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => { clearAlerts(); setActiveTab('user-signup'); }}
                className="btn bg-emerald-600 hover:bg-emerald-500 border-none text-white btn-sm sm:btn-md"
              >
                <UserPlus className="w-4 h-4" />
                Register as New Student
              </button>
              <button
                type="button"
                onClick={() => { clearAlerts(); setActiveTab('admin-login'); }}
                className="btn bg-[#1f2937] hover:bg-slate-700 border border-slate-600 text-slate-100 btn-sm sm:btn-md"
              >
                <ShieldCheck className="w-4 h-4 text-indigo-400" />
                Admin Portal
              </button>
            </div>
          </div>
        </section>
      )}

      {error && (
        <div className="max-w-xl mx-auto alert bg-rose-500/15 border border-rose-500/40 text-rose-300 rounded-xl flex items-center gap-3 p-4">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span className="text-sm">{error}</span>
        </div>
      )}
      {success && (
        <div className="max-w-xl mx-auto bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 rounded-xl p-4 space-y-2">
          <div className="flex items-center gap-2 font-semibold">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>{success}</span>
          </div>
          {createdStudentId && (
            <div className="p-3 rounded-lg bg-[#0b1120] border border-emerald-500/40 text-center">
              <p className="text-xs text-slate-400 uppercase tracking-wider">Assigned Student ID</p>
              <p className="text-2xl font-extrabold text-emerald-400 tracking-widest mt-1">
                {createdStudentId}
              </p>
            </div>
          )}
        </div>
      )}

      {(mode === 'home' || mode === 'user-login') && !showRecovery && (
        <div className="max-w-md mx-auto bg-[#111827] border border-[#1f2937] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400">
              <LogIn className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">User Login</h2>
              <p className="text-xs text-slate-400">Sample: SID001 / Student@123</p>
            </div>
          </div>

          <form onSubmit={handleUserLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Student ID or Email</label>
              <input
                type="text"
                required
                value={userIdentifier}
                onChange={(e) => setUserIdentifier(e.target.value)}
                placeholder="e.g. SID001"
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password</label>
              <input
                type="password"
                required
                value={userPassword}
                onChange={(e) => setUserPassword(e.target.value)}
                placeholder="Enter password"
                className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
              />
            </div>

            <button type="submit" disabled={busy} className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-none text-white">
              {busy ? 'Signing in...' : 'LOGIN'}
            </button>

            <div className="flex items-center justify-between text-xs pt-2 border-t border-[#1f2937]">
              <button type="button" onClick={() => { clearAlerts(); setShowRecovery(true); }} className="text-emerald-400 hover:underline">
                Forgot Password?
              </button>
              <button type="button" onClick={() => { clearAlerts(); setActiveTab('user-signup'); }} className="text-indigo-400 hover:underline">
                Not Registered Yet? Sign Up
              </button>
            </div>
          </form>
        </div>
      )}

      {(mode === 'home' || mode === 'user-login') && showRecovery && (
        <div className="max-w-md mx-auto bg-[#111827] border border-[#1f2937] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Password Recovery</h2>
              <p className="text-xs text-slate-400">Verify Student ID, Email, and Mobile Number</p>
            </div>
          </div>

          <form onSubmit={handleRecoverPassword} className="space-y-4">
            <input type="text" required placeholder="Student ID (e.g. SID001)" value={recoveryForm.student_id} onChange={(e) => setRecoveryForm({ ...recoveryForm, student_id: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <input type="email" required placeholder="Registered Email" value={recoveryForm.email} onChange={(e) => setRecoveryForm({ ...recoveryForm, email: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <input type="text" required placeholder="Registered Mobile Number" value={recoveryForm.mobile_number} onChange={(e) => setRecoveryForm({ ...recoveryForm, mobile_number: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <input type="password" required minLength={6} placeholder="New Password" value={recoveryForm.new_password} onChange={(e) => setRecoveryForm({ ...recoveryForm, new_password: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <button type="submit" disabled={busy} className="btn w-full bg-emerald-600 hover:bg-emerald-500 border-none text-white">
              {busy ? 'Resetting...' : 'Reset Password'}
            </button>
            <button type="button" onClick={() => { clearAlerts(); setShowRecovery(false); }} className="btn btn-ghost btn-sm w-full text-slate-400">
              Back to User Login
            </button>
          </form>
        </div>
      )}

      {mode === 'user-signup' && (
        <div className="max-w-lg mx-auto bg-[#111827] border border-[#1f2937] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Student Signup</h2>
              <p className="text-xs text-slate-400">Auto-generates your unique Student ID</p>
            </div>
          </div>

          <form onSubmit={handleUserSignup} className="space-y-4">
            <input type="text" required placeholder="Full Name" value={signupForm.full_name} onChange={(e) => setSignupForm({ ...signupForm, full_name: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="Mobile Number" value={signupForm.mobile_number} onChange={(e) => setSignupForm({ ...signupForm, mobile_number: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
              <input type="email" required placeholder="Email Address" value={signupForm.email} onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input type="password" required minLength={6} placeholder="Password (min 6)" value={signupForm.password} onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
              <input type="password" required minLength={6} placeholder="Confirm Password" value={signupForm.confirm_password} onChange={(e) => setSignupForm({ ...signupForm, confirm_password: e.target.value })} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            </div>
            <button type="submit" disabled={busy} className="btn w-full bg-emerald-600 hover:bg-emerald-500 border-none text-white">
              {busy ? 'Creating Account...' : 'REGISTER NOW'}
            </button>
          </form>
        </div>
      )}

      {mode === 'admin-login' && (
        <div className="max-w-md mx-auto bg-[#111827] border border-[#1f2937] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Admin Login</h2>
              <p className="text-xs text-slate-400">Default: admin / Admin@123</p>
            </div>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <input type="text" required placeholder="Username (admin)" value={adminUsername} onChange={(e) => setAdminUsername(e.target.value)} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <input type="password" required placeholder="Password" value={adminPassword} onChange={(e) => setAdminPassword(e.target.value)} className="input input-bordered w-full bg-[#0b1120] border-[#1f2937]" />
            <button type="submit" disabled={busy} className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-none text-white">
              {busy ? 'Authenticating...' : 'ADMIN LOGIN'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}