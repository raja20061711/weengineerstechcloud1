import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../ui/LogoBadge';
import { api } from '../../services/api';
import { NotificationItem } from '../../types';
import {
  LayoutDashboard,
  FolderGit2,
  Layers,
  Users,
  Inbox,
  Star,
  FileText,
  Bell,
  History,
  LogOut,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Crown,
  Shield,
  CheckCircle2,
  Briefcase,
  Building,
  CreditCard,
  Calendar,
  HelpCircle,
  FileCheck,
  Sparkles,
  Activity,
  Search,
  Check,
} from 'lucide-react';

interface NavGroup {
  group: string;
  items: {
    name: string;
    path: string;
    icon: React.FC<{ className?: string }>;
    accent: string;
    badge?: string;
  }[];
}

export const AdminLayout: React.FC = () => {
  const { user, logout, isFounder } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.getNotifications();
        if (res.success) {
          setNotifications(res.notifications);
          setUnreadCount(res.unreadCount);
        }
      } catch (err) {
        // non-blocking
      }
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications((prev) =>
        prev.map((n) => (id === 'all' || n._id === id ? { ...n, isRead: true } : n))
      );
      if (id === 'all') setUnreadCount(0);
      else setUnreadCount((c) => Math.max(0, c - 1));
    } catch (err) {
      console.error(err);
    }
  };

  const navGroups: NavGroup[] = [
    {
      group: 'OPERATIONS',
      items: [
        { name: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard, accent: 'text-amber-400' },
        { name: 'Projects', path: '/admin/projects', icon: FolderGit2, accent: 'text-orange-400' },
        { name: 'Tasks Board', path: '/admin/tasks', icon: FolderGit2, accent: 'text-blue-400' },
        { name: 'Clients', path: '/admin/clients', icon: Building, accent: 'text-indigo-400' },
        { name: 'Inquiries', path: '/admin/enquiries', icon: Inbox, accent: 'text-purple-400' },
      ],
    },
    {
      group: 'WORKFORCE & HR',
      items: [
        { name: 'Employees', path: '/admin/employees', icon: Users, accent: 'text-blue-400' },
        { name: 'Onboarding', path: '/admin/onboarding', icon: CheckCircle2, accent: 'text-emerald-400' },
        { name: 'Leaves & Attendance', path: '/admin/leaves', icon: Calendar, accent: 'text-sky-400' },
      ],
    },
    {
      group: 'DOCUMENTS & FINANCE',
      items: [
        { name: 'Letters & Docs', path: '/admin/documents', icon: FileText, accent: 'text-amber-300' },
        { name: 'Certificates & QR', path: '/admin/certificates', icon: FileCheck, accent: 'text-yellow-400' },
        { name: 'Finance & Invoices', path: '/admin/finance', icon: CreditCard, accent: 'text-emerald-400' },
        { name: 'Support Tickets', path: '/admin/support', icon: HelpCircle, accent: 'text-rose-400' },
      ],
    },
    {
      group: 'WEBSITE',
      items: [
        { name: 'Services', path: '/admin/services', icon: Layers, accent: 'text-purple-400' },
        { name: 'Leadership & Team', path: '/admin/team', icon: Users, accent: 'text-amber-400' },
        { name: 'Reviews', path: '/admin/reviews', icon: Star, accent: 'text-amber-300' },
        { name: 'Audit Logs', path: '/admin/audit-logs', icon: History, accent: 'text-slate-400' },
      ],
    },
  ];

  const currentNav = navGroups
    .flatMap((g) => g.items)
    .find((n) => n.path === location.pathname);

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col md:flex-row antialiased selection:bg-[#D4972C]/40 selection:text-white">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0A0E1A] border-b border-white/10 px-4 py-3 flex items-center justify-between sticky top-0 z-40 backdrop-blur-xl">
        <LogoBadge variant="compact" />
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl cursor-pointer"
        >
          {sidebarOpen ? <X className="w-5 h-5 text-[#E6C875]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-72 bg-[#090D17]/95 border-r border-white/[0.08] z-50 flex flex-col justify-between transition-transform duration-200 backdrop-blur-2xl shadow-2xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col">
          {/* Sidebar Top: Logo */}
          <div className="p-5 border-b border-white/[0.08] flex items-center justify-between bg-gradient-to-b from-white/[0.02] to-transparent">
            <LogoBadge variant="portal" />
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile Card */}
          <div className="p-3 mx-3 my-3 rounded-2xl bg-[#0E1424] border border-white/[0.08] flex items-center gap-3 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E6C875] via-[#D4972C] to-[#B87319] text-[#0A0D14] font-black text-sm flex items-center justify-center flex-shrink-0 shadow-md">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden flex-1">
              <span className="font-bold text-white text-xs block truncate font-sans">{user?.name || 'Administrator'}</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                  {user?.role?.toUpperCase() || 'EXECUTIVE'}
                </span>
              </div>
            </div>
          </div>

          {/* Nav Groupings */}
          <nav className="px-3 pb-6 space-y-5 flex-1">
            {navGroups.map((group) => (
              <div key={group.group} className="space-y-1">
                <span className="px-3 text-[9.5px] font-mono font-extrabold uppercase tracking-widest text-slate-500 block">
                  {group.group}
                </span>
                <div className="space-y-0.5">
                  {group.items.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setSidebarOpen(false)}
                        className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-gradient-to-r from-[#D4972C]/25 via-[#D4972C]/10 to-transparent border-l-2 border-[#D4972C] text-[#E6C875] font-bold shadow-sm'
                            : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <Icon className={`w-4 h-4 transition-colors flex-shrink-0 ${
                            isActive ? 'text-[#E6C875]' : item.accent
                          }`} />
                          <span className="truncate">{item.name}</span>
                        </div>
                        {item.badge && (
                          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-mono font-bold bg-[#D4972C]/20 text-[#E6C875] border border-[#D4972C]/30">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3.5 border-t border-white/[0.08] space-y-1.5 bg-[#06080E]">
          {isFounder && (
            <Link
              to="/founder/dashboard"
              className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-[#D4972C]/15 text-[#E6C875] text-xs font-bold border border-[#D4972C]/30 hover:bg-[#D4972C] hover:text-[#0A0D14] transition-all shadow-sm"
            >
              <Crown className="w-3.5 h-3.5" /> Founder Executive Suite
            </Link>
          )}

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-slate-400 hover:text-white text-xs font-medium hover:bg-white/5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#E6C875]" /> Public Corporate Website
          </Link>

          <button
            onClick={async () => {
              await logout();
              navigate('/admin/login');
            }}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Terminate Session
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#07090E] relative overflow-hidden">
        {/* Subtle Ambient Dashboard Top Glow */}
        <div className="pointer-events-none absolute -top-40 left-1/3 w-96 h-96 rounded-full bg-[#D4972C]/5 blur-[140px]" />

        {/* Top Command Bar */}
        <header className="bg-[#0A0E1A]/90 border-b border-white/[0.08] px-6 py-3.5 sticky top-0 z-30 flex items-center justify-between backdrop-blur-xl shadow-sm">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-[#E6C875] uppercase tracking-wider font-mono">
              Admin
            </span>
            <span className="text-slate-600 font-mono">/</span>
            <span className="text-xs font-bold text-white font-sans">
              {currentNav?.name || 'Dashboard'}
            </span>
          </div>

          {/* Right Header items */}
          <div className="flex items-center gap-4">

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 relative transition-colors cursor-pointer border border-transparent hover:border-white/10"
                title="System Notifications"
              >
                <Bell className="w-4 h-4 text-[#E6C875]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 animate-pulse ring-2 ring-[#0A0E1A]" />
                )}
              </button>

              {/* Notifications Popup */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#0E1424] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-white/15 p-4 z-50 animate-in fade-in zoom-in-95 duration-150 backdrop-blur-2xl">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-3">
                    <span className="font-bold text-white text-xs font-sans">System Alerts</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => handleMarkAsRead('all')}
                        className="text-[10px] text-[#E6C875] hover:underline font-semibold cursor-pointer font-mono"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-4">No recent notifications.</p>
                    ) : (
                      notifications.slice(0, 5).map((n) => (
                        <div
                          key={n._id}
                          className={`p-2.5 rounded-xl text-xs transition-colors ${
                            n.isRead ? 'bg-white/[0.02]' : 'bg-[#151D33] border border-[#D4972C]/25'
                          }`}
                        >
                          <span className="font-semibold text-white block">{n.title}</span>
                          <span className="text-[11px] text-slate-300 block">{n.message}</span>
                          <span className="text-[9px] text-slate-500 mt-1 block font-mono">
                            {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="h-5 w-[1px] bg-white/10" />

            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <span className="w-7 h-7 rounded-lg bg-[#D4972C]/10 border border-[#D4972C]/30 text-[#E6C875] font-bold flex items-center justify-center text-xs">
                {user?.name?.charAt(0) || 'A'}
              </span>
              <span className="hidden sm:inline font-sans font-semibold text-white">
                {user?.name?.split(' ')[0]}
              </span>
            </div>
          </div>
        </header>

        {/* Child Routes Render */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
