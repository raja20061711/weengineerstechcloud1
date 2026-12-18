import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ServiceItem } from '../types';
import {
  Layers,
  ArrowLeft,
  Cpu,
  HelpCircle,
  ShieldCheck,
  Zap,
  ArrowRight,
  Globe,
  Smartphone,
  Target,
  PenTool,
  Code2,
  Rocket,
  Terminal,
  RefreshCw,
  ListChecks,
  Send,
} from 'lucide-react';
import { EnquiryForm } from '../components/enquiries/EnquiryForm';

const SERVICE_IMAGE_BY_SLUG: Record<string, string> = {
  'website-development': '/services/web-development.jpg',
  'full-stack-web-development': '/services/fullstack-web.jpg',
  'custom-software-development': '/services/custom-software.jpg',
  'ecommerce-development': '/services/ecommerce.jpg',
  'mobile-application-development': '/services/mobile-app.jpg',
  'ui-ux-design': '/services/uiux-design.jpg',
  'ui-ux-design-prototyping': '/services/uiux-design.jpg',
  'api-development-and-integration': '/services/fullstack-web.jpg',
  'database-development': '/services/custom-software.jpg',
  'ai-powered-applications': '/services/ai-automation.jpg',
  'website-maintenance-and-support': '/services/cloud-devops.jpg',
  'software-testing-and-deployment': '/services/cloud-devops.jpg',
  'cloud-and-hosting-solutions': '/services/cloud-devops.jpg',
};

const getServiceVisual = (slug?: string): string => {
  if (!slug) return '/services/web-development.jpg';
  return SERVICE_IMAGE_BY_SLUG[slug] || '/services/custom-software.jpg';
};

const BENEFIT_ICONS = [Smartphone, Zap, ShieldCheck, Layers];
const LIFECYCLE_ICONS = [Target, PenTool, Code2, Rocket];

