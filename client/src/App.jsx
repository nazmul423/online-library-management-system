import React, { useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import PublicHome from './pages/PublicHome';
import UserDashboard from './pages/UserDashboard';
import UserListedBooks from './pages/UserListedBooks';
import UserIssuedBooks from './pages/UserIssuedBooks';
import UserProfile from './pages/UserProfile';
import UserChangePassword from './pages/UserChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import AdminCategories from './pages/AdminCategories';
import AdminAuthors from './pages/AdminAuthors';
import AdminBooks from './pages/AdminBooks';
import AdminIssuedBooks from './pages/AdminIssuedBooks';
import AdminStudents from './pages/AdminStudents';
import AdminChangePassword from './pages/AdminChangePassword';
import SchemaErTab from './pages/SchemaErTab';

function MainShell() {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    if (loading) return;
    if (!user) {
      if (!['home', 'user-login', 'user-signup', 'admin-login', 'schema'].includes(activeTab)) {
        setActiveTab('home');
      }
    } else if (user.role === 'admin') {
      if (!activeTab.startsWith('admin-') && activeTab !== 'schema') {
        setActiveTab('admin-dashboard');
      }
    } else if (user.role === 'user') {
      if (!activeTab.startsWith('user-') && activeTab !== 'schema') {
        setActiveTab('user-dashboard');
      }
    }
  }, [user, loading, activeTab]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0b1120] flex items-center justify-center text-slate-300">
        Loading Online Library Management System...
      </div>
    );
  }

  const renderContent = () => {
    if (activeTab === 'schema') {
      return <SchemaErTab />;
    }

    if (!user) {
      return <PublicHome mode={activeTab} setActiveTab={setActiveTab} />;
    }

    if (user.role === 'user') {
      switch (activeTab) {
        case 'user-dashboard':
          return <UserDashboard setActiveTab={setActiveTab} />;
        case 'user-books':
          return <UserListedBooks />;
        case 'user-issued':
          return <UserIssuedBooks />;
        case 'user-profile':
          return <UserProfile />;
        case 'user-password':
          return <UserChangePassword />;
        default:
          return <UserDashboard setActiveTab={setActiveTab} />;
      }
    }

    if (user.role === 'admin') {
      switch (activeTab) {
        case 'admin-dashboard':
          return <AdminDashboard setActiveTab={setActiveTab} />;
        case 'admin-categories':
          return <AdminCategories />;
        case 'admin-authors':
          return <AdminAuthors />;
        case 'admin-books':
          return <AdminBooks />;
        case 'admin-issued':
          return <AdminIssuedBooks />;
        case 'admin-students':
          return <AdminStudents />;
        case 'admin-password':
          return <AdminChangePassword />;
        default:
          return <AdminDashboard setActiveTab={setActiveTab} />;
      }
    }

    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0b1120] text-slate-100">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {renderContent()}
      </main>
      <footer className="border-t border-[#1f2937] bg-[#111827]/70 py-4 text-center text-xs text-slate-500">
        Online Library Management System • React + Tailwind/DaisyUI + Express + MySQL
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainShell />
    </AuthProvider>
  );
}