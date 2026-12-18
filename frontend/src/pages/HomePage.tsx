import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { ReviewItem } from '../types';
import {
  Code, Globe, Smartphone, Cpu as CpuIcon, Cloud, Palette, Shield,
  ArrowRight, CheckCircle2, Cpu, Layers, HeartPulse, CreditCard,
  Truck, GraduationCap, ShoppingBag, Star, Clock, Zap, Award,
  Terminal, Play, Users, UserCheck, Handshake, ShieldCheck, Check,
  Briefcase, Activity, Calendar, ExternalLink
} from 'lucide-react';
import { EnquiryForm } from '../components/enquiries/EnquiryForm';
import { HeroLaptop3D } from '../components/ui/HeroLaptop3D';
import { TechStackMarquee } from '../components/ui/TechStackMarquee';
import { InteractiveProcessPipeline } from '../components/ui/InteractiveProcessPipeline';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { EnterpriseStatsBar } from '../components/ui/EnterpriseStatsBar';
import { ProjectBookShowcase } from '../components/ui/ProjectBookShowcase';
import { ServicesGliderShowcase } from '../components/ui/ServicesGliderShowcase';
import { CompanySettingsData } from '../types';
import { REAL_CLIENT_PROJECTS, getActiveProjectsList } from './ProjectsPage';
import { PublicClientItem, getActiveClientsList } from '../services/clientService';

/* ── Reference UI 8 Core Showcase Services ── */
const SHOWCASE_SERVICES = [
  {
    title: 'Website Development',
    slug: 'website-development',
    icon: Globe,
    image: '/services/web-development.jpg',
    desc: 'Lightning-fast, SEO-optimized responsive web interfaces and digital portals.',
  },
  {
    title: 'Full-Stack Web Apps',
    slug: 'full-stack-web-development',
    icon: Code,
    image: '/services/fullstack-web.jpg',
    desc: 'Scalable Node/React web platforms with resilient microservices and secure APIs.',
  },
  {
    title: 'Custom Software & ERP',
    slug: 'custom-software-development',
    icon: Layers,
    image: '/services/custom-software.jpg',
    desc: 'Purpose-built operational suites, inventory management, and automated accounting.',
  },
  {
    title: 'E-commerce Platforms',
    slug: 'ecommerce-development',
    icon: ShoppingBag,
    image: '/services/ecommerce.jpg',
    desc: 'High-conversion digital storefronts with seamless payment gateways and live inventory.',
  },
  {
    title: 'Mobile App Development',
    slug: 'mobile-application-development',
    icon: Smartphone,
    image: '/services/mobile-app.jpg',
    desc: 'Cross-platform iOS and Android mobile apps with native speed and fluid touch UX.',
  },
  {
    title: 'UI/UX Design Systems',
    slug: 'ui-ux-design',
    icon: Palette,
    image: '/services/uiux-design.jpg',
    desc: 'Interactive Figma wireframing, enterprise design tokens, and human-centered ergonomics.',
  },
  {
    title: 'AI & ML Solutions',
    slug: 'ai-powered-applications',
    icon: CpuIcon,
    image: '/services/ai-automation.jpg',
    desc: 'Intelligent automation, predictive telemetry, LLM agents, and custom neural workflows.',
  },
  {
    title: 'Cloud & DevOps Hosting',
    slug: 'cloud-and-hosting-solutions',
    icon: Cloud,
    image: '/services/cloud-devops.jpg',
    desc: 'Zero-downtime AWS/GCP architecture, Docker/K8s clusters, and automated CI/CD pipelines.',
  },
];

/* ── Proprietary Solutions & Products ── */
const PROPRIETARY_SOLUTIONS = [
  {
    title: 'Meeting Coach',
    badge: 'ENTERPRISE COLLABORATION',
    desc: 'An AI-driven corporate meeting workspace for agenda planning, speech-to-text minute summaries, and automated action items sync.',
    metrics: '40% shorter corporate meetings',
    icon: Calendar,
  },
  {
    title: 'Weight Automation Integration',
    badge: 'HARDWARE & IOT SUITE',
    desc: 'Real-time serial communication connecting digital precision weighing scales directly with jewelers billing software, preventing human error.',
    metrics: 'Zero weight discrepancy on gold trades',
    icon: Cpu,
  },
  {
    title: 'Customer 360 Telemetry',
    badge: 'DATA CLOUD PLATFORM',
    desc: 'Consolidates website, mobile application, and POS showroom events into a unified behavioral profile for predictive conversion optimization.',
    metrics: 'Sub-second event streaming',
    icon: Activity,
  },
];