export const ServiceDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<ServiceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchService = async () => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      try {
        const res = await api.getServiceBySlug(slug);
        if (res.success && res.service) {
          setService(res.service);
        }
      } catch (err: any) {
        setError(err.message || 'Service not found.');
      } finally {
        setLoading(false);
      }
    };
    fetchService();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-36 pb-20 text-center bg-[#07080C] text-white min-h-screen flex flex-col items-center justify-center">
        <div className="w-9 h-9 border-2 border-[#E5A93C] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-slate-400 font-mono">Retrieving engineering specifications...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="pt-36 pb-20 max-w-md mx-auto text-center px-4 bg-[#07080C] text-white min-h-screen flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mb-4">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2 font-sans">Service Not Found</h2>
        <p className="text-xs text-slate-400 mb-6">{error || 'The requested engineering service could not be located.'}</p>
        <Link to="/services" className="btn-gold-solid text-xs">
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Services Directory
        </Link>
      </div>
    );
  }

  const titleWords = service.title.trim().split(/\s+/);
  const lastWord = titleWords.length > 1 ? titleWords.pop() : '';
  const leadTitle = titleWords.join(' ');

  const techs = service.technologies || [];
  // Repeat enough times so the marquee seamlessly loops on wide screens
  const marqueeTechs = techs.length > 0 ? [...techs, ...techs, ...techs, ...techs] : [];

  return (
    <div className="pt-[84px] pb-16 bg-[#07080C] text-white min-h-screen relative overflow-hidden">
      {/* Subtle Ambient Gold Waves */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
        <div className="absolute -top-20 left-1/4 w-[520px] h-[280px] rounded-full bg-[#D4972C]/10 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-[480px] h-[260px] rounded-full bg-[#B87319]/10 blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* ════════════════════════════════════════════
              LEFT 7 COLUMNS: MINIMAL ARCHITECTURE & LIFECYCLE
          ════════════════════════════════════════════ */}
          <div className="lg:col-span-7 space-y-10 min-w-0">

            {/* 1. Minimal Hero Header with Floating Visual */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-[#D4972C]/30 text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6C875]">
                  <Globe className="w-3 h-3 text-[#D4972C]" />
                  <Link to="/services" className="hover:text-white transition-colors">SERVICES</Link>
                  <span className="text-slate-500">/</span>
                  <span className="truncate max-w-[180px]">{service.title.toUpperCase()}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-white tracking-tight leading-[1.15] font-sans">
                  {leadTitle}{' '}
                  {lastWord && <span className="text-[#E6C875]">{lastWord}</span>}
                </h1>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  {service.fullDescription || service.shortDescription}
                </p>
              </div>

              <div className="md:col-span-5">
                <div className="relative rounded-2xl overflow-hidden border border-[#D4972C]/25 bg-[#090B10] shadow-[0_18px_45px_rgba(0,0,0,0.85),0_0_25px_rgba(212,151,44,0.12)] aspect-[16/10]">
                  <img
                    src={getServiceVisual(service.slug)}
                    alt={service.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07080C]/65 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* 2. Key Architectural Benefits (2x2 Sleek Horizontal Icon Cards) */}
            {service.benefits && service.benefits.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-extrabold text-white font-sans flex items-center gap-2.5">
                  <ListChecks className="w-4 h-4 text-[#E6C875]" />
                  <span>Key Architectural Benefits</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {service.benefits.map((benefit, i) => {
                    const IconComp = BENEFIT_ICONS[i % BENEFIT_ICONS.length];
                    return (
                      <div
                        key={i}
                        className="group rounded-2xl p-4 bg-gradient-to-br from-[#0F1320]/95 to-[#090C14]/95 border border-[#D4972C]/25 hover:border-[#D4972C]/65 shadow-[0_8px_24px_rgba(0,0,0,0.55)] hover:shadow-[0_12px_28px_rgba(212,151,44,0.14)] transition-all duration-300 flex items-center gap-3.5"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/35 text-[#E6C875] flex items-center justify-center flex-shrink-0 group-hover:bg-[#D4972C] group-hover:text-black transition-all duration-300 shadow-[0_0_14px_rgba(212,151,44,0.18)]">
                          <IconComp className="w-4 h-4 stroke-[2]" />
                        </div>
                        <span className="text-xs text-slate-200 font-medium leading-snug font-sans">
                          {benefit}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. Continuous Running Technology Stack Marquee */}
            {marqueeTechs.length > 0 && (
              <div className="space-y-3.5">
                <h2 className="text-base sm:text-lg font-extrabold text-white font-sans flex items-center gap-2.5">
                  <Layers className="w-4 h-4 text-[#E6C875]" />
                  <span>Relevant Technology Stack</span>
                </h2>

                <div className="relative w-full overflow-hidden py-2 marquee-pause">
                  <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#07080C] to-transparent z-10" />
                  <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#07080C] to-transparent z-10" />

                  <div className="flex overflow-hidden">
                    <div className="animate-marquee-left-fast flex items-center gap-3">
                      {marqueeTechs.map((tech, idx) => (
                        <div
                          key={`${tech}-${idx}`}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D111D] border border-[#D4972C]/25 hover:border-[#D4972C]/70 text-xs font-mono font-bold text-slate-100 whitespace-nowrap flex-shrink-0 shadow-md transition-colors"
                        >
                          {idx % 2 === 0 ? (
                            <Code2 className="w-3.5 h-3.5 text-[#E6C875]" />
                          ) : (
                            <Terminal className="w-3.5 h-3.5 text-[#D4972C]" />
                          )}
                          <span>{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Development Lifecycle (Horizontal 3D Rounded Step Cards with Connectors) */}
            {service.process && service.process.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-extrabold text-white font-sans flex items-center gap-2.5">
                  <RefreshCw className="w-4 h-4 text-[#E6C875]" />
                  <span>Development Lifecycle</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                  {service.process.map((step, idx) => {
                    const StepIcon = LIFECYCLE_ICONS[idx % LIFECYCLE_ICONS.length];
                    return (
                      <div key={step.step} className="relative flex items-stretch">
                        <div className="w-full rounded-2xl p-4 bg-gradient-to-b from-[#131826]/95 via-[#0D111C]/95 to-[#080B12]/95 border border-[#D4972C]/30 hover:border-[#D4972C]/80 shadow-[0_14px_30px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.06)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group">
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-[11px] font-mono font-extrabold text-[#E6C875]">
                                {String(step.step).padStart(2, '0')}
                              </span>
                              <div className="w-9 h-9 rounded-xl bg-[#19140B] border border-[#D4972C]/45 text-[#E6C875] flex items-center justify-center shadow-[0_0_16px_rgba(212,151,44,0.2)] group-hover:bg-[#D4972C] group-hover:text-black transition-all duration-300">
                                <StepIcon className="w-4 h-4" />
                              </div>
                            </div>

                            <h3 className="text-xs sm:text-sm font-extrabold text-white font-sans leading-snug mb-1.5 group-hover:text-[#E6C875] transition-colors">
                              {step.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                              {step.description}
                            </p>
                          </div>
                        </div>

                        {idx < service.process.length - 1 && (
                          <div className="hidden xl:flex items-center justify-center -mr-2.5 ml-0.5 z-10 text-[#D4972C]/70 pointer-events-none">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Minimal Bottom Back Link */}
            <div className="pt-2">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-[#E6C875] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to All Services
              </Link>
            </div>
          </div>

          {/* ════════════════════════════════════════════
              RIGHT 5 COLUMNS: PROJECT ENQUIRY PANEL
          ════════════════════════════════════════════ */}
          <div className="lg:col-span-5 min-w-0">
            <div className="sticky top-24 space-y-3">
              <div className="flex items-center gap-2 px-1">
                <Send className="w-4 h-4 text-[#E6C875]" />
                <div>
                  <h2 className="text-base font-extrabold text-white font-sans leading-tight">
                    Project Enquiry
                  </h2>
                  <p className="text-[11px] text-slate-400 font-sans">
                    Tell us about your project and let&apos;s build something great together.
                  </p>
                </div>
              </div>

              <EnquiryForm initialService={service.title} />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ServiceDetailPage;
