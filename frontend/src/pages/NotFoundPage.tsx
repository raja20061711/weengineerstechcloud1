import React from 'react';
import { Link } from 'react-router-dom';
import { LogoBadge } from '../components/ui/LogoBadge';
import { ArrowLeft, Home, Layers, FolderGit2, HelpCircle } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#070709] flex flex-col justify-center items-center px-4 py-16 text-center text-white relative overflow-hidden">
      {/* Background ambient flare */}
      <div className="pointer-events-none absolute w-[450px] h-[450px] rounded-full bg-[#E5A93C]/10 blur-[130px]" />

      <div className="relative bg-[#0E1017] border border-white/10 rounded-3xl p-8 md:p-12 max-w-lg w-full shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <div className="mb-6 flex justify-center">
          <LogoBadge variant="hero" linkTo="/" />
        </div>

        <span className="text-6xl font-extrabold font-mono text-gradient-gold block mb-2">404</span>
        <h1 className="text-2xl font-bold text-white mb-2 font-heading">Page Not Found</h1>
        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-8">
          The requested URL path does not exist on WeEngineersTech. Please verify the web address or navigate back to one of our core sections below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
          {[
            { to: '/',         Icon: Home,       label: 'Home'        },
            { to: '/services', Icon: Layers,     label: 'Our Services'},
            { to: '/projects', Icon: FolderGit2, label: 'Projects'    },
            { to: '/contact',  Icon: HelpCircle, label: 'Contact Us'  },
          ].map(({ to, Icon, label }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center justify-center gap-2 p-3 rounded-xl bg-white/[0.03] hover:bg-[#E5A93C]/10 text-xs font-semibold text-gray-200 border border-white/10 hover:border-[#E5A93C]/50 transition-colors"
            >
              <Icon className="w-4 h-4 text-[#E5A93C]" />
              {label}
            </Link>
          ))}
        </div>

        <Link
          to="/"
          className="btn-gold-solid w-full text-xs py-3.5"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Homepage
        </Link>
      </div>
    </div>
  );
};
