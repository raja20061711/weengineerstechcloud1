import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LogoBadge } from '../ui/LogoBadge';
import {
  Crown,
  TrendingUp,
  UserCheck,
  Building,
  FileSpreadsheet,
  ShieldAlert,
  Sliders,
  LogOut,
  ExternalLink,
  Menu,
  X,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';

export const FounderLayout: React.FC = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Executive Overview', path: '/founder/dashboard', icon: TrendingUp },
    { name: 'Admin Governance', path: '/founder/governance', icon: UserCheck },
    { name: 'Company Profile & Branding', path: '/founder/branding', icon: Building },
    { name: 'Business Pipeline', path: '/founder/pipeline', icon: Layers },
    { name: 'Executive Reports & CSV', path: '/founder/reports', icon: FileSpreadsheet },
    { name: 'Security & Audit Center', path: '/founder/security', icon: ShieldAlert },
    { name: 'System Settings & Health', path: '/founder/settings', icon: Sliders },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-white flex flex-col md:flex-row antialiased selection:bg-[#E5A93C] selection:text-black">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#0A0D15] border-b border-[#E5A93C]/20 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        <LogoBadge variant="compact" />
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-xl"
        >
          {sidebarOpen ? <X className="w-5 h-5 text-[#F7C66B]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Founder Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-68 bg-[#0A0D15]/98 border-r border-[#E5A93C]/30 z-50 flex flex-col justify-between transition-transform duration-200 backdrop-blur-2xl ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {/* Top Crest */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
            <LogoBadge variant="portal" />
            <span className="px-2.5 py-1 rounded-full bg-[#E5A93C]/15 border border-[#E5A93C]/40 text-[#F7C66B] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Crown className="w-3 h-3 text-[#E5A93C]" /> Founder
            </span>
          </div>

          {/* Founder Identity Card */}
          <div className="p-4 mx-3 my-3 rounded-2xl bg-gradient-to-br from-[#141826] to-[#0A0D15] border border-[#E5A93C]/30 flex items-center gap-3 shadow-md">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD680] to-[#C98B23] text-black font-black flex items-center justify-center shadow-sm flex-shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-white text-xs block truncate font-sans">{user?.name}</span>
              <span className="text-[10px] font-bold text-[#F7C66B] block font-mono">Chief Executive / Founder</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="px-3 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FFD680] via-[#E5A93C] to-[#C98B23] text-black font-extrabold shadow-[0_0_15px_rgba(229,169,60,0.35)]'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#E5A93C]'}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Area */}
        <div className="p-4 border-t border-white/10 space-y-2 bg-[#080A10]">
          <Link
            to="/admin/dashboard"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl bg-white/[0.04] text-gray-300 hover:text-white hover:bg-white/10 text-xs font-semibold transition-colors border border-white/10"
          >
            <Shield className="w-3.5 h-3.5 text-[#E5A93C]" /> Operational Admin Console
          </Link>

          <Link
            to="/"
            target="_blank"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-gray-400 hover:text-white text-xs transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-[#E5A93C]" /> View Public Corporate Site
          </Link>

          <button
            onClick={async () => {
              await logout();
              navigate('/founder-access');
            }}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-red-400 hover:bg-red-500/10 text-xs font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Founder Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#070709]">
        <header className="bg-[#0A0D15]/90 border-b border-white/10 px-6 py-3.5 sticky top-0 z-30 flex items-center justify-between backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold text-[#F7C66B] uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Crown className="w-3.5 h-3.5 text-[#E5A93C]" /> Founder Vault
            </span>
            <span className="text-gray-600">/</span>
            <span className="text-xs font-bold text-white">
              {navItems.find((n) => n.path === location.pathname)?.name || 'Executive Overview'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F7C66B] text-[10px] font-bold uppercase tracking-wider font-mono">
              Confidential Executive View
            </span>
            <span className="text-gray-400 font-mono hidden sm:inline">{user?.email}</span>
          </div>
        </header>

        <main className="p-6 md:p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default FounderLayout;
