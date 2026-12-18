import React from 'react';
import { Terminal, Sparkles, Layers, Globe, Cpu, Database, Cloud } from 'lucide-react';

interface TechItem {
  name: string;
  cat: string;
  color?: string;
}

const ROW_1: TechItem[] = [
  { name: 'React',        cat: 'Frontend', color: '#61DAFB' },
  { name: 'Next.js',      cat: 'Frontend', color: '#FFFFFF' },
  { name: 'TypeScript',   cat: 'Language', color: '#3178C6' },
  { name: 'Tailwind CSS', cat: 'Styling',  color: '#38BDF8' },
  { name: 'Node.js',      cat: 'Backend',  color: '#68A063' },
  { name: 'Express.js',   cat: 'Backend',  color: '#FFFFFF' },
  { name: 'Docker',       cat: 'DevOps',   color: '#2496ED' },
  { name: 'AWS / GCP',    cat: 'Cloud',    color: '#FF9900' },
  { name: 'GraphQL',      cat: 'API',      color: '#E10098' },
  { name: 'Kubernetes',   cat: 'DevOps',   color: '#326CE5' },
];

const ROW_2: TechItem[] = [
  { name: 'MongoDB',      cat: 'Database', color: '#47A248' },
  { name: 'PostgreSQL',   cat: 'Database', color: '#4169E1' },
  { name: 'React Native', cat: 'Mobile',   color: '#61DAFB' },
  { name: 'Flutter',      cat: 'Mobile',   color: '#02569B' },
  { name: 'Python',       cat: 'AI / ML',  color: '#3776AB' },
  { name: 'OpenAI API',   cat: 'AI / ML',  color: '#10A37F' },
  { name: 'Figma',        cat: 'Design',   color: '#F24E1E' },
  { name: 'Redis',        cat: 'Database', color: '#DC382D' },
  { name: 'Linux Core',   cat: 'Systems',  color: '#FCC624' },
  { name: 'WebSockets',   cat: 'Streaming',color: '#F7C66B' },
];

export const TechStackMarquee: React.FC = () => {
  // Duplicate arrays to ensure seamless infinite looping without gaps
  const doubledRow1 = [...ROW_1, ...ROW_1, ...ROW_1];
  const doubledRow2 = [...ROW_2, ...ROW_2, ...ROW_2];

  const renderCard = (tech: TechItem, keyPrefix: string, idx: number) => (
    <div
      key={`${keyPrefix}-${tech.name}-${idx}`}
      className="flex items-center gap-2.5 px-4 py-2.5 bg-[#0E1017]/90 hover:bg-[#161B26] border border-white/10 hover:border-[#E5A93C]/70 rounded-full transition-all duration-300 shadow-lg group cursor-pointer whitespace-nowrap flex-shrink-0"
    >
      <div className="flex items-center gap-1.5 text-gray-400 group-hover:text-[#F7C66B] transition-colors">
        <Terminal className="w-3.5 h-3.5 text-[#E5A93C]" />
        <span className="text-xs font-bold text-white tracking-wide font-mono">
          {tech.name}
        </span>
      </div>
      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.04] text-gray-400 group-hover:text-[#F7C66B] group-hover:bg-[#E5A93C]/10 border border-white/10 group-hover:border-[#E5A93C]/30 font-mono transition-all">
        {tech.cat}
      </span>
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden py-4 space-y-4 marquee-pause select-none">
      {/* ── Left and Right Edge Gradient Masks for Cinematic Blend ── */}
      <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#070b0a] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#070b0a] to-transparent z-10" />

      {/* ── ROW 1: Running Left Infinitely ── */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-left flex items-center gap-3.5">
          {doubledRow1.map((tech, i) => renderCard(tech, 'r1', i))}
        </div>
      </div>

      {/* ── ROW 2: Running Right Infinitely ── */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee-right flex items-center gap-3.5">
          {doubledRow2.map((tech, i) => renderCard(tech, 'r2', i))}
        </div>
      </div>
    </div>
  );
};

export default TechStackMarquee;

