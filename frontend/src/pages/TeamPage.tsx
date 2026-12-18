import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Shield,
  Award,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Code,
  CheckCircle2,
  Cpu,
  Mail,
  Star,
  Search,
  X,
  Briefcase,
  Terminal,
  Globe,
  Crown,
  Check,
} from 'lucide-react';

export interface OfficialExecutive {
  _id: string;
  name: string;
  role: string;
  subRole?: string;
  order: number;
  cSuite: boolean;
  category: 'c-suite' | 'technical' | 'operations';
  domain: string;
  bio: string;
  skills: string[];
}

export const OFFICIAL_EXECUTIVE_TEAM: OfficialExecutive[] = [
  {
    _id: '1',
    name: 'Balanavin S (D.C.E)',
    role: 'Chief Executive Officer (CEO)',
    subRole: 'Corporate Strategy & Governance',
    order: 1,
    cSuite: true,
    category: 'c-suite',
    domain: 'Executive Leadership & Strategy',
    bio: 'Directs the overarching vision, strategic roadmaps, investor relations, and enterprise partnership governance at WeEngineersTech.',
    skills: ['Corporate Governance', 'Strategic Growth', 'P&L Leadership', 'Global Expansion'],
  },
  {
    _id: '2',
    name: 'Suresh R',
    role: 'Co-Founder',
    subRole: 'Placement Training Manager',
    order: 2,
    cSuite: true,
    category: 'c-suite',
    domain: 'Executive Leadership & Training',
    bio: 'Spearheads foundational institutional ventures, corporate campus placement pipelines, and strategic talent cultivation programs.',
    skills: ['Institutional Partnerships', 'Campus Placement Pipeline', 'Talent Strategy', 'Program Operations'],
  },
  {
    _id: '3',
    name: 'Maharaja T',
    role: 'Chief Technology Officer (CTO)',
    subRole: 'Social Media Manager',
    order: 3,
    cSuite: true,
    category: 'c-suite',
    domain: 'Technology Architecture & Brand',
    bio: 'Architects cloud-native systems, leads core engineering squads, and anchors technical branding and developer advocacy initiatives.',
    skills: ['Distributed Architecture', 'Technical Strategy', 'Cloud Infrastructure', 'Developer Advocacy'],
  },
  {
    _id: '4',
    name: 'Mathivanan M',
    role: 'Chief Financial Officer (CFO)',
    subRole: 'Financial Governance',
    order: 4,
    cSuite: true,
    category: 'c-suite',
    domain: 'Financial Operations & Audit',
    bio: 'Maintains fiscal discipline, capital allocation, statutory regulatory compliance, and fiscal forecasts for sustained technology innovation.',
    skills: ['Capital Allocation', 'Financial Modeling', 'Compliance Audit', 'Enterprise Budgets'],
  },
  {
    _id: '5',
    name: 'Saranya S',
    role: 'Chief Operating Officer (COO)',
    subRole: 'Technical Training Manager',
    order: 5,
    cSuite: true,
    category: 'c-suite',
    domain: 'Operations & Engineering Training',
    bio: 'Oversees operational logistics across ongoing client engagements, internal sprint velocity, and technical engineering bootcamps.',
    skills: ['Operational Logistics', 'Curriculum Delivery', 'Sprint Coordination', 'Quality Operations'],
  },
  {
    _id: '6',
    name: 'Adshayaa V',
    role: 'Chief Human Resources Officer (CHRO)',
    subRole: 'Cybersecurity Specialist',
    order: 6,
    cSuite: true,
    category: 'c-suite',
    domain: 'People & Security Operations',
    bio: 'Aligns high-caliber technical recruitment with uncompromising security protocols, role-based governance, and human capital growth.',
    skills: ['Talent Acquisition', 'Cybersecurity Policies', 'Application Security', 'Internal Governance'],
  },
  {
    _id: '7',
    name: 'Abinaya N',
    role: 'Chief Strategy Officer (CSO)',
    subRole: 'Quality Assurance Manager',
    order: 7,
    cSuite: true,
    category: 'c-suite',
    domain: 'Strategy & Quality Assurance',
    bio: 'Formulates market-entry strategies, competitive differentiation frameworks, and end-to-end automated software verification systems.',
    skills: ['Growth Strategy', 'QA Frameworks', 'Test Automation', 'Risk Mitigation'],
  },
  {
    _id: '8',
    name: 'Sabari Subramanian',
    role: 'Chief Marketing Officer (CMO)',
    subRole: 'Technical Instructor',
    order: 8,
    cSuite: true,
    category: 'c-suite',
    domain: 'Marketing & Instruction',
    bio: 'Directs global go-to-market funnels, client acquisition strategies, and leads applied curriculum workshops for developer communities.',
    skills: ['Global Marketing', 'Technical Instruction', 'Product Positioning', 'Client Acquisition'],
  },
  {
    _id: '9',
    name: 'Dhanya Sankari M',
    role: 'Chief DevOps & Cloud Engineer',
    subRole: 'Business Development Manager',
    order: 9,
    cSuite: true,
    category: 'technical',
    domain: 'DevOps & Business Growth',
    bio: 'Constructs automated container pipelines, zero-downtime CI/CD clouds, and drives key account acquisition across cloud migration projects.',
    skills: ['CI/CD Pipelines', 'Cloud Architecture', 'Business Development', 'Kubernetes & Docker'],
  },
  {
    _id: '10',
    name: 'Devika R',
    role: 'Chief Non-Technical Lead',
    subRole: 'Sponsorship & Partnerships Coordinator',
    order: 10,
    cSuite: true,
    category: 'operations',
    domain: 'Partnerships & Strategic Outreach',
    bio: 'Fosters long-term corporate sponsorships, university hackathon partnerships, and strategic community outreach agreements.',
    skills: ['Sponsorships', 'Strategic Outreach', 'Corporate Relations', 'Community Alliances'],
  },
  {
    _id: '11',
    name: 'Zainudeen S',
    role: 'Web Development Lead',
    subRole: 'General Administration Manager',
    order: 11,
    cSuite: false,
    category: 'technical',
    domain: 'Web Engineering & Administration',
    bio: 'Oversees modern frontend and backend architectures, reactive web platforms, and operational corporate asset management.',
    skills: ['React / Next.js', 'Distributed APIs', 'Operational Administration', 'TypeScript'],
  },
  {
    _id: '12',
    name: 'Ishwaryalakshmi V',
    role: 'Mobile App Development Lead',
    subRole: 'Database Administrator',
    order: 12,
    cSuite: false,
    category: 'technical',
    domain: 'Mobile & Database Clustering',
    bio: 'Engineers intuitive cross-platform mobile apps on React Native and Flutter, with resilient SQL/NoSQL clustering architectures.',
    skills: ['React Native / Flutter', 'Database Clustering', 'API Integration', 'Mobile UX Performance'],
  },
  {
    _id: '13',
    name: 'Deepikaa G',
    role: 'Software Development Manager',
    subRole: 'Aptitude & Soft Skills Trainer',
    order: 13,
    cSuite: false,
    category: 'technical',
    domain: 'Software Engineering & Talent',
    bio: 'Coordinates agile development squads, code review quality, and professional readiness modules for our engineering candidates.',
    skills: ['Engineering Management', 'Aptitude Training', 'Frontend Architecture', 'Code Review Standards'],
  },
  {
    _id: '14',
    name: 'Maheswaran R',
    role: 'Chief Events Manager',
    subRole: 'UI/UX Design Lead',
    order: 14,
    cSuite: true,
    category: 'operations',
    domain: 'Events & UI/UX Design Systems',
    bio: 'Curates high-impact tech symposiums, hackathons, and designs obsidian-gold luxury digital design systems with frictionless user journeys.',
    skills: ['Event Architecture', 'UI/UX Prototyping', 'Brand Identity', 'Design Systems (Figma)'],
  },
  {
    _id: '15',
    name: 'Vinoth M',
    role: 'Event Operations Coordinator',
    subRole: 'Curriculum & Learning Designer',
    order: 15,
    cSuite: false,
    category: 'operations',
    domain: 'Learning Design & Logistics',
    bio: 'Directs on-ground event operations, live hardware demos, and crafts practical outcome-oriented curricula for technology workshops.',
    skills: ['Curriculum Engineering', 'Workshop Operations', 'Logistics Execution', 'Student Engagement'],
  },
];

