import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogoBadge } from '../ui/LogoBadge';
import {
  Menu, X, ChevronDown, ArrowRight, Send, User,
  Globe, Smartphone, Code, Cpu, ShoppingBag, Cloud, Layers, Palette,
  Shield, Search,
} from 'lucide-react';

interface DropItem { title: string; slug?: string; icon: React.FC<{ className?: string }> }

export const Navbar: React.FC<{ onOpenTracker?: () => void }> = ({ onOpenTracker }) => {
  const [isOpen,   setIsOpen]   = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [svcOpen,  setSvcOpen]  = useState(false);

  const svcRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); setSvcOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (svcRef.current && !svcRef.current.contains(e.target as Node)) setSvcOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const services: DropItem[] = [
    { title: 'Web Development',   slug: 'website-development',             icon: Globe       },
    { title: 'Mobile App Dev',    slug: 'mobile-application-development',  icon: Smartphone  },
    { title: 'UI/UX Design',      slug: 'ui-ux-design',                    icon: Palette     },
    { title: 'Custom Software',   slug: 'custom-software-development',     icon: Code        },
    { title: 'E-Commerce',        slug: 'ecommerce-development',           icon: ShoppingBag },
    { title: 'Cloud Solutions',   slug: 'cloud-and-hosting-solutions',     icon: Cloud       },
    { title: 'AI & Automation',   slug: 'ai-powered-applications',         icon: Cpu         },
    { title: 'IT Consulting',     slug: 'api-development-and-integration', icon: Layers      },
  ];

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navLink = (to: string, label: string) => (
    <Link
      to={to}
      className={`px-3 py-1.5 text-xs font-sans tracking-wide transition-all duration-200 whitespace-nowrap ${
        isActive(to)
          ? 'text-[#E6C875] font-bold border-b-2 border-[#D4972C]'
          : 'text-slate-300 hover:text-[#E6C875] hover:bg-white/5 font-semibold rounded-full'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#07080C]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-[#07080C]/75 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px]">

          {/* ── Logo ── */}
          <LogoBadge variant="navbar" />

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1.5" aria-label="Primary navigation">
            {navLink('/', 'Home')}
            {navLink('/about', 'About Us')}

            {/* Services dropdown */}
            <div className="relative" ref={svcRef}>
              <button
                onClick={() => setSvcOpen(v => !v)}
                className={`flex items-center gap-1 px-3 py-1.5 text-xs font-sans tracking-wide transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive('/services') || svcOpen
                    ? 'text-[#E6C875] font-bold border-b-2 border-[#D4972C]'
                    : 'text-slate-300 hover:text-[#E6C875] hover:bg-white/5 font-semibold rounded-full'
                }`}
              >
                Services <ChevronDown className={`w-3.5 h-3.5 transition-transform ${svcOpen ? 'rotate-180' : ''}`} />
              </button>

              {svcOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[440px] max-w-[90vw] bg-[#0E1322] border border-[#D4972C]/25 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(212,151,44,0.1)] p-4 z-50 animate-in fade-in zoom-in-95 duration-200 backdrop-blur-xl">
                  <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E6C875] font-mono">Core Disciplines</span>
                    <Link to="/services" onClick={() => setSvcOpen(false)} className="text-xs text-slate-400 hover:text-[#E6C875] flex items-center gap-1 transition-colors">
                      View All <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {services.map(s => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        onClick={() => setSvcOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/5 border border-transparent hover:border-[#D4972C]/25 transition-all group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-[#D4972C]/10 text-[#E6C875] flex items-center justify-center group-hover:bg-[#D4972C] group-hover:text-black transition-all flex-shrink-0">
                          <s.icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-300 group-hover:text-[#E6C875] transition-colors leading-tight">{s.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {navLink('/projects',   'Projects')}
            {navLink('/team',       'Our Team')}
            {navLink('/contact',    'Contact Us')}
          </nav>

          {/* ── Desktop Right Actions (Get In Touch) ── */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-extrabold text-xs tracking-wider uppercase text-black bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.25)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300"
            >
              Get In Touch <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-[#E6C875] hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => setIsOpen(v => !v)}
            aria-label="Toggle navigation"
          >
            {isOpen ? <X className="w-5 h-5 text-[#E6C875]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      {isOpen && (
        <div className="lg:hidden bg-[#0B0F19] border-t border-white/10 px-4 pb-6 pt-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2">
            {[
              { to: '/',           label: 'Home'      },
              { to: '/about',      label: 'About Us'  },
              { to: '/services',   label: 'Services'  },
              { to: '/projects',   label: 'Projects'  },
              { to: '/team',       label: 'Our Team'  },
              { to: '/contact',    label: 'Contact'   },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`py-2.5 px-4 rounded-xl text-xs font-semibold text-center transition-all ${
                  isActive(to)
                    ? 'bg-[#D4972C] text-black font-extrabold shadow-md'
                    : 'bg-white/5 text-slate-300 hover:text-[#E6C875] hover:bg-white/10 border border-white/10'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="mt-4">
            <Link to="/contact" className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full font-extrabold text-xs tracking-wider uppercase text-black bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] shadow-[0_4px_16px_rgba(212,151,44,0.25)]">
              <Send className="w-4 h-4" /> Get in Touch
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
