import React from 'react';
import { BookOpen, LogOut, Database, ChevronDown, User, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ activeTab, setActiveTab }) {
  const { user, logout } = useAuth();

  const publicLinks = [
    { id: 'home', label: 'HOME' },
    { id: 'user-login', label: 'USER LOGIN' },
    { id: 'user-signup', label: 'USER SIGNUP' },
    { id: 'admin-login', label: 'ADMIN LOGIN' },
    { id: 'schema', label: 'DB SCHEMA & ER', icon: Database },
  ];

  const userLinks = [
    { id: 'user-dashboard', label: 'DASHBOARD' },
    { id: 'user-issued', label: 'ISSUED BOOKS' },
    { id: 'user-books', label: 'LISTED BOOKS' },
    { id: 'schema', label: 'DB SCHEMA & ER', icon: Database },
  ];

  const adminLinks = [
    { id: 'admin-dashboard', label: 'DASHBOARD' },
    { id: 'admin-categories', label: 'CATEGORIES' },
    { id: 'admin-authors', label: 'AUTHORS' },
    { id: 'admin-books', label: 'BOOKS' },
    { id: 'admin-issued', label: 'ISSUE BOOKS' },
    { id: 'admin-students', label: 'REG STUDENTS' },
    { id: 'admin-password', label: 'CHANGE PASSWORD' },
    { id: 'schema', label: 'DB SCHEMA & ER', icon: Database },
  ];

  const links = !user ? publicLinks : user.role === 'admin' ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    setActiveTab('home');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#111827]/95 backdrop-blur border-b border-[#1f2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between py-3 gap-3">
          <button
            type="button"
            onClick={() =>
              setActiveTab(
                !user ? 'home' : user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard'
              )
            }
            className="flex items-center gap-3 text-left group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="block font-bold text-slate-100 text-base sm:text-lg tracking-tight group-hover:text-emerald-400 transition-colors">
                Online Library Management System
              </span>
              <span className="block text-[11px] text-slate-400">
                {user
                  ? user.role === 'admin'
                    ? `Admin Portal • ${user.username}`
                    : `Student Portal • ${user.student_id} (${user.full_name})`
                  : 'MySQL • Express • React'}
              </span>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-1.5">
            {links.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                      : 'text-slate-300 hover:bg-[#1f2937] hover:text-white'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  {item.label}
                </button>
              );
            })}

            {user?.role === 'user' && (
              <div className="dropdown dropdown-end">
                <label
                  tabIndex={0}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide cursor-pointer flex items-center gap-1 ${
                    activeTab === 'user-profile' || activeTab === 'user-password'
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-300 hover:bg-[#1f2937] hover:text-white'
                  }`}
                >
                  ACCOUNT
                  <ChevronDown className="w-3.5 h-3.5" />
                </label>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu p-2 shadow-xl bg-[#111827] border border-[#1f2937] rounded-xl w-48 mt-2 z-50"
                >
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('user-profile');
                        document.activeElement?.blur();
                      }}
                      className="text-xs font-medium text-slate-200 hover:bg-[#1f2937]"
                    >
                      <User className="w-3.5 h-3.5 text-emerald-400" />
                      My Profile
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('user-password');
                        document.activeElement?.blur();
                      }}
                      className="text-xs font-medium text-slate-200 hover:bg-[#1f2937]"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-indigo-400" />
                      Change Password
                    </button>
                  </li>
                </ul>
              </div>
            )}

            {user && (
              <button
                type="button"
                onClick={handleLogout}
                className="ml-1 px-3 py-2 rounded-lg text-xs font-bold tracking-wide bg-rose-600/90 hover:bg-rose-600 text-white flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                LOG ME OUT
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}