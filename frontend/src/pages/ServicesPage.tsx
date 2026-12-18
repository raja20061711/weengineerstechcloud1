import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  ArrowRight,
  Search,
  CheckCircle2,
  Globe,
  Smartphone,
  Palette,
  Cloud,
  Cpu,
  ShieldCheck,
  Zap,
  Code2,
  Box,
  Eye,
  X,
  ExternalLink,
  ChevronRight,
  Database,
  Lock,
} from 'lucide-react';

interface ServiceDomain {
  id: string;
  category: string;
  tag: string;
  title: string;
  shortDesc: string;
  image: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  deliverables: string[];
  tools: { name: string; color: string }[];
  sla: string;
  icon: React.ReactNode;
  extendedArchitecture: {
    overview: string;
    pipeline: string[];
    security: string;
  };
}

const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    id: 'ui-ux-3d',
    category: 'UI/UX & 3D Interactive',
    tag: '3D SPATIAL & EXPERIENCE',
    title: 'UI/UX Design & 3D Interactive Web',
    shortDesc: 'Immersive, GPU-accelerated spatial web experiences and pixel-perfect design systems that transform visitor engagement.',
    image: '/services/uiux-design.jpg',
    accentColor: '#06B6D4',
    accentBg: 'rgba(6, 182, 212, 0.1)',
    accentBorder: 'rgba(6, 182, 212, 0.3)',
    deliverables: [
      '3D Spline & Three.js Canvas Integrations',
      'Pixel-Perfect Figma Token Design Systems',
      'Micro-Interactions & 60fps Motion Choreography',
    ],
    tools: [
      { name: 'Figma', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
      { name: 'Spline 3D', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Three.js', color: 'bg-white/10 text-white border-white/20' },
      { name: 'Framer', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      { name: 'Blender', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      { name: 'WebGL', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      { name: 'Tailwind CSS', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
    ],
    sla: '60 FPS Smooth Render • <100ms Latency',
    icon: <Palette className="w-6 h-6 text-cyan-400" />,
    extendedArchitecture: {
      overview: 'End-to-end design engineering where design tokens in Figma bridge directly into production React and Three.js viewports with zero visual loss.',
      pipeline: [
        'Figma Design System & Token Generation',
        'Spline / Blender 3D Mesh & Material Baking',
        'Three.js Shader Optimization & Responsive Camera Physics',
        'GSAP & Framer Motion Scroll Trigger Choreography',
      ],
      security: 'Asset CDN caching with WebP/GLTF compressed binaries.',
    },
  },
  {
    id: 'full-stack-cloud',
    category: 'Full-Stack & Cloud Platforms',
    tag: 'CLOUD PLATFORMS & APIS',
    title: 'Enterprise Full-Stack & Cloud Architecture',
    shortDesc: 'High-throughput web applications and distributed architectures engineered to scale seamlessly to millions of concurrent requests.',
    image: '/services/fullstack-web.jpg',
    accentColor: '#10B981',
    accentBg: 'rgba(16, 185, 129, 0.1)',
    accentBorder: 'rgba(16, 185, 129, 0.3)',
    deliverables: [
      'High-Concurrency Microservices & REST/GraphQL',
      'Sub-Second Database Queries & In-Memory Redis Caching',
      'Real-Time WebSockets & Distributed Event Pipelines',
    ],
    tools: [
      { name: 'React 19', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Next.js 15', color: 'bg-white/10 text-white border-white/20' },
      { name: 'Node.js', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      { name: 'TypeScript', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
      { name: 'PostgreSQL', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      { name: 'Redis', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
    ],
    sla: '99.99% Guaranteed Uptime • <80ms API Response',
    icon: <Code2 className="w-6 h-6 text-emerald-400" />,
    extendedArchitecture: {
      overview: 'Modular microservice topology with automated connection pooling, load balancing, and high-availability database replication across geo-regions.',
      pipeline: [
        'Next.js SSR / Static Edge Compute Layer',
        'Express / Fastify High-Throughput API Gateway',
        'PostgreSQL with Prisma / Drizzle Relational Store',
        'Redis Cluster for Sub-Millisecond Pub/Sub & Caching',
      ],
      security: 'OWASP Top 10 hardened with JWT/mTLS authentication.',
    },
  },
  {
    id: 'ai-agents',
    category: 'AI & Neural Automation',
    tag: 'COGNITIVE AI & AGENTS',
    title: 'AI Agents, Neural Workflows & Private LLMs',
    shortDesc: 'Autonomous multi-agent systems and enterprise private RAG pipelines that automate complex operations and business decisions.',
    image: '/services/ai-automation.jpg',
    accentColor: '#A855F7',
    accentBg: 'rgba(168, 85, 247, 0.1)',
    accentBorder: 'rgba(168, 85, 247, 0.3)',
    deliverables: [
      'Autonomous Multi-Agent Reasoning Workflows',
      'Private Vector Embeddings & Hybrid Semantic Search',
      'Custom LLM Fine-Tuning & Prompt Safety Gateways',
    ],
    tools: [
      { name: 'OpenAI', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' },
      { name: 'Gemini 2.0', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
      { name: 'LangChain', color: 'bg-teal-500/20 text-teal-300 border-teal-500/30' },
      { name: 'PyTorch', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      { name: 'ChromaDB', color: 'bg-pink-500/20 text-pink-300 border-pink-500/30' },
      { name: 'Pinecone', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
    ],
    sla: 'Sub-Second Neural Inference • 100% Private Data Isolation',
    icon: <Cpu className="w-6 h-6 text-purple-400" />,
    extendedArchitecture: {
      overview: 'Hybrid neuro-symbolic reasoning engine connected to your proprietary enterprise databases without transmitting raw PII outside your cloud perimeter.',
      pipeline: [
        'Document Parsing & Chunking with Semantic Windowing',
        'Vector Embedding Generation & Hybrid Indexing',
        'Autonomous Multi-Agent Task Orchestration',
        'Deterministic Tool Calling & Auditable Result Verification',
      ],
      security: 'End-to-end encrypted embeddings with zero-retention data policies.',
    },
  },
  {
    id: 'mobile-native',
    category: 'Mobile Applications',
    tag: 'IOS & ANDROID ECOSYSTEM',
    title: 'Native & Cross-Platform Mobile Apps',
    shortDesc: 'Silky smooth mobile experiences with 120Hz native gestures, offline synchronization, and hardware device integrations.',
    image: '/services/mobile-app.jpg',
    accentColor: '#0EA5E9',
    accentBg: 'rgba(14, 165, 233, 0.1)',
    accentBorder: 'rgba(14, 165, 233, 0.3)',
    deliverables: [
      'Fluid 120Hz Native Gestures & Transitions',
      'Offline-First Local SQLite & Instant Cloud Sync',
      'Biometric Authentication & Secure Native Payments',
    ],
    tools: [
      { name: 'React Native', color: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30' },
      { name: 'Flutter', color: 'bg-sky-500/20 text-sky-300 border-sky-500/30' },
      { name: 'Swift', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      { name: 'Kotlin', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
      { name: 'Expo', color: 'bg-white/10 text-white border-white/20' },
    ],
    sla: 'Store Certified • 99.9% Crash-Free Users',
    icon: <Smartphone className="w-6 h-6 text-sky-400" />,
    extendedArchitecture: {
      overview: 'Cross-platform native bridge architecture combining maximum code sharing with native platform UI performance and direct hardware sensor access.',
      pipeline: [
        'Component Architecture with Universal Theme System',
        'WatermelonDB / SQLite Local Store for Offline Operations',
        'Background Sync Workers with Optimistic UI Updates',
        'Automated Fastlane Deployment to App Store & Play Store',
      ],
      security: 'Secure Enclave keychain storage with biometric authorization.',
    },
  },
  {
    id: 'luxury-ecommerce',
    category: 'Luxury E-Commerce & Retail',
    tag: 'GOLD & FINTECH COMMERCE',
    title: 'Luxury Retail, Gold & Jewellery Solutions',
    shortDesc: 'Bespoke retail systems with real-time gold/silver bullion rates, RFID inventory, high-resolution showcases, and instant checkout.',
    image: '/services/ecommerce.jpg',
    accentColor: '#D4972C',
    accentBg: 'rgba(212, 151, 44, 0.1)',
    accentBorder: 'rgba(212, 151, 44, 0.3)',
    deliverables: [
      'Live Bullion Gold & Silver Market Rate Telemetry',
      'Barcode, RFID & Multi-Showroom Stock Management',
      'High-Resolution 360° Jewellery Digital Catalogues',
    ],
    tools: [
      { name: 'Next.js Commerce', color: 'bg-white/10 text-white border-white/20' },
      { name: 'Stripe', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      { name: 'Razorpay', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
      { name: 'Redis Streams', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' },
      { name: 'Tailwind CSS', color: 'bg-amber-500/20 text-[#E6C875] border-amber-500/30' },
    ],
    sla: 'Zero-Latency Cart Sync • Automated Invoicing',
    icon: <Zap className="w-6 h-6 text-[#E6C875]" />,
    extendedArchitecture: {
      overview: 'Custom fintech e-commerce platform specifically tuned for gold, diamonds, and luxury retail with dynamic price calculation based on live bullion markets.',
      pipeline: [
        'Live Bullion WebSocket Feeds with Automatic Formula Pricing',
        'Enterprise Inventory Ledger with Multi-Warehouse Stocking',
        'Optimized Next.js Image Pipeline for 4K Product Photography',
        'Automated GST Billing, E-Way Bill Generation & WhatsApp Slips',
      ],
      security: 'PCI-DSS Level 1 compliant checkout with tokenized payments.',
    },
  },
  {
    id: 'devops-security',
    category: 'DevOps & Cyber Security',
    tag: 'DEVOPS & CYBER RESILIENCE',
    title: 'Cloud DevOps, Kubernetes & Zero-Trust Security',
    shortDesc: 'Automated CI/CD GitOps pipelines, multi-cloud Kubernetes clusters, and military-grade encryption safeguards for zero downtime.',
    image: '/services/cloud-devops.jpg',
    accentColor: '#F43F5E',
    accentBg: 'rgba(244, 63, 94, 0.1)',
    accentBorder: 'rgba(244, 63, 94, 0.3)',
    deliverables: [
      'Automated CI/CD Pipelines with Zero-Downtime Deploys',
      'Multi-Region Kubernetes Autoscaling & Disaster Recovery',
      'Continuous Security Auditing & SOC-2 Compliance',
    ],
    tools: [
      { name: 'Docker', color: 'bg-blue-500/20 text-blue-300 border-blue-500/30' },
      { name: 'Kubernetes', color: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30' },
      { name: 'AWS Cloud', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' },
      { name: 'Terraform', color: 'bg-purple-500/20 text-purple-300 border-purple-500/30' },
      { name: 'Cloudflare', color: 'bg-orange-500/20 text-orange-300 border-orange-500/30' },
      { name: 'GitHub Actions', color: 'bg-white/10 text-white border-white/20' },
    ],
    sla: '99.999% Reliability • Zero-Downtime Rolling Deploys',
    icon: <ShieldCheck className="w-6 h-6 text-rose-400" />,
    extendedArchitecture: {
      overview: 'Infrastructure as Code (IaC) with declarative Terraform state, GitOps cluster synchronization via ArgoCD, and automated vulnerability scanning in pull requests.',
      pipeline: [
        'Terraform Provisioning across AWS, GCP, and DigitalOcean',
        'Containerized Microservice Build with Multi-Stage Dockerfiles',
        'Kubernetes Horizontal Pod Autoscaler (HPA) with KEDA',
        'Prometheus & Grafana Enterprise Telemetry Dashboard',
      ],
      security: 'Zero-Trust network architecture with TLS 1.3 and WAF DDoS mitigation.',
    },
  },
];

export const ServicesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<ServiceDomain | null>(null);

  const filteredServices = SERVICE_DOMAINS.filter((service) => {
    const matchesCategory =
      activeCategory === 'all' || service.category.toLowerCase().includes(activeCategory.toLowerCase());
    const matchesSearch =
      service.title.toLowerCase().includes(search.toLowerCase()) ||
      service.shortDesc.toLowerCase().includes(search.toLowerCase()) ||
      service.tools.some((t) => t.name.toLowerCase().includes(search.toLowerCase())) ||
      service.deliverables.some((d) => d.toLowerCase().includes(search.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-[74px] bg-[#07090E] text-slate-100 min-h-screen relative overflow-hidden select-none">
      {/* ── Background Subtle Perspective Grid ── */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* ── Page Header ── */}
      <section className="relative z-10 border-b border-white/[0.08] py-16 md:py-24 bg-gradient-to-b from-[#0B0F19] to-[#07090E]">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-72 rounded-full bg-[#D4972C]/5 blur-[120px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#D4972C] animate-pulse" />
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E6C875]">
              ENGINEERING &amp; 3D DIGITAL CRAFT • PRODUCTION STANDARDS
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
            Next-Gen Software &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">
              3D Product Engineering
            </span>
            <span className="text-[#D4972C]">.</span>
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            Minimal, high-impact enterprise architecture. We engineer immersive 3D spatial web apps, high-throughput cloud platforms, and autonomous AI systems without fluff.
          </p>

          {/* Quick Domain Filter Chips */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {[
              { id: 'all', label: 'All Capabilities (6)' },
              { id: 'ui/ux', label: '3D Web & UI/UX' },
              { id: 'full-stack', label: 'Full-Stack Cloud' },
              { id: 'ai', label: 'AI & Neural' },
              { id: 'mobile', label: 'Mobile Native' },
              { id: 'luxury', label: 'Luxury E-Commerce' },
              { id: 'devops', label: 'DevOps & Security' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] text-[#0A0D14] font-bold shadow-md'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/[0.08]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Compact Search */}
          <div className="pt-2 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-4 top-3.5" />
            <input
              type="text"
              placeholder="Search by tool (Figma, Spline, Three.js, React, Docker)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#080B14] border border-white/[0.08] text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#D4972C] transition-all shadow-inner"
            />
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FEATURED 3D UI/UX STUDIO PIPELINE (Highlight)
      ════════════════════════════════════════════ */}
      <section className="relative z-10 py-10 bg-[#0A0D16] border-b border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-[#0C1222] via-[#0E1528] to-[#0A0E1A] border border-cyan-500/20 shadow-2xl overflow-hidden [perspective:1000px]">
            {/* Ambient Cyan / Violet glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[90px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-500/10 rounded-full blur-[90px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-6 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono font-bold tracking-widest uppercase">
                  <Box className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> PREMIER 3D &amp; UI/UX PIPELINE
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-sans">
                  Cinema-Grade 3D Web &amp; Design Intelligence
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  We don't build flat, boring websites. We craft GPU-accelerated spatial interactive experiences using modern 3D canvas rendering and Figma token architectures.
                </p>

                {/* Premier Tools Showcase */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                    Core 3D &amp; Interface Stack:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { name: 'Figma', role: 'Design Systems', color: 'border-purple-500/40 text-purple-300 bg-purple-500/10' },
                      { name: 'Spline 3D', role: 'Interactive Mesh', color: 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10' },
                      { name: 'Three.js', role: 'WebGL Shaders', color: 'border-white/30 text-white bg-white/10' },
                      { name: 'Blender', role: 'Spatial Assets', color: 'border-orange-500/40 text-orange-300 bg-orange-500/10' },
                      { name: 'Framer', role: 'Physics Motion', color: 'border-indigo-500/40 text-indigo-300 bg-indigo-500/10' },
                      { name: 'Tailwind CSS', role: 'Zero-Runtime UI', color: 'border-sky-500/40 text-sky-300 bg-sky-500/10' },
                    ].map((tool) => (
                      <div
                        key={tool.name}
                        className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 shadow-sm ${tool.color}`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        <span>{tool.name}</span>
                        <span className="text-[10px] opacity-70 font-mono">({tool.role})</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3D Visual Card Deck Preview */}
              <div className="lg:col-span-6 flex items-center justify-center">
                <div className="relative w-full max-w-md h-64 sm:h-72 rounded-2xl bg-gradient-to-br from-[#131B30] to-[#0A0D15] border border-cyan-500/30 p-6 flex flex-col justify-between shadow-[0_20px_50px_rgba(6,182,212,0.15)] [transform:rotateX(6deg)_rotateY(-6deg)] hover:[transform:rotateX(0deg)_rotateY(0deg)] transition-transform duration-500">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      <span className="font-mono text-[10px] text-slate-400 ml-2">spatial-viewport.webgl</span>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                      60 FPS ACTIVE
                    </span>
                  </div>

                  <div className="space-y-2 my-auto text-center py-4">
                    <div className="inline-flex p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 mx-auto shadow-inner">
                      <Layers className="w-8 h-8 animate-bounce" />
                    </div>
                    <h3 className="text-base font-extrabold text-white font-sans">
                      Interactive 3D Raycasting &amp; Shader Engine
                    </h3>
                    <p className="text-[11px] text-slate-400 font-mono">
                      Dynamic lighting &bull; Touch physics &bull; 0.08s load target
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/10 text-[10px] font-mono text-slate-400">
                    <span>Target: Desktop &amp; Mobile GPU</span>
                    <span className="text-cyan-400">WebGL 2.0 / WebGPU Ready</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          SERVICE DOMAINS GRID (Clean, Minimal, Non-Cluttered)
      ════════════════════════════════════════════ */}
      <section className="relative z-10 py-16 bg-[#07090E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[11px] font-mono font-bold text-[#E6C875] tracking-widest uppercase block mb-1">
              PRODUCTION CATALOGUE
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white font-sans tracking-tight">
              Six Core Domains of Engineering
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-2 font-sans">
              Clean architecture with verified delivery metrics. Pick a domain to inspect the specifications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group relative rounded-3xl flex flex-col justify-between border border-white/[0.08] hover:border-[#D4972C]/50 bg-gradient-to-br from-[#121626] to-[#0A0D15] shadow-xl hover:shadow-[0_20px_45px_rgba(212,151,44,0.14)] transition-all duration-300 backdrop-blur-xl hover:-translate-y-1 overflow-hidden"
                style={{
                  borderTopColor: service.accentColor,
                  borderTopWidth: '2px',
                }}
              >
                <div>
                  {/* Service Visual Artwork Stage */}
                  <div className="relative h-48 w-full overflow-hidden bg-[#090B10] border-b border-white/[0.06]">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101423] via-transparent to-black/30 pointer-events-none" />

                    <div
                      className="absolute bottom-3 left-5 w-11 h-11 rounded-2xl flex items-center justify-center p-2.5 transition-transform group-hover:scale-110 duration-300 backdrop-blur-md shadow-lg"
                      style={{
                        backgroundColor: 'rgba(10, 13, 22, 0.85)',
                        border: `1px solid ${service.accentBorder}`,
                      }}
                    >
                      {service.icon}
                    </div>

                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider text-slate-200 bg-black/70 border border-white/15 backdrop-blur-md">
                      {service.tag}
                    </span>
                  </div>

                  <div className="p-6 sm:p-7 pb-0">
                    {/* Title & Short Value Hook */}
                    <h3 className="text-xl font-black text-white group-hover:text-[#E6C875] transition-colors font-sans mb-2">
                      {service.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed font-sans mb-5">
                      {service.shortDesc}
                    </p>

                    {/* Verified Deliverables (Only 3 bullet points, minimal!) */}
                    <div className="space-y-2 mb-5 p-3.5 rounded-2xl bg-black/40 border border-white/[0.06]">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">
                        Key Deliverables:
                      </span>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2
                            className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
                            style={{ color: service.accentColor }}
                          />
                          <span className="leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tool Chips */}
                    <div className="mb-5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1.5">
                        Tech &amp; Production Stack:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {service.tools.map((tool) => (
                          <span
                            key={tool.name}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-medium border ${tool.color}`}
                          >
                            {tool.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Card Actions */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-white/[0.08] flex items-center justify-between">
                  <button
                    onClick={() => setSelectedDomain(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-slate-400" /> Inspect Spec
                  </button>

                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-md transition-all cursor-pointer"
                  >
                    <span>Engage</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-16 max-w-md mx-auto">
              <div className="rounded-3xl border border-white/10 p-10 text-center bg-[#0E1322]">
                <p className="text-sm text-slate-400">No capabilities match your search criteria.</p>
                <button
                  onClick={() => {
                    setSearch('');
                    setActiveCategory('all');
                  }}
                  className="mt-4 px-5 py-2.5 rounded-full text-xs font-bold text-[#0A0D14] bg-[#D4972C] hover:bg-[#E6C875] transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ════════════════════════════════════════════
          INTERACTIVE 3D ARCHITECTURE SPEC MODAL
      ════════════════════════════════════════════ */}
      {selectedDomain && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl border border-white/20 max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8 text-slate-100">
            <button
              onClick={() => setSelectedDomain(null)}
              className="absolute top-5 right-5 z-20 text-slate-300 hover:text-white p-1.5 rounded-full bg-black/60 border border-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-44 w-full rounded-2xl overflow-hidden mb-5 border border-[#D4972C]/25 bg-[#090B10]">
              <img
                src={selectedDomain.image}
                alt={selectedDomain.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1322] via-transparent to-black/20" />
            </div>

            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-black bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62]">
                {selectedDomain.tag}
              </span>
              <span className="text-xs text-slate-400 font-mono">Verified SLA: {selectedDomain.sla}</span>
            </div>

            <h2 className="text-2xl font-black text-white font-sans mb-3">{selectedDomain.title}</h2>
            <p className="text-xs text-slate-300 leading-relaxed mb-6 font-sans">
              {selectedDomain.extendedArchitecture.overview}
            </p>

            {/* Architecture Pipeline Stages */}
            <div className="space-y-3 mb-6">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E6C875] block">
                Engineering Implementation Pipeline:
              </span>
              <div className="space-y-2">
                {selectedDomain.extendedArchitecture.pipeline.map((stage, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-black/50 border border-white/10 flex items-center gap-3 text-xs"
                  >
                    <span className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-[#E6C875] text-[10px]">
                      0{idx + 1}
                    </span>
                    <span className="text-slate-200 font-sans">{stage}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-2 text-xs text-emerald-300 mb-6">
              <ShieldCheck className="w-4 h-4 flex-shrink-0 text-emerald-400" />
              <span>{selectedDomain.extendedArchitecture.security}</span>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedDomain(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
              >
                Close Spec
              </button>

              <Link
                to="/contact"
                className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-110 shadow-lg cursor-pointer"
              >
                Schedule Architecture Consultation
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ── Bottom Technical Consultation Banner ── */}
      <section className="relative z-10 py-16 bg-[#0B0F19] border-t border-white/[0.08] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white font-sans tracking-tight">
            Need a Bespoke Architecture<span className="text-[#D4972C]">?</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto font-sans leading-relaxed">
            Our engineering team designs custom enterprise architectures tailored to complex real-world challenges.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-[#0A0D14] bg-gradient-to-r from-[#A86F1C] via-[#C98E2A] to-[#DFBA62] hover:brightness-105 shadow-[0_4px_16px_rgba(212,151,44,0.2)] transition-all cursor-pointer"
            >
              Schedule Technical Consultation <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
