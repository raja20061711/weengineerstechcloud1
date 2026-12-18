import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../ui/LogoBadge';
import {
  UserCheck,
  Layers,
  CheckCircle2,
  Calendar,
  Users,
  FileText,
  Bell,
  User,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

export const EmployeeLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navLinks = [
    { to: '/employee/dashboard', label: 'My Dashboard', icon: UserCheck },
    { to: '/employee/projects', label: 'My Projects', icon: Layers },
    { to: '/employee/tasks', label: 'My Tasks', icon: CheckCircle2 },
    { to: '/employee/deadlines', label: 'My Deadlines', icon: Calendar },
    { to: '/employee/documents', label: 'Documents & Certificates', icon: FileText },
    { to: '/employee/notifications', label: 'Notifications', icon: Bell },
    { to: '/employee/profile', label: 'My Profile & Attendance', icon: User },
  ];

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col md:flex-row antialiased select-none">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/10 bg-[#0E1322]/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <LogoBadge variant="compact" linkTo="/employee/dashboard" />
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
            Employee Portal
          </span>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-[#0A0D18] border-r border-white/[0.08] flex-shrink-0 z-40 flex flex-col justify-between p-4 md:sticky md:top-0 md:h-screen overflow-y-auto`}
      >
        <div className="space-y-6">
          {/* Logo */}
          <div className="hidden md:flex flex-col gap-2 pb-4 border-b border-white/[0.08]">
            <LogoBadge variant="hero" linkTo="/employee/dashboard" />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-bold uppercase tracking-wider">
                Staff Workstation
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            <span className="text-[10px] font-mono uppercase font-bold text-slate-500 tracking-wider px-3 mb-2 block">
              Staff Navigation
            </span>
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-300 border border-emerald-500/30 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`
                  }
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Footer Profile & Logout */}
        <div className="pt-4 border-t border-white/[0.08] space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 text-xs">
              {user?.name?.slice(0, 2).toUpperCase() || 'EM'}
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-white truncate">{user?.name || 'Engineer'}</div>
              <div className="text-[10px] text-slate-400 truncate">{user?.email}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLogout}
              className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/30 text-slate-300 hover:text-rose-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
            <Link
              to="/"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
              title="Public Site"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 bg-[#07090E] overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};
