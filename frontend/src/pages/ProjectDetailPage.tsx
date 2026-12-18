import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { ProjectItem } from '../types';
import { REAL_CLIENT_PROJECTS, RealClientProject } from './ProjectsPage';
import {
  ChevronRight,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Cpu,
  Layers,
  Star,
  Award,
  Globe,
  Calendar,
  Building,
  ArrowRight,
  IndianRupee,
  ShieldCheck,
  Check
} from 'lucide-react';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProject = async () => {
      if (!slug) return;
      try {
        const res = await api.getProjectBySlug(slug);
        if (res.success && res.project) {
          setProject(res.project);
          return;
        }
      } catch (err) {
        // Fall back to client dataset
      }

      // Check REAL_CLIENT_PROJECTS
      const fallback = REAL_CLIENT_PROJECTS.find((p) => p.slug === slug);
      if (fallback) {
        setProject({
          _id: fallback.id,
          title: fallback.title,
          slug: fallback.slug,
          category: fallback.category,
          clientIndustry: fallback.clientIndustry,
          badge: fallback.badge,
          description: fallback.description,
          fullDescription: fallback.fullOverview,
          technologies: fallback.technologies,
          problemStatement: `Client required high-speed, secure, and production-tested digital architecture tailored specifically for ${fallback.clientIndustry}.`,
          solution: `WeEngineersTech designed and deployed an end-to-end full-stack platform incorporating reactive UI workflows, hardened API security, and real-time state synchronization.`,
          measurableResults: fallback.deliverables,
          features: fallback.deliverables,
          liveUrl: fallback.liveUrl,
          isFeatured: fallback.isFeatured,
        });
      }
      setLoading(false);
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-36 pb-20 text-center bg-[#070709] text-white min-h-screen flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-3 border-[#E5A93C] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs text-gray-400 font-mono">Retrieving client case study specifications...</p>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pt-36 pb-20 max-w-md mx-auto text-center px-4 bg-[#070709] text-white min-h-screen flex flex-col items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mb-4">
          <Layers className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2 font-heading">Project Not Found</h2>
        <p className="text-xs text-gray-400 mb-6">The requested case study could not be located in our portfolio catalog.</p>
        <Link to="/projects" className="btn-gold-solid text-xs">
          <ArrowLeft className="w-3.5 h-3.5" /> Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 bg-[#070709] text-white min-h-screen relative overflow-hidden">

      {/* ── Precision Desktop 3-Line Vertical Grid ── */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.04]" />
        <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.04]" />
      </div>

      {/* Header Banner */}
      <section className="relative z-10 border-b border-white/[0.06] py-14 md:py-20 bg-[#070709] overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-80 rounded-full bg-[#E5A93C]/10 blur-[130px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-gray-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#F7C66B] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            <Link to="/projects" className="hover:text-[#F7C66B] transition-colors">Projects</Link>
            <ChevronRight className="w-3.5 h-3.5 text-gray-600" />
            <span className="font-semibold text-white">{project.title}</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E5A93C]/10 border border-[#E5A93C]/40 text-[#F7C66B] text-[11px] font-bold font-jakarta uppercase tracking-wider">
                {project.category}
              </span>
              {project.isFeatured && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#FFD680] to-[#E5A93C] text-black text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  <Star className="w-3 h-3 fill-current" /> Featured Client Work
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight font-sans">
              {project.title}
            </h1>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-sans max-w-3xl">
              {project.description}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-gray-400 font-sans">
              {project.clientIndustry && (
                <div className="flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-[#E5A93C]" />
                  <span><strong>Industry:</strong> {project.clientIndustry}</span>
                </div>
              )}
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#D4972C]" />
                  <span><strong>Architecture:</strong> Enterprise Production Grade</span>
                </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-[#F7C66B] hover:text-[#FFD680] font-bold underline underline-offset-4"
                >
                  <Globe className="w-4 h-4" /> Live Web Deployment <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Body */}
      <section className="relative z-10 py-16 bg-[#070709]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

            {/* Left 8 Columns: Narrative & Deliverables */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Architecture Overview */}
              <div className="rounded-3xl p-8 border border-white/10 bg-[#0E1119]/80 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-4">
                  <Cpu className="w-5 h-5 text-[#E5A93C]" />
                  <h2 className="text-lg font-bold text-white uppercase tracking-wider font-heading">
                    Executive Architecture Overview
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans whitespace-pre-line">
                  {project.fullDescription || project.description}
                </p>
              </div>

              {/* Problem & Engineering Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="rounded-3xl p-6 border border-white/10 bg-[#0E1119]/80 backdrop-blur-md">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-rose-400 mb-2 font-mono">
                    The Business Challenge
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    {project.problemStatement || 'The client required a modern, highly scalable platform capable of handling intense concurrent queries without latency spikes or security vulnerabilities.'}
                  </p>
                </div>

                <div className="rounded-3xl p-6 border border-[#E5A93C]/30 bg-[#0E1119]/80 backdrop-blur-md">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#F7C66B] mb-2 font-mono">
                    The Engineering Solution
                  </h3>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    {project.solution || 'WeEngineersTech engineered an event-driven system with optimized database indexing, reactive frontends, and automated CI/CD deployment.'}
                  </p>
                </div>
              </div>

              {/* Core Deliverables / Highlights */}
              <div className="rounded-3xl p-8 border border-white/10 bg-[#0E1119]/80 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-5">
                  <CheckCircle2 className="w-5 h-5 text-[#E5A93C]" />
                  <h2 className="text-lg font-bold text-white uppercase tracking-wider font-heading">
                    Delivered Specifications &amp; Features
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(project.measurableResults || project.features || []).map((feat: string, i: number) => (
                    <div key={i} className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white/[0.02] border border-white/5">
                      <Check className="w-4 h-4 text-[#E5A93C] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-200 font-sans leading-relaxed">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right 4 Columns: Specs Sidebar & Commission CTA */}
            <div className="lg:col-span-4 space-y-6">

              {/* Tech Stack Card */}
              <div className="rounded-3xl p-6 border border-white/10 bg-[#0E1119]/90 backdrop-blur-md">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#E5A93C] font-mono mb-4">
                  Production Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((tech: string) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-medium text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project Scope Brief Card */}
              <div className="rounded-3xl p-6 border border-[#E5A93C]/40 bg-gradient-to-b from-[#131724] to-[#0A0D15] backdrop-blur-md shadow-xl text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#E5A93C]/10 border border-[#E5A93C]/30 text-[#F7C66B] flex items-center justify-center mx-auto">
                  <Cpu className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white font-heading">
                  Commission a Similar System
                </h3>
                <p className="text-xs text-gray-300 font-sans leading-relaxed">
                  Need an application with similar architecture or customized business requirements? Our engineering leads are ready to evaluate your scope.
                </p>
                <Link
                  to="/contact"
                  className="btn-gold-solid text-xs py-3 px-6 w-full justify-center shadow-lg"
                >
                  Request Technical Proposal <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
