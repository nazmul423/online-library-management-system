import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiRequest } from '../api/client';

export default function AdminChangePassword() {
  const [form, setForm] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    if (form.new_password !== form.confirm_password) {
      setErr('New Password and Confirm Password do not match.');
      return;
    }
    setBusy(true);
    try {
      const res = await apiRequest('/admin/change-password', {
        method: 'PUT',
        body: JSON.stringify({
          current_password: form.current_password,
          new_password: form.new_password,
        }),
      });
      setMsg(res.message);
      setForm({ current_password: '', new_password: '', confirm_password: '' });
    } catch (error) {
      setErr(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="border-b border-[#1f2937] pb-4 flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-400">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Change Password</h1>
          <p className="text-sm text-slate-400">Update administrator credentials</p>
        </div>
      </div>

      {msg && (
        <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4" />
          {msg}
        </div>
      )}
      {err && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 flex items-center gap-2 text-sm">
          <AlertCircle className="w-4 h-4" />
          {err}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6 space-y-4 shadow-xl"
      >
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Current Password</label>
          <input
            type="password"
            required
            value={form.current_password}
            onChange={(e) => setForm({ ...form, current_password: e.target.value })}
            className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">New Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.new_password}
            onChange={(e) => setForm({ ...form, new_password: e.target.value })}
            className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">Confirm Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={form.confirm_password}
            onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
            className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
          />
        </div>

        <button
          type="submit"
          disabled={busy}
          className="btn w-full bg-indigo-600 hover:bg-indigo-500 border-none text-white"
        >
          {busy ? 'Updating...' : 'Change Password'}
        </button>
      </form>
    </div>
  );
}
