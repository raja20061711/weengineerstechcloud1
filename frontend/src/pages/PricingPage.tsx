import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, ShieldCheck, Layers, IndianRupee } from 'lucide-react';

export const PricingPage: React.FC = () => {
  const tiers = [
    {
      name: 'Starter & MVP Platform',
      tagline: 'Ideal for validating product-market fit with a polished, high-performance web product.',
      investment: 'Starting from ₹1,50,000',
      timeline: '2 – 4 Weeks',
      features: [
        'Custom React & TypeScript Architecture',
        'Responsive Liquid Dark Glass Design System',
        'Node.js & Express RESTful API Core',
        'MongoDB Database Setup & Indexing',
        'JWT Token Authentication & RBAC',
        'Contact & Lead Capture Submissions',
        'Lighthouse Speed & SEO Optimization',
        '100% Intellectual Property Handover',
      ],
      isPopular: false,
    },
    {
      name: 'Growth & Business Suite',
      tagline: 'Full-featured enterprise web application designed for growing businesses and operational scale.',
      investment: 'Starting from ₹4,50,000',
      timeline: '4 – 8 Weeks',
      features: [
        'Everything in Starter & MVP',
        'Multi-Role Authentication (Admin, Staff, Client)',
        'Comprehensive Administrative Dashboards',
        'Interactive Analytics & Real-Time Telemetry',
        'Payment Gateway Integration (Razorpay / Stripe)',
        'Transactional Email & Notification Triggers',
        'Encrypted File Storage & Media CDN',
        'Audit Logging & Security Hardening',
        '30 Days Post-Launch Maintenance Included',
      ],
      isPopular: true,
    },
    {
      name: 'Custom Enterprise Architecture',
      tagline: 'Tailored systems, high-concurrency data models, and specialized software operations.',
      investment: 'Custom Technical Scope',
      timeline: '8 – 16 Weeks',
      features: [
        'Everything in Growth Suite',
        'Multi-Tenant Organization Workspaces',
        'Complex Workflow Automation & State Machines',
        'Microservices or Modular Monolith Build',
        'AI / LLM Pipelines & Vector Search Integration',
        'Zero-Downtime Blue/Green Rolling Deployments',
        'Dedicated SLA Technical Support Retainer',
        'Regulatory Compliance (HIPAA, PCI, GDPR)',
      ],
      isPopular: false,
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#070709] text-white min-h-screen">
      {/* Header */}
      <section className="relative py-16 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#E5A93C]/10 blur-[120px] rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl relative z-10">
          <span className="lbl-gold inline-flex items-center gap-1.5 mb-3">
            <Layers className="w-3.5 h-3.5 text-[#E5A93C]" /> TRANSPARENT INVESTMENT TIERS (INR)
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white uppercase tracking-tight mb-4 font-sans">
            Predictable Pricing<span className="text-[#E5A93C]">.</span> Zero Hidden Surprises<span className="text-[#E5A93C]">.</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans">
            Every engagement includes fixed milestones, clear engineering deliverables, transparent INR budgets, and 100% intellectual property assignment.
          </p>
        </div>
      </section>

      {/* Tiers Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 preserve-3d ${
                  tier.isPopular
                    ? 'bg-gradient-to-b from-[#141824] to-[#0D1017] border-2 border-[#E5A93C] shadow-[0_0_35px_rgba(229,169,60,0.3)] scale-[1.02]'
                    : 'bg-[#0E1017]/90 border border-white/10 hover:border-[#E5A93C]/60 hover:shadow-[0_15px_35px_rgba(229,169,60,0.2)]'
                }`}
                style={{ backdropFilter: 'blur(16px)' }}
              >
                {tier.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FFD680] to-[#C98B23] text-black font-extrabold text-[10px] uppercase tracking-wider shadow-lg">
                    Most Popular Choice
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-black text-white mb-2 font-heading">{tier.name}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed mb-6 font-sans">{tier.tagline}</p>

                  <div className="py-4 border-y border-white/10 mb-6">
                    <span className="text-2xl font-black font-mono text-[#F7C66B] block">
                      {tier.investment}
                    </span>
                    <span className="text-xs text-gray-400 font-mono mt-1 block">Estimated Schedule: {tier.timeline}</span>
                  </div>

                  <div className="space-y-3 mb-8">
                    <span className="text-[11px] font-bold text-[#E5A93C] uppercase tracking-wider block font-mono">
                      Included Specifications
                    </span>
                    {tier.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-gray-300 font-sans">
                        <CheckCircle2 className="w-4 h-4 text-[#E5A93C] flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact"
                  className={`w-full py-3.5 text-xs font-bold text-center rounded-xl transition-all shadow-md flex items-center justify-center gap-2 ${
                    tier.isPopular
                      ? 'btn-gold-solid'
                      : 'bg-white/[0.04] text-white hover:bg-[#E5A93C] hover:text-black border border-white/10 hover:border-[#E5A93C]'
                  }`}
                >
                  Request Technical Proposal <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Custom Quote Box */}
          <div className="mt-16 rounded-3xl p-8 border border-[#E5A93C]/30 bg-gradient-to-r from-[#10141F] to-[#0A0D15] flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto shadow-2xl">
            <div>
              <h4 className="font-heading font-black text-white text-lg mb-1">
                Have a Complex or Custom Technical Specification?
              </h4>
              <p className="text-xs text-gray-400 max-w-xl font-sans">
                We regularly architect custom multi-tenant platforms, legacy database migrations, and specialized AI workflows. Let us draft a bespoke technical quote in INR.
              </p>
            </div>
            <Link to="/contact" className="btn-gold-solid text-xs py-3.5 px-6 whitespace-nowrap">
              Request a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
export default PricingPage;
