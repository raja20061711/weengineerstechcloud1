import React from 'react';
import { Link } from 'react-router-dom';
import { LogoBadge } from '../ui/LogoBadge';
import { Mail, Phone, MapPin, Shield, Search, Lock } from 'lucide-react';
import { Linkedin, Twitter, Github, Instagram } from '../ui/SocialIcons';

export const Footer: React.FC<{ onOpenTracker?: () => void }> = ({ onOpenTracker }) => {
  return (
    <footer className="bg-[#05070B] text-slate-400 border-t border-[#D4972C]/15 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-12 border-b border-white/10">

          {/* Column 1: Company Info */}
          <div className="lg:col-span-4 space-y-4">
            <LogoBadge variant="footer" />
            <p className="text-[11px] font-bold text-[#E6C875] tracking-[0.14em] uppercase">
              Engineering Ideas. Building Digital Solutions.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              WeEngineersTech is a premier digital transformation and software engineering collective delivering scalable web applications, mobile platforms, enterprise cloud architectures, and AI solutions.
            </p>
            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34D399]"></span>
              <span>Tamil Nadu, India &bull; Global Delivery</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              {[
                { to: '/',           label: 'Home'                },
                { to: '/about',      label: 'About Us'            },
                { to: '/services',   label: 'Services Directory'  },
                { to: '/projects',   label: 'Featured Projects'   },
                { to: '/team',       label: 'Leadership Team'     },
                { to: '/contact',    label: 'Contact Us'          },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-slate-400 hover:text-cyan-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Core Services</h4>
            <ul className="space-y-2 text-xs">
              {[
                { to: '/services/website-development',            label: 'Web Development'  },
                { to: '/services/mobile-application-development', label: 'Mobile App Dev'   },
                { to: '/services/ui-ux-design',                   label: 'UI/UX Design'     },
                { to: '/services/custom-software-development',    label: 'Custom Software'  },
                { to: '/services/ecommerce-development',          label: 'E-Commerce'       },
                { to: '/services/cloud-and-hosting-solutions',    label: 'Cloud Solutions'  },
                { to: '/services/ai-powered-applications',        label: 'AI & Automation'  },
                { to: '/services/api-development-and-integration',label: 'IT Consulting'    },
              ].map(l => (
                <li key={l.to}>
                  <Link to={l.to} className="text-slate-400 hover:text-cyan-400 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Trust & Verification */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Trust &amp; Governance</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link to="/about" className="hover:text-[#E6C875] transition-colors">Enterprise History</Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-[#E6C875] transition-colors">Engineering Leadership</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#E6C875] transition-colors">Client FAQ</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#E6C875] transition-colors">Data Privacy &amp; NDA</Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#E6C875] transition-colors">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Connect With Us</h4>
            <div className="flex items-center gap-2.5">
              {[
                { href: 'https://linkedin.com/company/weengineers-tech', Icon: Linkedin, label: 'LinkedIn'  },
                { href: 'https://twitter.com/weengineers',               Icon: Twitter,  label: 'Twitter'   },
                { href: 'https://github.com/weengineers',                Icon: Github,   label: 'GitHub'    },
                { href: 'https://instagram.com/weengineers',             Icon: Instagram,label: 'Instagram' },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-indigo-600 flex items-center justify-center transition-all text-slate-400 hover:text-white border border-white/10 hover:border-indigo-500"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed pt-2">
              Architecting dependable modern digital systems for ambitious organizations worldwide.
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} WeEngineersTech. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms"   className="hover:text-white transition-colors">Terms and Conditions</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
