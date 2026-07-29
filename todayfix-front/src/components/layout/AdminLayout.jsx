import React from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2, LayoutDashboard, Users, Folders, MapPin, MessageSquare, Briefcase, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { PageTransition } from '../common/PageTransition.jsx';

export default function AdminLayout() {
  const logout = useAuthStore(state => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navClass = ({ isActive }) =>
    `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-primary text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  const sidebarLinks = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/businesses', label: 'Businesses', icon: Briefcase },
    { to: '/admin/categories', label: 'Categories', icon: Folders },
    { to: '/admin/cities', label: 'Cities', icon: MapPin },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/reviews', label: 'Reviews', icon: MessageSquare },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed bottom-0 left-0 top-0 w-64 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
            <Building2 size={18} />
          </span>
          <span className="font-bold text-slate-900">Admin Panel</span>
        </div>
        
        <div className="flex h-[calc(100vh-4rem)] flex-col justify-between p-4">
          <nav className="grid gap-1">
            {sidebarLinks.map(link => (
              <NavLink key={link.to} to={link.to} end={link.to === '/admin'} className={navClass}>
                <link.icon size={18} />
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="grid gap-1 border-t border-slate-100 pt-4">
            <Link to="/" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900">
              <Building2 size={18} />
              View Public Site
            </Link>
            <button onClick={handleLogout} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50">
              <LogOut size={18} />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur">
          <h1 className="text-lg font-semibold text-slate-900">Admin Overview</h1>
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-slate-200" />
          </div>
        </header>
        <div className="p-8">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </div>
      </main>
    </div>
  );
}
