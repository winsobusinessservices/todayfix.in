import React from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { Building2, LayoutDashboard, MessageSquare, CreditCard, Settings, Bell, LogOut } from 'lucide-react';
import { useAuthStore } from '../../store/authStore.js';
import { PageTransition } from '../common/PageTransition.jsx';

export default function DashboardLayout() {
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
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/dashboard/listing', label: 'My Listing', icon: Building2 },
    { to: '/dashboard/inbox', label: 'Leads Inbox', icon: MessageSquare },
    { to: '/dashboard/billing', label: 'Billing', icon: CreditCard },
    { to: '/dashboard/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="fixed bottom-0 left-0 top-0 w-64 border-r border-slate-200 bg-white">
        <div className="flex h-16 items-center gap-2 border-b border-slate-100 px-6">
          <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
            <Building2 size={18} />
          </span>
          <span className="font-bold text-slate-900">Business Hub</span>
        </div>
        
        <div className="flex h-[calc(100vh-4rem)] flex-col justify-between p-4">
          <nav className="grid gap-1">
            {sidebarLinks.map(link => (
              <NavLink key={link.to} to={link.to} end={link.to === '/dashboard'} className={navClass}>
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

      <main className="ml-64 flex-1">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-end border-b border-slate-200 bg-white/80 px-8 backdrop-blur gap-4">
          <button className="relative text-slate-500 hover:text-slate-900">
            <Bell size={20} />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">3</span>
          </button>
          <div className="h-8 w-8 rounded-full bg-slate-200" />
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
