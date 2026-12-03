'use client';

import { useState, useRef, useEffect, memo, cloneElement, ReactElement } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackdropFX } from '@/components/BackdropFX';
import { ANIMATION_CONFIG } from '@/lib/constants';
import { MEMBERS, type Member, type SocialLink } from '@/lib/data/members';
import { 
  Users, 
  ShieldCheck, 
  Github, 
  Globe, 
  Eye, 
  Calendar,
  Circle,
  Hash,
  Cpu,
  Link as LinkIcon,
  Smartphone,
  Cloud,
  Cpu as Hardware,
  FileSearch,
  Bot,
  Binary,
  Linkedin,
  Twitter,
  Instagram,
  Network,
  LayoutGrid,
  List,
  type LucideProps,
} from 'lucide-react';

const SPECS_CONFIG: Record<string, { style: string; icon: ReactElement<LucideProps> }> = {
  'Web': { style: 'bg-blue-600 border-blue-400 text-white', icon: <Globe size={13} /> },
  'Osint': { style: 'bg-orange-600 border-orange-400 text-white', icon: <Eye size={13} /> },
  'Pwn': { style: 'bg-red-600 border-red-400 text-white', icon: <Binary size={13} /> },
  'Crypto': { style: 'bg-purple-600 border-purple-400 text-white', icon: <Hash size={13} /> },
  'Reverse': { style: 'bg-emerald-600 border-emerald-400 text-white', icon: <Cpu size={13} /> },
  'Forensics': { style: 'bg-cyan-600 border-cyan-400 text-white', icon: <FileSearch size={13} /> },
  'Network': { style: 'bg-green-600 border-green-400 text-white', icon: <Network size={13} /> },
  'Blockchain': { style: 'bg-amber-500 border-amber-300 text-black', icon: <LinkIcon size={13} /> },
  'Mobile': { style: 'bg-pink-600 border-pink-400 text-white', icon: <Smartphone size={13} /> },
  'Cloud': { style: 'bg-sky-500 border-sky-300 text-white', icon: <Cloud size={13} /> },
  'Hardware': { style: 'bg-slate-700 border-slate-500 text-white', icon: <Hardware size={13} /> },
  'AI': { style: 'bg-indigo-600 border-indigo-400 text-white', icon: <Bot size={13} /> },
  'Misc': { style: 'bg-neutral-600 border-neutral-400 text-white', icon: <Circle size={9} fill="currentColor" /> },
};

const getSocialIcon = (platform: string) => {
  switch (platform) {
    case 'github': return <Github size={15} />;
    case 'linkedin': return <Linkedin size={15} />;
    case 'instagram': return <Instagram size={15} />;
    case 'twitter': return <Twitter size={15} />;
    case 'website': return <Globe size={15} />;
    default: return <Globe size={15} />;
  }
};

const SORTED_MEMBERS = [...MEMBERS].sort((a, b) => {
  const yearDiff = parseInt(a.joinedYear) - parseInt(b.joinedYear);
  if (yearDiff !== 0) return yearDiff;
  return a.id - b.id;
});

