import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { ProjectItem } from '../types';
import {
  ExternalLink,
  ArrowRight,
  Layers,
  Search,
  CheckCircle2,
  Calendar,
  Building,
  Star,
  Cpu,
  Globe,
  ShieldCheck,
  Check
} from 'lucide-react';
import { ProjectBookShowcase } from '../components/ui/ProjectBookShowcase';

export interface RealClientProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  clientIndustry: string;
  badge: string;
  badgeColor: string;
  description: string;
  fullOverview: string;
  technologies: string[];
  deliverables: string[];
  liveUrl?: string;
  imageUrl?: string;
  isFeatured: boolean;
}

export const REAL_CLIENT_PROJECTS: RealClientProject[] = [
  {
    id: 'proj-greenestep',
    slug: 'greenestep-intelligent-systems',
    title: 'GreeneStep Intelligent Systems',
    category: 'Web Applications',
    clientIndustry: 'ERP, AI & Enterprise Automation',
    badge: 'WEB APPLICATION',
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    description: 'At Greenestep, we recognize the critical need for accessible and actionable ERP, AI-driven automation, and intelligent inventory management systems.',
    fullOverview: 'WeEngineersTech engineered an enterprise-grade cloud web application for GreeneStep Intelligent Systems. Unifying real-time business telemetry, automated supply chain forecasting, and intelligent workflow automation, this platform scales effortlessly to serve global business networks.',
    technologies: ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Docker', 'Tailwind CSS', 'Redis'],
    deliverables: [
      'Enterprise ERP Real-Time Telemetry Dashboard',
      'Intelligent Inventory Forecasting Engine',
      'Multi-Tier Role Management & Secure Audit Trails',
      'High-Performance REST & GraphQL Endpoints'
    ],
    liveUrl: 'https://greenestep.com',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'proj-journey-analytics',
    slug: 'journey-analytics',
    title: 'Journey Analytics',
    category: 'Cloud & Data Platforms',
    clientIndustry: 'Customer 360 & Behavioral Telemetry',
    badge: 'JOURNEY ANALYTICS',
    badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
    description: 'Unlock the power of Journey Analytics to construct cloud-based Customer 360 Data Applications, effortlessly unifying multi-touchpoint customer intelligence.',
    fullOverview: 'A state-of-the-art behavioral telemetry and customer journey mapping platform. Unifies web, mobile, and in-store touchpoints into a cohesive Customer 360 data cloud, empowering product teams to identify conversion bottlenecks and deliver predictive customer experiences.',
    technologies: ['React', 'Next.js', 'Python', 'PostgreSQL', 'Kafka', 'AWS Cloud', 'Tailwind CSS'],
    deliverables: [
      'Real-Time Multi-Touch Conversion Funnel Engine',
      'Customer 360 Unified Profile Aggregator',
      'Automated Cohort Retention Modeling',
      'Sub-Second Visual Analytics Canvas'
    ],
    liveUrl: 'https://journeyanalytics.io',
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'proj-agr-gold',
    slug: 'agr-gold-application',
    title: 'AGR Gold Application',
    category: 'Gold & FinTech',
    clientIndustry: 'Precious Metals & Bullion Commerce',
    badge: 'GOLD WEB APPLICATION',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-300',
    description: 'Gold Application is a trusted and user-friendly platform designed to simplify gold-related services, live market bullion rates, and digital transactions.',
    fullOverview: 'AGR Gold Application is a secure precious metals management platform built for jewelers and bullion traders. Features live MCX bullion price feeds, automated gold savings scheme ledgers, instant metal conversion calculators, and GST-compliant invoicing.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'WebSockets'],
    deliverables: [
      'Live MCX Real-Time Bullion Rate Synchronization',
      'Digital Gold Savings Scheme Ledger & Auto-Debit',
      'Automated GST Invoicing & Weighment Scale Sync',
      'Bank-Grade Two-Factor Authentication & Audit Logging'
    ],
    liveUrl: 'https://agrgold.in',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'proj-manohar-jewellery',
    slug: 'manohar-jewellery',
    title: 'Manohar Jewellery',
    category: 'Luxury E-Commerce',
    clientIndustry: 'Luxury Jewellery & Gemstone Showroom',
    badge: 'GOLD APPLICATION',
    badgeColor: 'bg-yellow-50 text-yellow-800 border-yellow-300',
    description: 'The Manohar Jewellery website showcases a premium collection of gold, diamond, silver, and gemstone collections with real-time catalog and order booking.',
    fullOverview: 'A bespoke luxury digital storefront crafted for Manohar Jewellery. Designed with cinematic high-contrast dark obsidian aesthetics, 360-degree gemstone viewports, custom gold purity filters (18K, 22K, 24K), and friction-free bridal consultation bookings.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'MongoDB', 'Razorpay API', 'AWS S3'],
    deliverables: [
      'Luxury High-Fidelity Catalog with Gold Purity Sliders',
      'Interactive Ring & Bangle Size Measurement Guide',
      'VIP In-Store Bridal Consultation Scheduler',
      'Instant UPI, Card & Scheme Installment Checkout'
    ],
    liveUrl: 'https://manoharjewellery.com',
    imageUrl: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80',
    isFeatured: true,
  },
  {
    id: 'proj-change-coach',
    slug: 'change-coach',
    title: 'Change Coach',
    category: 'Web Applications',
    clientIndustry: 'Executive Life Coaching & Mentorship',
    badge: 'WEB APPLICATION',
    badgeColor: 'bg-orange-50 text-orange-700 border-orange-200',
    description: 'Life Coach Website featuring basic ordering, premium theme, mobile responsiveness, and high-impact SEO optimization for leadership coaching.',
    fullOverview: 'An empowering digital coaching and executive mentorship platform. Designed for high conversion with streamlined 1-on-1 session scheduling, automated video call room generation, digital workbook downloads, and recurring membership billing.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Stripe', 'Zoom API'],
    deliverables: [
      'Automated Booking & Google/Zoom Calendar Sync',
      'Private Client Portal with Resource Downloads',
      'SEO-Engineered Organic Discovery Structure',
      'Mobile-First Responsive Layout & Dark/Light Mode'
    ],
    liveUrl: 'https://changecoach.life',
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    isFeatured: false,
  },
  {
    id: 'proj-multiplierskraft',
    slug: 'multiplierskraft-portal',
    title: 'MultipliersKraft Partner Portal',
    category: 'Enterprise Platforms',
    clientIndustry: 'Business Growth & Strategic Transformation',
    badge: 'STRATEGY & GROWTH',
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
    description: 'Enterprise growth consultancy platform enabling streamlined business workflows, digital roadmaps, and strategic partner ecosystem management.',
    fullOverview: 'Collaborative strategy platform engineered for MultipliersKraft to coordinate enterprise clients, deliver digital transformation sprints, track strategic OKRs, and evaluate executive KPIs in real time.',
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS'],
    deliverables: [
      'Strategic KPI & OKR Interactive Tracking Canvas',
      'Multi-Client Advisory Workspace & Sprint Boards',
      'Automated Executive Performance PDF Generator',
      'Encrypted Proposal & Strategy Document Vault'
    ],
    liveUrl: 'https://multiplierskraft.com',
    isFeatured: false,
  },
];