export const HomePage: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [settings, setSettings] = useState<CompanySettingsData | null>(null);
  const [introModalOpen, setIntroModalOpen] = useState(false);
  const [clientsList, setClientsList] = useState<PublicClientItem[]>(() => getActiveClientsList());

  useEffect(() => {
    const handleClientsUpdate = () => {
      setClientsList(getActiveClientsList());
    };
    window.addEventListener('wet-clients-updated', handleClientsUpdate);
    window.addEventListener('storage', handleClientsUpdate);
    return () => {
      window.removeEventListener('wet-clients-updated', handleClientsUpdate);
      window.removeEventListener('storage', handleClientsUpdate);
    };
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const [revRes, setRes] = await Promise.all([
          api.getReviews().catch(() => ({ success: false, reviews: [] })),
          api.getSettings().catch(() => ({ success: false, settings: null })),
        ]);
        if (revRes.success && revRes.reviews) setReviews(revRes.reviews.slice(0, 4));
        if (setRes.success && setRes.settings) setSettings(setRes.settings);
      } catch (e) {
        console.warn('Reviews/Settings fetch error:', e);
      }
    })();
  }, []);

  const yearsExp = settings?.stats?.yearsExperience ?? 1;
  const expertsCount = settings?.stats?.expertsCount ?? 15;
  const projectsDelivered = settings?.stats?.projectsDelivered ?? 5;
  const clientSatisfaction = settings?.stats?.clientSatisfaction ?? 95;

  return (
    <div className="bg-[#07080C] text-slate-100 overflow-hidden min-h-screen relative selection:bg-[#D4972C]/40 selection:text-white">

      {/* ════════════════════════════════════════════
          §1  HERO SECTION — HIGH-END CYBER-LUXURY WITH 3D LAPTOP
      ════════════════════════════════════════════ */}
      <section className="relative pt-[100px] pb-12 lg:pt-[115px] lg:pb-16 min-h-[88vh] flex items-center overflow-hidden border-b border-white/[0.08]">

        {/* 3 Thin Vertical Grid Lines across screen (Desktop) */}
        <div className="absolute inset-0 pointer-events-none hidden lg:block z-0">
          <div className="absolute left-1/4 top-0 bottom-0 w-[1px] bg-white/[0.03]" />
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/[0.03]" />
          <div className="absolute left-3/4 top-0 bottom-0 w-[1px] bg-white/[0.03]" />
        </div>

        {/* Central Ambient Gold Glow (Soft & Non-glaring) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[650px] h-[300px] bg-gradient-to-r from-[#D4972C]/8 via-[#B87319]/5 to-transparent blur-[140px]" />
          <div className="absolute top-1/3 -left-20 w-[350px] h-[350px] bg-[#D4972C]/5 rounded-full blur-[140px]" />
          <div className="absolute bottom-10 right-0 w-[320px] h-[320px] bg-[#E6C875]/5 rounded-full blur-[120px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">

            {/* Left Column: Copy & Actions & Top Compact Stats */}
            <div className="lg:col-span-6 space-y-5 text-left">

              {/* Liquid Glass Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-[#D4972C]/25 shadow-[inset_0_1px_1px_rgba(212,151,44,0.15)] backdrop-blur-md">
                <span className="text-[10px] font-mono font-bold text-[#E6C875]">[ 2026 ]</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4972C] animate-ping" />
                <span className="text-[11px] font-semibold text-slate-200">
                  {settings?.heroBadge || 'Engineering Ideas • Digital Solutions'}
                </span>
              </div>

              {/* Eyebrow */}
              <div className="block">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E6C875] font-mono">
                  CAREER-READY &bull; ENTERPRISE ARCHITECTURE
                </span>
              </div>

              {/* Main Headline (Balanced Sizing) */}
              <h1 className="text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold tracking-tight text-white leading-[1.15] font-sans">
                {settings?.heroHeadline ? (
                  <span>{settings.heroHeadline}</span>
                ) : (
                  <>
                    Engineering Ideas into <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C] drop-shadow-[0_0_10px_rgba(212,151,44,0.18)]">Digital Solutions</span>.
                  </>
                )}
              </h1>

              {/* Description */}
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-[500px] font-sans">
                {settings?.heroSubtitle ||
                  'WeEngineersTech is a premier digital technology and product engineering company. We engineer scalable custom software, high-performance web & mobile apps, enterprise cloud systems, and intelligent AI workflows.'}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-extrabold text-xs tracking-wider uppercase text-black bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.25)] hover:scale-[1.01] active:scale-[0.98] transition-all duration-300 group cursor-pointer"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-xs tracking-wider text-slate-200 bg-white/[0.04] border border-[#D4972C]/25 hover:border-[#D4972C] hover:text-[#E6C875] shadow-sm hover:bg-white/[0.08] backdrop-blur-md transition-all duration-300 cursor-pointer"
                >
                  Explore Services
                </Link>
              </div>

              {/* ── Compact Top Stats Mini-Widget ── */}
              <div className="pt-2">
                <div className="p-3 sm:p-3.5 rounded-2xl bg-[#0B0F19]/90 border border-[#D4972C]/20 shadow-[0_10px_30px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(212,151,44,0.1)] backdrop-blur-xl">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-1 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                    {/* Stat 1 */}
                    <div className="flex items-center gap-2.5 px-2">
                      <div className="w-8 h-8 rounded-lg bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Users className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-black text-white font-sans leading-none">
                          <AnimatedCounter target={yearsExp} suffix="+" />
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 font-sans leading-tight">
                          Years Exp
                        </div>
                      </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="flex items-center gap-2.5 px-2 pt-2 sm:pt-0">
                      <div className="w-8 h-8 rounded-lg bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] flex items-center justify-center flex-shrink-0 shadow-sm">
                        <UserCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-black text-white font-sans leading-none">
                          <AnimatedCounter target={expertsCount} suffix="+" />
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 font-sans leading-tight">
                          Experts
                        </div>
                      </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="flex items-center gap-2.5 px-2 pt-2 sm:pt-0">
                      <div className="w-8 h-8 rounded-lg bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-black text-white font-sans leading-none">
                          <AnimatedCounter target={projectsDelivered} suffix="+" />
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 font-sans leading-tight">
                          Projects
                        </div>
                      </div>
                    </div>

                    {/* Stat 4 */}
                    <div className="flex items-center gap-2.5 px-2 pt-2 sm:pt-0">
                      <div className="w-8 h-8 rounded-lg bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] flex items-center justify-center flex-shrink-0 shadow-sm">
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-base sm:text-lg font-black text-white font-sans leading-none">
                          <AnimatedCounter target={clientSatisfaction} suffix="%" />
                        </div>
                        <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider mt-0.5 font-sans leading-tight">
                          Satisfaction
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust Subtext */}
              <div className="pt-1 flex items-center gap-2 text-xs text-slate-400 font-sans">
                <span className="w-2 h-2 rounded-full bg-[#D4972C] animate-pulse" />
                <span className="font-medium text-slate-300">Trusted by startups, fast-growing SMEs, and modern enterprises worldwide.</span>
              </div>
            </div>

            {/* Right Column: 3D Laptop on Podium */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <HeroLaptop3D />
            </div>

          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          §1.5  ENTERPRISE STATS BAR (IMAGE 3 EXACT MATCH)
      ════════════════════════════════════════════ */}
      <EnterpriseStatsBar
        yearsExp={yearsExp}
        expertsCount={expertsCount}
        projectsDelivered={projectsDelivered}
        clientSatisfaction={clientSatisfaction}
      />

      {/* ════════════════════════════════════════════
          §2  OUR SERVICES / WHAT WE OFFER
      ════════════════════════════════════════════ */}
      <section className="relative py-16 bg-[#0B0F19] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E6C875] font-mono block mb-2">
              OUR CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
              What We Offer
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2.5 leading-relaxed font-sans">
              End-to-end technology solutions to transform your ideas into market-ready, resilient products.
            </p>
          </div>

          {/* Services Glider Showcase */}
          <ServicesGliderShowcase services={SHOWCASE_SERVICES} />

          <div className="mt-10 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-white/5 border border-[#D4972C]/25 hover:border-[#D4972C] hover:text-[#E6C875] shadow-md transition-all"
            >
              Explore All Specialized Capabilities <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          §3  PROPRIETARY SOLUTIONS & SUITES
      ════════════════════════════════════════════ */}
      <section className="py-16 bg-[#07090E] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E6C875] font-mono block mb-2">
              PROPRIETARY SOFTWARE SUITES
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
              Innovating Niche Enterprise Tools
            </h2>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed font-sans">
              Production-tested systems engineered to solve real operational bottlenecks with accuracy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROPRIETARY_SOLUTIONS.map((prod, idx) => (
              <div
                key={idx}
                className="bg-[#0E1322]/90 rounded-3xl p-7 border border-white/10 shadow-xl hover:shadow-[0_10px_35px_rgba(0,0,0,0.8)] hover:border-[#D4972C]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/25">
                      {prod.badge}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-white/5 text-[#E6C875] flex items-center justify-center border border-white/10">
                      <prod.icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-lg font-black text-white mb-2 font-sans">
                    {prod.title}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed mb-5 font-sans">
                    {prod.desc}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#E6C875] flex items-center gap-1 font-mono">
                    <Check className="w-3.5 h-3.5 text-[#D4972C]" /> {prod.metrics}
                  </span>
                  <Link to="/contact" className="text-xs font-bold text-[#E6C875] hover:text-white flex items-center gap-1">
                    Book Demo <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          §4  OUR ARCHITECTURE & DELIVERY RIGOUR
      ════════════════════════════════════════════ */}
      <section className="py-16 bg-[#0B0F19] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-[#121008] via-[#0E1322] to-[#08090E] text-white shadow-2xl border border-[#D4972C]/25 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4972C]/10 text-[#E6C875] border border-[#D4972C]/25 text-[11px] font-bold uppercase tracking-wider font-mono">
                  <ShieldCheck className="w-4 h-4 text-[#D4972C]" /> ENGINEERING RIGOUR &bull; WEENGINEERSTECH STANDARD
                </span>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight font-sans">
                  Architected For Speed, Scalability &amp; Reliability.
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl font-sans">
                  Every product we build undergoes rigorous architectural design, automated CI/CD security audits, automated testing, and zero-downtime containerized deployments.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {['Microservices & Serverless', 'Real-time WebSocket & Event Streams', 'Automated QA & Security Scanning', 'Zero-Downtime Releases'].map(i => (
                    <span key={i} className="text-[10.5px] font-semibold px-3 py-1 rounded-lg bg-white/5 text-slate-200 border border-white/10">
                      &bull; {i}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.22)] transition-all text-center uppercase tracking-wider"
                >
                  Start Project Consultation <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold text-slate-200 bg-white/5 hover:bg-white/10 border border-[#D4972C]/25 hover:border-[#D4972C] hover:text-[#E6C875] transition-all text-center backdrop-blur-md"
                >
                  Explore Technical Specs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          HOW DO WE WORK • DISCIPLINED ENGINEERING LIFECYCLE
      ════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-[#07080C] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#E6C875] font-mono block mb-2">
              HOW DO WE WORK &bull; PROVEN METHODOLOGY
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-white tracking-tight font-sans">
              Disciplined <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Engineering</span> Lifecycle.
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-3 leading-relaxed font-sans">
              From requirement extraction to zero-downtime release, our 6-stage delivery pipeline guarantees predictable velocity and enterprise security.
            </p>
          </div>

          <InteractiveProcessPipeline />
        </div>
      </section>

      {/* ════════════════════════════════════════════
          §5  OUR PARTNERS & CLIENTS
      ════════════════════════════════════════════ */}
      <section className="py-16 md:py-20 bg-[#07090E] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="mb-10 text-left">
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#E6C875] font-mono block mb-2">
              OUR PARTNERS &amp; CLIENTS
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-[1.85rem] font-extrabold text-white tracking-tight font-sans">
              Our Clients
            </h2>
          </div>

          {/* Partner / Client Logos Grid (Dynamically Synced with Admin Controls) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 mb-16">
            {clientsList.map((client, idx) => {
              const lower = client.name.toLowerCase();
              let icon = (
                <div className="w-8 h-8 rounded-xl bg-[#D4972C]/10 border border-[#D4972C]/25 flex items-center justify-center font-bold text-[#E6C875] text-xs font-mono">
                  {client.name.substring(0, 2).toUpperCase()}
                </div>
              );

              if (client.logoUrl) {
                icon = (
                  <img
                    src={client.logoUrl}
                    alt={client.name}
                    className="h-9 max-w-[80px] object-contain rounded-md"
                  />
                );
              } else if (lower.includes('multiplier')) {
                icon = (
                  <svg className="w-8 h-8 text-[#D4972C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2L15 8L21 9L17 14L18 20L12 17L6 20L7 14L3 9L9 8L12 2Z" fill="#D4972C" fillOpacity="0.2" />
                    <circle cx="12" cy="12" r="3" fill="#D4972C" />
                  </svg>
                );
              } else if (lower.includes('greene')) {
                icon = (
                  <div className="grid grid-cols-2 gap-1 w-7 h-7">
                    <div className="bg-[#22C55E] rounded-sm" />
                    <div className="bg-[#16A34A] rounded-sm" />
                    <div className="bg-[#15803D] rounded-sm" />
                    <div className="bg-[#4ADE80] rounded-sm" />
                  </div>
                );
              } else if (lower.includes('journey')) {
                icon = (
                  <svg className="w-8 h-8 text-[#06B6D4]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 17l6-6 4 4 8-8" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="21" cy="7" r="2.5" fill="#06B6D4" stroke="#06B6D4" />
                    <circle cx="3" cy="17" r="2" fill="#F97316" />
                  </svg>
                );
              } else if (lower.includes('agr')) {
                icon = (
                  <svg className="w-8 h-8 text-[#D4972C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 2 7 12 12 22 7 12 2" fill="#E6C875" fillOpacity="0.25" stroke="#D4972C" />
                    <polyline points="2 17 12 22 22 17" stroke="#D4972C" />
                    <polyline points="2 12 12 17 22 12" stroke="#D4972C" />
                  </svg>
                );
              } else if (lower.includes('manohar') || lower.includes('jewel')) {
                icon = (
                  <svg className="w-8 h-8 text-[#D4972C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="#D4972C" fillOpacity="0.15" stroke="#D4972C" />
                    <circle cx="12" cy="11" r="3" stroke="#E6C875" strokeWidth="1.5" />
                  </svg>
                );
              }

              return (
                <div
                  key={client.id || idx}
                  className="group p-4 rounded-2xl bg-[#0E1322] border border-white/10 shadow-lg hover:border-[#D4972C]/40 transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center text-center hover:shadow-[0_0_15px_rgba(212,151,44,0.12)]"
                >
                  <div className="mb-2.5 flex items-center justify-center h-10 group-hover:scale-110 transition-transform">
                    {icon}
                  </div>
                  <h4 className="text-xs font-bold text-white group-hover:text-[#E6C875] transition-colors font-sans">
                    {client.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-mono line-clamp-1">
                    {client.category}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ════════════════════════════════════════════
              FEATURED CLIENT DELIVERABLES SHOWCASE
          ════════════════════════════════════════════ */}
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#E6C875] font-mono block mb-1">
              REAL CLIENT WORKS &bull; LIVE PLATFORMS
            </span>

            <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-tight font-sans">
              Production Systems We <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Delivered</span>.
            </h2>

            <p className="text-slate-400 text-xs sm:text-sm mt-2 font-sans leading-relaxed">
              Real software platforms, enterprise portals, and cloud data architectures engineered for our partners.
            </p>
          </div>

          {/* Autonomous 3D Book & Stacked Card Deck Showcase (Pure Continuous Auto-Flip) */}
          <ProjectBookShowcase projects={getActiveProjectsList()} />

          <div className="mt-10 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-bold text-white bg-white/5 border border-[#D4972C]/25 hover:border-[#D4972C] hover:text-[#E6C875] shadow-lg transition-all"
            >
              Explore Complete Real-World Portfolio <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

        </div>
      </section>

      {/* ════════════════════════════════════════════
          §6  CONTINUOUS RUNNING TECH STACK MARQUEE
      ════════════════════════════════════════════ */}
      <section className="py-16 bg-[#0B0F19] border-t border-white/[0.08] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#E6C875] font-mono block mb-2">
            PRODUCTION TECH STACK
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight font-sans">
            Modern &amp; Scalable Technologies
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 leading-relaxed max-w-2xl mx-auto font-sans">
            Continuous enterprise streaming across battle-tested frameworks, distributed cloud architecture, and proprietary AI neural tooling.
          </p>
        </div>

        <TechStackMarquee />
      </section>

      {/* ════════════════════════════════════════════
          §7  PROJECT BRIEF & ENQUIRY FORM
      ════════════════════════════════════════════ */}
      <section className="py-16 md:py-24 bg-[#07090E] border-t border-white/[0.08]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#E6C875] font-mono block mb-2">
              START A CONVERSATION
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-sans">
              Send Us Your Project Brief
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 max-w-lg mx-auto leading-relaxed">
              Fill in the form below and receive a tracking code and technical evaluation from our engineering team within 24 hours.
            </p>
          </div>

          <div className="relative">
            <EnquiryForm />
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
