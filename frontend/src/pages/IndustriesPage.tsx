import React from 'react';
import { Link } from 'react-router-dom';
import {
  CreditCard,
  HeartPulse,
  Truck,
  Building,
  GraduationCap,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const IndustriesPage: React.FC = () => {
  const industries = [
    {
      title: 'FinTech & Banking',
      icon: CreditCard,
      description: 'Ultra-secure, low-latency financial systems engineered for real-time transaction processing, automated reconciliation, and strict regulatory compliance.',
      highlights: ['PCI-DSS compliant architectures', 'Automated ledger reconciliation', 'Microservice transaction pipelines'],
    },
    {
      title: 'HealthTech & Life Sciences',
      icon: HeartPulse,
      description: 'HIPAA-compliant diagnostic portals, clinical management systems, and encrypted medical data platforms built for hospitals and health startups.',
      highlights: ['HIPAA-compliant data pipelines', 'Encrypted patient records & telemetry', 'AI-assisted medical imaging pipelines'],
    },
    {
      title: 'Logistics & Supply Chain',
      icon: Truck,
      description: 'Comprehensive telemetry portals, driver dispatch networks, route optimization engines, and multi-warehouse inventory management systems.',
      highlights: ['Real-time GPS fleet tracking', 'Automated warehouse dispatch logic', 'ERP & warehouse integrations'],
    },
    {
      title: 'PropTech & Real Estate',
      icon: Building,
      description: 'Smart tenant management portals, IoT building automation dashboards, and real estate investment intelligence platforms.',
      highlights: ['Automated lease processing & KYC', 'IoT building sensor analytics', 'Interactive 3D unit customizers'],
    },
    {
      title: 'EdTech & Learning',
      icon: GraduationCap,
      description: 'Interactive educational platforms, automated proctoring pipelines, student performance analytics, and dynamic curriculum management systems.',
      highlights: ['High-concurrency video classrooms', 'Automated code execution sandboxes', 'Gamified learning tracking'],
    },
    {
      title: 'Retail & E-Commerce',
      icon: ShoppingBag,
      description: 'High-throughput storefronts, omnichannel inventory synchronization, customized checkout flows, and AI-driven recommendation engines.',
      highlights: ['Sub-second headless checkouts', 'Multi-currency payment gateways', 'Omnichannel inventory sync'],
    },
  ];

  return (
    <div className="pt-[74px] bg-[#070709] text-white min-h-screen relative overflow-hidden">

      {/* ── Precision Desktop 3-Line Vertical Grid ── */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.05]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.05]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.05]" />
      </div>

      {/* Header Banner */}
      <section className="relative z-10 border-b border-white/[0.06] py-16 md:py-24 bg-[#070709] overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 rounded-full bg-[#E5A93C]/10 blur-[130px]" />

        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#E5A93C] animate-pulse shadow-[0_0_8px_#E5A93C]" />
            <span className="font-jakarta text-[11px] font-bold uppercase tracking-wider text-[#F7C66B]">
              DOMAIN SPECIALIZATION
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-white tracking-tight leading-tight font-sans">
            Industries We Transform <span className="text-[#F7C66B]">Through Engineering</span><span className="text-[#E5A93C]">.</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            Every sector possesses unique compliance, concurrency, and security demands. We architect custom software solutions tailored specifically to your industry domain.
          </p>
        </div>
      </section>

      {/* Industries Grid with 3D Glassy Cards */}
      <section className="relative z-10 py-16 md:py-20 bg-[#070709]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">
            {industries.map((ind) => (
              <div
                key={ind.title}
                className="group relative rounded-3xl p-7 sm:p-8 flex flex-col justify-between border border-[#E5A93C]/25 transition-all duration-500 preserve-3d layer-card-gold"
                style={{
                  background: 'rgba(14, 16, 23, 0.85)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  boxShadow: 'inset 0 1px 1px rgba(255, 255, 255, 0.08), 0 20px 45px -10px rgba(0, 0, 0, 0.9)',
                }}
              >
                {/* Ambient Bottom Glow */}
                <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-[#E5A93C]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />

                <div className="relative z-10">
                  <div className="w-13 h-13 rounded-2xl bg-white/[0.04] border border-[#E5A93C]/40 text-[#F7C66B] flex items-center justify-center mb-6 group-hover:bg-gradient-to-br group-hover:from-[#FFD680] group-hover:to-[#C98B23] group-hover:text-black group-hover:border-[#FFD680] group-hover:shadow-[0_0_20px_rgba(229,169,60,0.5)] transition-all duration-300 layer-badge-3d">
                    <ind.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-black text-white mb-2 font-heading group-hover:text-[#F7C66B] transition-colors layer-content-1">{ind.title}</h2>
                  <p className="text-xs text-gray-300 leading-relaxed mb-6 font-sans layer-content-2">{ind.description}</p>

                  <div className="space-y-2 mb-6 bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5A93C] font-jakarta">Capabilities Delivered:</p>
                    {ind.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-gray-300 font-sans">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E5A93C] flex-shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between relative z-10">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F7C66B] hover:text-white transition-colors group/lnk"
                  >
                    Discuss Domain Scope
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/lnk:translate-x-1 text-[#E5A93C]" />
                  </Link>
                  <span className="text-[11px] font-semibold text-[#F7C66B] font-mono">Enterprise Ready</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="relative z-10 py-16 bg-[#090C14] border-t border-white/[0.06] text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-4">
          <h2 className="text-xl sm:text-2xl font-extrabold uppercase text-white font-sans tracking-tight">
            Operating in an Emerging Industry<span className="text-[#E5A93C]">?</span>
          </h2>
          <p className="text-gray-300 text-sm max-w-xl mx-auto font-sans leading-relaxed">
            Our engineers build domain-specific architectures from scratch. Connect with us to explore how we can tailor our services to your industry.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-gold-solid">
              Schedule Industry Consultation <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustriesPage;