export const getActiveProjectsList = (): RealClientProject[] => {
  try {
    const custom = localStorage.getItem('wet_custom_admin_projects');
    if (custom) {
      const parsed = JSON.parse(custom);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    // fallback
  }
  return REAL_CLIENT_PROJECTS;
};

export const ProjectsPage: React.FC = () => {
  const [dbProjects, setDbProjects] = useState<ProjectItem[]>([]);
  const [projectsList, setProjectsList] = useState<RealClientProject[]>(getActiveProjectsList());
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProjectsList(getActiveProjectsList());
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const res = await api.getProjects({
          category: category !== 'All' ? category : undefined,
          search: search.trim() || undefined,
        });
        if (res.success && Array.isArray(res.projects) && res.projects.length > 0) {
          setDbProjects(res.projects);
        }
      } catch (err) {
        console.warn('Using baseline featured portfolio records:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchProjects, 150);
    return () => clearTimeout(timer);
  }, [category, search]);

  const categories = [
    'All',
    'Web Applications',
    'Gold & FinTech',
    'Cloud & Data Platforms',
    'Luxury E-Commerce',
    'Enterprise Platforms',
  ];

  // Merge dynamic projects
  const allProjects: RealClientProject[] = [
    ...projectsList,
    ...dbProjects
      .filter((p) => !projectsList.some((rc) => rc.slug === p.slug || rc.title.toLowerCase() === p.title.toLowerCase()))
      .map((p) => ({
        id: p._id,
        slug: p.slug,
        title: p.title,
        category: p.category || 'Web Applications',
        clientIndustry: p.clientIndustry || 'Enterprise Technology',
        badge: 'ENGINEERED SYSTEM',
        badgeColor: 'bg-slate-100 text-slate-800 border-slate-200',
        description: p.shortDescription || p.description,
        fullOverview: p.fullDescription || p.description,
        technologies: p.technologies || ['React', 'Node.js', 'TypeScript'],
        deliverables: p.features || ['Full-Stack Implementation', 'Production Hosting', 'Security Hardening'],
        liveUrl: p.liveUrl,
        imageUrl: p.thumbnailUrl,
        isFeatured: Boolean(p.isFeatured),
      })),
  ];

  const filteredProjects = allProjects.filter((project) => {
    const matchesCat = category === 'All' || project.category === category;
    const matchesSearch =
      !search.trim() ||
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase()) ||
      project.clientIndustry.toLowerCase().includes(search.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-24 bg-[#07090E] text-slate-100 min-h-screen relative overflow-hidden">

      {/* ── Header ── */}
      <section className="relative z-10 bg-[#0B0F19] border-b border-white/10 py-16 md:py-24 overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25">
            <span className="w-2 h-2 rounded-full bg-[#D4972C] animate-pulse" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6C875]">
              REAL CLIENT WORKS &bull; LIVE PRODUCTION PORTFOLIO
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white tracking-tight leading-tight font-sans">
            Client Projects We <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Engineered</span>.
          </h1>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            Discover real-world enterprise platforms, gold bullion web apps, luxury commerce systems, and customer 360 data clouds engineered by our team.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search by project name, industry or tech stack..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-[#080B14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20 transition-all shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* ── Main Projects Section ── */}
      <section className="relative z-10 py-16 md:py-20 bg-[#07090E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${category === cat
                    ? 'bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] text-[#0A0D14] font-bold shadow-[0_2px_12px_rgba(212,151,44,0.2)] scale-105'
                    : 'bg-white/5 text-slate-300 hover:text-white border border-white/10 hover:border-[#D4972C]/30'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Interactive 3D Book & Stacked Cards Showcase */}
          <ProjectBookShowcase projects={filteredProjects} />

          {/* Need a Custom Project Card */}
          <div className="mt-16 rounded-3xl border border-[#D4972C]/25 bg-[#0E1322]/95 p-8 md:p-12 text-center shadow-2xl backdrop-blur-xl">
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] text-[11px] font-bold uppercase tracking-wider font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4972C]" /> Bespoke Technical Engineering
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
                Have a New Platform or Mobile App in Mind?
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                Submit your project parameters and get a comprehensive architectural evaluation, milestone breakdown, and transparent quote within 24 hours.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.2)] transition-all"
                >
                  Commission Your Project <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
                <Link
                  to="/services"
                  className="px-6 py-3 rounded-full border border-[#D4972C]/25 text-xs font-semibold text-slate-200 hover:text-[#E6C875] hover:border-[#D4972C] bg-white/5 transition-all shadow-sm backdrop-blur-md"
                >
                  Explore Capabilities
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
