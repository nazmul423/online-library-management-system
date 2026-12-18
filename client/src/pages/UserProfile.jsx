import React, { useEffect, useState } from 'react';
import { UserCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ActiveBadge } from '../components/StatusBadge';

export default function UserProfile() {
  const { updateSessionUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ full_name: '', mobile_number: '', email: '' });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    apiRequest('/user/profile')
      .then((data) => {
        setProfile(data);
        setForm({
          full_name: data.full_name,
          mobile_number: data.mobile_number,
          email: data.email,
        });
      })
      .catch((e) => setErr(e.message));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    setSaving(true);
    try {
      const res = await apiRequest('/user/profile', {
        method: 'PUT',
        body: JSON.stringify(form),
      });
      setProfile(res.profile);
      updateSessionUser({
        full_name: res.profile.full_name,
        email: res.profile.email,
        mobile_number: res.profile.mobile_number,
      });
      setMsg(res.message);
    } catch (error) {
      setErr(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (!profile) {
    return <div className="py-12 text-center text-slate-400">Loading profile...</div>;
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="border-b border-[#1f2937] pb-4 flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-emerald-500/20 text-emerald-400">
          <UserCheck className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">My Profile</h1>
          <p className="text-sm text-slate-400">View account metadata and update contact details</p>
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

      <div className="bg-[#111827] border border-[#1f2937] rounded-2xl p-6 shadow-xl space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#0b1120] border border-[#1f2937]">
          <div>
            <span className="text-xs text-slate-400">Student ID</span>
            <p className="font-mono font-bold text-emerald-400 text-lg">{profile.student_id}</p>
          </div>
          <div>
            <span className="text-xs text-slate-400">Profile Status</span>
            <div className="mt-1">
              <ActiveBadge active={profile.status} />
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-400">Reg Date</span>
            <p className="text-sm text-slate-200">{new Date(profile.reg_date).toLocaleString()}</p>
          </div>
          <div>
            <span className="text-xs text-slate-400">Last Updation Date</span>
            <p className="text-sm text-slate-200">{new Date(profile.updation_date).toLocaleString()}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
            <input
              type="text"
              required
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Mobile Number</label>
            <input
              type="text"
              required
              value={form.mobile_number}
              onChange={(e) => setForm({ ...form, mobile_number: e.target.value })}
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">Email Address</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input input-bordered w-full bg-[#0b1120] border-[#1f2937] text-slate-100"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn bg-indigo-600 hover:bg-indigo-500 border-none text-white"
          >
            {saving ? 'Updating...' : 'Update Profile'}
          </button>
        </form>
      </div>
    </div>
  );
}