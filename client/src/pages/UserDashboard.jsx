import React, { useEffect, useState } from 'react';
import { BookOpen, BookCheck, Clock } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function UserDashboard({ setActiveTab }) {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalListedBooks: 0,
    totalIssuedByUser: 0,
    notReturnedCount: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/user/dashboard')
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      title: 'Books Listed',
      value: stats.totalListedBooks,
      icon: BookOpen,
      accent: 'from-indigo-500/20 to-indigo-500/5 border-indigo-500/30 text-indigo-400',
      action: () => setActiveTab('user-books'),
      hint: 'Browse catalog',
    },
    {
      title: 'My Issued Books',
      value: stats.totalIssuedByUser,
      icon: BookCheck,
      accent: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-400',
      action: () => setActiveTab('user-issued'),
      hint: 'View borrowing history',
    },
    {
      title: 'Books Not Returned Yet',
      value: stats.notReturnedCount,
      icon: Clock,
      accent: 'from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-400',
      action: () => setActiveTab('user-issued'),
      hint: 'Check due books',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#1f2937] pb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Student Dashboard</h1>
          <p className="text-sm text-slate-400">
            Welcome back, <span className="text-emerald-400 font-semibold">{user?.full_name}</span> ({user?.student_id})
          </p>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading dashboard metrics...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                type="button"
                onClick={card.action}
                className={`text-left p-6 rounded-2xl bg-gradient-to-br ${card.accent} border bg-[#111827] hover:scale-[1.01] transition-transform shadow-lg`}
              >
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-[#0b1120]/70">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-4xl font-extrabold text-white">{card.value}</span>
                </div>
                <h3 className="mt-5 text-base font-semibold text-slate-100">{card.title}</h3>
                <p className="text-xs text-slate-400 mt-1">{card.hint} →</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}