const getInitials = (name: string): string => {
  const cleaned = name.replace(/\(.*?\)/g, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] || ''}${parts[parts.length - 1][0] || ''}`.toUpperCase();
};

export const TeamPage: React.FC = () => {
  const [team] = useState<OfficialExecutive[]>(OFFICIAL_EXECUTIVE_TEAM);
  const [filter, setFilter] = useState<'all' | 'c-suite' | 'technical' | 'operations'>('all');
  const [search, setSearch] = useState('');
  const [activeModalMember, setActiveModalMember] = useState<OfficialExecutive | null>(null);
  const [deckIndex, setDeckIndex] = useState(0);
  const dragStartX = useRef<number | null>(null);
  const wheelLockRef = useRef(0);

  const filteredTeam = team.filter((m) => {
    const matchesFilter =
      filter === 'all'
        ? true
        : filter === 'c-suite'
        ? m.cSuite
        : filter === 'technical'
        ? m.category === 'technical'
        : m.category === 'operations';

    const matchesSearch =
      search.trim() === '' ||
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase()) ||
      m.domain.toLowerCase().includes(search.toLowerCase()) ||
      m.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  const totalDeck = filteredTeam.length;
  const safeDeckIndex = totalDeck > 0 ? Math.min(deckIndex, totalDeck - 1) : 0;
  const goDeckPrev = () => totalDeck > 0 && setDeckIndex((prev) => (prev - 1 + totalDeck) % totalDeck);
  const goDeckNext = () => totalDeck > 0 && setDeckIndex((prev) => (prev + 1) % totalDeck);

  useEffect(() => {
    setDeckIndex(0);
  }, [filter, search]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (activeModalMember || totalDeck === 0) return;
      if (e.key === 'ArrowLeft') {
        setDeckIndex((prev) => (prev - 1 + totalDeck) % totalDeck);
      } else if (e.key === 'ArrowRight') {
        setDeckIndex((prev) => (prev + 1) % totalDeck);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModalMember, totalDeck]);

  const handleDeckWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : 0;
    if (Math.abs(delta) < 12) return;
    const now = Date.now();
    if (now - wheelLockRef.current < 260) return;
    wheelLockRef.current = now;
    if (delta > 0) goDeckNext();
    else goDeckPrev();
  };

  const handleDeckPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
  };

  const handleDeckPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 40) {
      if (diff < 0) goDeckNext();
      else goDeckPrev();
    }
  };

  const getCircularOffset = (index: number) => {
    let diff = index - safeDeckIndex;
    if (diff > totalDeck / 2) diff -= totalDeck;
    if (diff < -totalDeck / 2) diff += totalDeck;
    return diff;
  };

  return (
    <div className="pt-20 pb-20 bg-[#07080C] text-slate-100 min-h-screen relative overflow-hidden">
      {/* ── Header ── */}
      <section className="relative py-12 md:py-16 z-10 bg-[#0B0F19] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#D4972C]/10 border border-[#D4972C]/25 text-[#E6C875] text-[11px] font-bold uppercase tracking-wider mb-3 font-mono">
            <Users className="w-3.5 h-3.5 text-[#D4972C]" />
            WEENGINEERSTECH &bull; {String(totalDeck).padStart(2, '0')} LEADERS
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-sans max-w-3xl mx-auto leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F0D69E] via-[#E6C875] to-[#D4972C]">Team</span>
          </h1>

          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto mt-3 font-sans leading-relaxed">
            Meet our dedicated executive board members, lead system architects, and operations specialists orchestrating modern software engineering and digital transformation.
          </p>

          {/* ── Interactive No-Photo Depth Carousel Deck (Atlas-style layout, pure typographic & monogram crest) ── */}
          <div
            className="mt-10 relative select-none"
            onWheel={handleDeckWheel}
            onPointerDown={handleDeckPointerDown}
            onPointerUp={handleDeckPointerUp}
          >
            {/* Central Glow Aura */}
            <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[240px] rounded-full bg-[#D4972C]/12 blur-[100px]" />

            {/* Deck Stage */}
            {filteredTeam.length === 0 ? (
              <div className="max-w-md mx-auto py-16 px-6 rounded-3xl border border-white/10 bg-[#0E1322]/90 text-center">
                <Users className="w-9 h-9 text-slate-500 mx-auto mb-3" />
                <h3 className="text-base font-bold text-white">No leaders matched your search</h3>
                <p className="text-xs text-slate-400 mt-1">Try resetting the filter or search query.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setSearch('');
                  }}
                  className="mt-4 px-4 py-2 rounded-full bg-[#D4972C] text-[#0A0D14] text-xs font-bold hover:bg-[#E6C875] transition-all cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <>
                <div className="relative h-[370px] sm:h-[395px] w-full max-w-5xl mx-auto flex items-center justify-center overflow-hidden">
                  {filteredTeam.map((member, idx) => {
                    const offset = getCircularOffset(idx);
                    const absOffset = Math.abs(offset);
                    if (absOffset > 2) return null;

                    const isCenter = offset === 0;
                    const translateX = offset * 240;
                    const scale = isCenter ? 1 : absOffset === 1 ? 0.86 : 0.74;
                    const zIndex = 30 - absOffset * 10;
                    const opacity = isCenter ? 1 : absOffset === 1 ? 0.55 : 0.22;

                    return (
                      <div
                        key={member._id}
                        onClick={() => {
                          if (isCenter) setActiveModalMember(member);
                          else setDeckIndex(idx);
                        }}
                        style={{
                          transform: `translateX(${translateX}px) scale(${scale})`,
                          zIndex,
                          opacity,
                        }}
                        className={`absolute w-[275px] sm:w-[310px] h-[340px] sm:h-[360px] rounded-3xl p-6 flex flex-col justify-between text-left cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isCenter
                            ? 'bg-gradient-to-b from-[#171B2B] via-[#101422] to-[#090C14] border border-[#D4972C]/70 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_35px_rgba(212,151,44,0.2)]'
                            : 'bg-[#0C101B]/90 border border-white/10 grayscale blur-[0.5px] hover:opacity-80'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-5">
                            <div
                              className={`w-14 h-14 rounded-2xl flex items-center justify-center font-mono font-extrabold text-lg tracking-wider transition-all duration-300 ${
                                isCenter
                                  ? 'bg-gradient-to-br from-[#E6C875] via-[#D4972C] to-[#B87319] text-[#090B10] shadow-[0_0_24px_rgba(212,151,44,0.35)]'
                                  : 'bg-white/5 text-slate-300 border border-white/10'
                              }`}
                            >
                              {getInitials(member.name)}
                            </div>

                            <div className="text-right">
                              <span className="block font-mono text-[10px] font-bold tracking-widest uppercase text-[#E6C875]">
                                {member.category === 'c-suite' ? 'C-SUITE' : member.category === 'technical' ? 'ENGINEERING' : 'OPERATIONS'}
                              </span>
                              <span className="font-mono text-xs font-bold text-slate-500">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                            </div>
                          </div>

                          <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight font-sans leading-snug">
                            {member.name}
                          </h2>
                          <p className={`text-xs font-bold mt-1 font-sans ${isCenter ? 'text-[#E6C875]' : 'text-slate-300'}`}>
                            {member.role}
                          </p>
                          {member.subRole && (
                            <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                              {member.subRole}
                            </p>
                          )}

                          <p className="text-xs text-slate-300/90 leading-relaxed font-sans mt-3 line-clamp-3">
                            {member.bio}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/10 space-y-2.5">
                          <div className="flex flex-wrap gap-1">
                            {member.skills.slice(0, 2).map((skill) => (
                              <span
                                key={skill}
                                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between text-xs font-bold text-[#E6C875]">
                            <span>{isCenter ? 'View Executive Overview' : 'Focus Profile'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Counter + Arrow & Dash Navigation */}
                <div className="mt-4 flex flex-col items-center gap-3">
                  <div className="font-mono text-xs font-bold tracking-widest text-[#E6C875]">
                    {String(safeDeckIndex + 1).padStart(2, '0')}{' '}
                    <span className="text-slate-500">/ {String(totalDeck).padStart(2, '0')}</span>
                  </div>

                  <div className="flex items-center justify-center gap-3 sm:gap-4 max-w-xl mx-auto px-4">
                    <button
                      type="button"
                      onClick={goDeckPrev}
                      aria-label="Previous team leader"
                      className="w-9 h-9 rounded-full bg-[#0E1322] border border-white/15 hover:border-[#D4972C] text-slate-200 hover:text-[#E6C875] flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105 active:scale-95 flex-shrink-0"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1.5 flex-wrap justify-center">
                      {filteredTeam.map((m, idx) => (
                        <button
                          key={m._id}
                          type="button"
                          onClick={() => setDeckIndex(idx)}
                          aria-label={`Select ${m.name}`}
                          className={`h-1 rounded-full transition-all duration-300 cursor-pointer ${
                            idx === safeDeckIndex
                              ? 'w-7 bg-gradient-to-r from-[#D4972C] to-[#E6C875] shadow-[0_0_8px_rgba(212,151,44,0.6)]'
                              : 'w-3 bg-white/20 hover:bg-white/40'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={goDeckNext}
                      aria-label="Next team leader"
                      className="w-9 h-9 rounded-full bg-gradient-to-r from-[#D4972C] to-[#E6C875] text-[#090B10] flex items-center justify-center transition-all cursor-pointer shadow-[0_4px_16px_rgba(212,151,44,0.3)] hover:scale-105 active:scale-95 flex-shrink-0"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-500">
                    DRAG &bull; SCROLL &bull; ARROWS
                  </span>
                </div>
              </>
            )}
          </div>

          {/* Search & Filter Controls */}
          <div className="mt-10 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, role or skill..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#080B14] border border-white/10 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-[#D4972C] focus:ring-2 focus:ring-[#D4972C]/20 font-sans"
              />
            </div>

            {/* Department Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'all', label: 'All Leaders' },
                { id: 'c-suite', label: 'Executive Board' },
                { id: 'technical', label: 'Engineering & Cloud' },
                { id: 'operations', label: 'Operations & Strategy' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    filter === tab.id
                      ? 'bg-gradient-to-r from-[#B87319] via-[#D4972C] to-[#E6C875] text-[#0A0D14] font-bold shadow-[0_2px_12px_rgba(212,151,44,0.2)] scale-105'
                      : 'bg-white/5 text-slate-300 hover:text-white border border-white/10 hover:border-[#D4972C]/30'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Active Member Detail Modal ── */}
      {activeModalMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0E1322] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#D4972C]/30 shadow-2xl relative space-y-5 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveModalMember(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-xl bg-white/5 border border-white/10 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#E6C875] to-[#B87319] text-[#0A0D14] font-black text-2xl flex items-center justify-center shadow-lg">
                {activeModalMember.name.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-black text-white font-sans">{activeModalMember.name}</h3>
                <p className="text-xs font-bold text-[#E6C875] font-sans mt-0.5">{activeModalMember.role}</p>
                {activeModalMember.subRole && (
                  <p className="text-[11px] text-slate-400 font-sans">{activeModalMember.subRole}</p>
                )}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#080B14] border border-white/10">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Functional Domain</span>
              <span className="text-xs font-bold text-white font-sans">{activeModalMember.domain}</span>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase font-bold text-slate-400 mb-1.5">Executive Overview</h4>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">{activeModalMember.bio}</p>
            </div>

            <div>
              <h4 className="text-[11px] font-mono uppercase font-bold text-slate-400 mb-2">Core Competencies</h4>
              <div className="flex flex-wrap gap-1.5">
                {activeModalMember.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 border border-white/10 text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setActiveModalMember(null)}
                className="px-5 py-2 rounded-full bg-[#D4972C] text-[#0A0D14] text-xs font-bold hover:bg-[#E6C875] transition-all cursor-pointer"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeamPage;
