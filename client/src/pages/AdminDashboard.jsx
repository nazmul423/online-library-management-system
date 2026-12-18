import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, Users, PenTool, FolderTree } from 'lucide-react';
import { apiRequest } from '../api/client';

export default function AdminDashboard({ setActiveTab }) {
  const [stats, setStats] = useState({
    booksListed: 0,
    booksNotReturned: 0,
    registeredUsers: 0,
    authorsListed: 0,
    listedCategories: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiRequest('/admin/dashboard')
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    {
      label: 'Books Listed',
      value: stats.booksListed,
      icon: BookOpen,
      color: 'text-emerald-400 border-emerald-500/30',
      tab: 'admin-books',
    },
    {
      label: 'Books Not Returned Yet',
      value: stats.booksNotReturned,
      icon: Clock,
      color: 'text-amber-400 border-amber-500/30',
      tab: 'admin-issued',
    },
    {
      label: 'Registered Users',
      value: stats.registeredUsers,
      icon: Users,
      color: 'text-indigo-400 border-indigo-500/30',
      tab: 'admin-students',
    },
    {
      label: 'Authors Listed',
      value: stats.authorsListed,
      icon: PenTool,
      color: 'text-sky-400 border-sky-500/30',
      tab: 'admin-authors',
    },
    {
      label: 'Listed Categories',
      value: stats.listedCategories,
      icon: FolderTree,
      color: 'text-purple-400 border-purple-500/30',
      tab: 'admin-categories',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-[#1f2937] pb-4">
        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="text-sm text-slate-400">Live overview of library inventory, circulation, and users</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading admin dashboard...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => setActiveTab(c.tab)}
                className={`text-left p-5 rounded-2xl bg-[#111827] border ${c.color} hover:bg-[#1f2937]/60 transition-all shadow-lg`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#0b1120]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl font-extrabold text-white">{c.value}</span>
                </div>
                <p className="text-sm font-semibold text-slate-200">{c.label}</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}