const SpecializationBadge = memo(({ spec, compact = false }: { spec: string; compact?: boolean }) => {
  const config = SPECS_CONFIG[spec] || SPECS_CONFIG['Misc'];
  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-lg border-b-2 shadow-lg uppercase font-black transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 ${
        compact
          ? 'px-2 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[11px]'
          : 'px-3.5 py-1.5 text-[11px] md:text-[12px]'
      } ${config.style}`}
    >
      <span className="drop-shadow-md shrink-0">{config.icon}</span>
      <span className="drop-shadow-md">{spec}</span>
    </div>
  );
});
SpecializationBadge.displayName = 'SpecializationBadge';

export default function TeamPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isSwitching, setIsSwitching] = useState(false);
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
    };
  }, []);

  const handleViewChange = (nextMode: 'grid' | 'list') => {
    if (nextMode === viewMode) return;
    if (switchTimerRef.current) clearTimeout(switchTimerRef.current);

    setIsSwitching(true);
    switchTimerRef.current = setTimeout(() => {
      setViewMode(nextMode);
      requestAnimationFrame(() => {
        setIsSwitching(false);
      });
    }, ANIMATION_CONFIG.VIEW_SWITCH_MS);
  };

  const isGrid = viewMode === 'grid';

  return (
    <main className="w-full text-white overflow-x-hidden font-mono selection:bg-orange-500/30">
      <Navigation />
      
      <section className="relative min-h-[260px] md:min-h-[460px] w-full flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12 md:pt-32 md:pb-20 text-center">
        <BackdropFX grid="hero" glow="warm" />

        <div className="absolute left-10 xl:left-20 top-1/2 -translate-y-1/2 hidden lg:block opacity-[0.05] pointer-events-none">
          <Users size={180} />
        </div>
        <div className="absolute right-10 xl:right-20 top-1/2 -translate-y-1/2 hidden lg:block opacity-[0.05] pointer-events-none">
          <ShieldCheck size={180} className="text-orange-500" />
        </div>
        
        <div className="relative z-10 space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
            The <span className="text-orange-500">Operators</span>
          </h1>
          <p className="text-xs md:text-xl text-orange-400 font-bold tracking-[0.2em] uppercase px-4">
            Our technical team and security enthusiasts
          </p>
        </div>
      </section>

      <section className="relative w-full py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-black/70 border-t border-white/10">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="flex items-end justify-between gap-4 mb-10 md:mb-16">
            <div className="space-y-3 text-left">
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
                Members
              </h2>
              <div className="h-[3px] w-20 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
            </div>

            <div className="inline-flex items-center p-1 rounded-xl bg-neutral-900/80 border border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => handleViewChange('grid')}
                aria-label="Grid View"
                title="Grid View"
                className={`p-2 rounded-lg transition-all duration-200 ${
                  isGrid
                    ? 'bg-orange-500 text-black shadow-[0_0_12px_rgba(249,115,22,0.35)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleViewChange('list')}
                aria-label="List View"
                title="List View"
                className={`p-2 rounded-lg transition-all duration-200 ${
                  !isGrid
                    ? 'bg-orange-500 text-black shadow-[0_0_12px_rgba(249,115,22,0.35)]'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          <div
            className={`transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
              isSwitching
                ? 'opacity-0 translate-y-1.5 scale-[0.99]'
                : 'opacity-100 translate-y-0 scale-100'
            } ${
              isGrid
                ? 'grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 md:gap-8'
                : 'flex flex-col gap-3.5 md:gap-4'
            }`}
          >
            {SORTED_MEMBERS.map((member) => {
              const lastSpec = member.specializations[member.specializations.length - 1];
              const specConfig = SPECS_CONFIG[lastSpec];
              const cleanSlogan = member.slogan?.trim();
              const hasSlogan = Boolean(cleanSlogan && cleanSlogan !== '-');

              return (
                <div
                  key={member.id}
                  className={`group relative bg-neutral-900/40 border border-white/10 rounded-2xl transition-colors duration-300 hover:border-orange-500/40 hover:bg-neutral-900/75 overflow-hidden ${
                    isGrid
                      ? 'p-4 sm:p-6 md:p-7 flex flex-col justify-between'
                      : 'p-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 lg:gap-5'
                  }`}
                >
                  {specConfig && (
                    <div
                      className={`absolute opacity-[0.03] group-hover:opacity-[0.1] group-hover:text-orange-500 transition-all duration-500 pointer-events-none group-hover:rotate-12 group-hover:scale-110 ${
                        isGrid ? '-bottom-4 -right-4 sm:-bottom-6 sm:-right-6' : '-bottom-8 -right-4'
                      }`}
                    >
                      {cloneElement(specConfig.icon, { size: isGrid ? 120 : 110 })}
                    </div>
                  )}

                  <div
                    className={`relative z-10 flex min-w-0 ${
                      isGrid
                        ? 'flex-col'
                        : 'flex-row items-center gap-3.5 sm:gap-5'
                    }`}
                  >
                    <div
                      className={`rounded-full bg-neutral-900 border-2 border-white/10 overflow-hidden shrink-0 group-hover:border-orange-500/60 transition-colors duration-300 ${
                        isGrid
                          ? 'w-14 h-14 sm:w-20 sm:h-20 mb-3.5 sm:mb-6'
                          : 'w-12 h-12 sm:w-16 sm:h-16'
                      }`}
                    >
                      <img 
                        src={member.avatarUrl} 
                        alt={member.nickname}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = '/image/avatar-default.png';
                        }}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    <div className={`min-w-0 flex-1 text-left ${isGrid ? 'space-y-2 sm:space-y-3' : 'space-y-1'}`}>
                      <div>
                        <h3
                          className={`font-black text-white tracking-tight group-hover:text-orange-500 transition-colors uppercase italic ${
                            isGrid
                              ? 'text-base sm:text-2xl md:text-3xl break-words leading-tight'
                              : 'text-base sm:text-2xl truncate'
                          }`}
                        >
                          {member.nickname}
                        </h3>
                        
                        <div className={`flex flex-wrap items-center gap-2 sm:gap-3 ${isGrid ? 'mt-1.5 sm:mt-2.5' : 'mt-1'}`}>
                          <div className="flex items-center gap-1">
                            <Calendar size={12} className="text-orange-500 shrink-0" />
                            <p className="text-[10px] sm:text-[11px] text-neutral-300 font-bold uppercase tracking-wider">
                              Est. {member.joinedYear}
                            </p>
                          </div>
                        </div>
                      </div>

                      {hasSlogan && (
                        <p className={`text-neutral-400 leading-relaxed ${isGrid ? 'text-[11px] sm:text-sm line-clamp-2 sm:line-clamp-none' : 'text-xs sm:text-sm line-clamp-1 sm:line-clamp-none'}`}>
                          &ldquo;{cleanSlogan}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>

                  <div
                    className={`relative z-10 flex flex-wrap items-center justify-between gap-2.5 shrink-0 ${
                      isGrid
                        ? 'pt-3.5 mt-4 sm:pt-5 sm:mt-6 border-t border-white/5'
                        : 'lg:justify-end gap-3 pt-2.5 lg:pt-0 border-t lg:border-t-0 border-white/5'
                    }`}
                  >
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {member.specializations.map((spec) => (
                        <SpecializationBadge key={spec} spec={spec} compact />
                      ))}
                    </div>

                    {member.socials.length > 0 && (
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        {member.socials.map((social, sIdx) => (
                          <a
                            key={sIdx}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.nickname} ${social.label}`}
                            className="p-1.5 sm:p-2 bg-neutral-900/90 border border-white/10 text-neutral-400 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/10 rounded-lg sm:rounded-xl transition-colors duration-200 active:scale-90"
                          >
                            {getSocialIcon(social.platform)}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}