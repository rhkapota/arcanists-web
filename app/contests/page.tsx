'use client';

import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BackdropFX } from '@/components/BackdropFX';
import { 
  Trophy, 
  ChevronRight, 
  Calendar,
  ExternalLink,
  Flag,
  Swords,
  Shield,
  Puzzle,
  Bug,
  Layers,
} from 'lucide-react';

const CONTESTS_LIST = [
  {
    sortDate: '2026-11-27',
    year: '2026',
    month: 'Nov 27',
    event: 'RedReaper CTF',
    result: '14 Flags Captured',
    resultType: 'flag',
    link: 'https://ctftime.org/event/3502'
  },
  {
    sortDate: '2026-10-29',
    year: '2026',
    month: 'Oct 29 – Nov 01',
    event: 'Operation Cymbal: Cold Room',
    result: '18 Flags Captured',
    resultType: 'flag',
    link: 'https://ctf.hackthebox.com/event/details/operation-cymbal-cold-room-3631'
  },
  {
    sortDate: '2026-03-09',
    year: '2026',
    month: 'Mar 9 – Mar 20',
    event: 'picoCTF 2026',
    result: '69 Flags Captured',
    resultType: 'flag',
    link: 'https://learn.cylabacademy.org/events/79'
  },
  {
    sortDate: '2026-01-23',
    year: '2026',
    month: 'Jan 23',
    event: 'SIBER PENTEST 2026',
    result: '7 Vulns Found',
    resultType: 'vuln',
    link: 'https://drive.google.com/file/d/1lZDjfzmUH5QfWhdj-R5yCDlIhBNvTjpt/view'
  },
  {
    sortDate: '2025-12-19',
    year: '2025',
    month: 'Dec 19 – Dec 22',
    event: 'University CTF 2025',
    result: '31 Flags Captured',
    resultType: 'flag',
    link: 'https://ctf.hackthebox.com/event/details/university-ctf-2025-tinsel-trouble-2993'
  },
];

const SORTED_CONTESTS = [...CONTESTS_LIST].sort((a, b) =>
  b.sortDate.localeCompare(a.sortDate)
);

export default function ContestsPage() {
  return (
    <main className="w-full text-white overflow-x-hidden font-mono selection:bg-orange-500/30">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[260px] md:min-h-[460px] w-full flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-12 md:pt-32 md:pb-20 text-center">
        <BackdropFX grid="hero" glow="warm" />

        {/* Side Icons */}
        <div className="absolute left-10 xl:left-20 top-1/2 -translate-y-1/2 hidden lg:block opacity-[0.05] pointer-events-none">
          <Trophy size={180} className="text-white" />
        </div>
        <div className="absolute right-10 xl:right-20 top-1/2 -translate-y-1/2 hidden lg:block opacity-[0.05] pointer-events-none">
          <Flag size={180} className="text-orange-500" />
        </div>

        <div className="relative z-10 space-y-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
            Security <span className="text-orange-500">Journey</span>
          </h1>
          <p className="text-xs md:text-xl text-orange-400 font-bold tracking-[0.2em] uppercase px-4">
            Our journey through national and international challenges
          </p>
        </div>
      </section>

      {/* Contest Timeline Section */}
      <section className="relative w-full py-16 md:py-24 px-4 sm:px-6 md:px-12 bg-black/70 border-t border-white/10">
        <div className="max-w-7xl mx-auto relative z-10">
          
          <div className="mb-12 md:mb-16 space-y-3 text-left">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              Contests
            </h2>
            <div className="h-[3px] w-20 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
          </div>

          {/* Timeline Wrapper */}
          <div className="relative md:pl-8 md:border-l md:border-white/10 space-y-4 md:space-y-5">
            {SORTED_CONTESTS.map((contest) => {
              const ResultIcon = contest.resultType === 'vuln' ? Bug : Flag;

              return (
                <a
                  key={contest.event}
                  href={contest.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block bg-neutral-900/40 border border-white/10 rounded-2xl p-5 md:p-7 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-orange-500/40 hover:bg-neutral-900/75 hover:shadow-[0_12px_32px_-12px_rgba(249,115,22,0.2)]"
                >
                  {/* Timeline Node Dot (Desktop) */}
                  <span
                    className="hidden md:block absolute -left-[37px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-neutral-800 border-2 border-neutral-600 group-hover:bg-orange-500 group-hover:border-orange-300 group-hover:shadow-[0_0_10px_rgba(249,115,22,0.8)] transition-all duration-300"
                    aria-hidden="true"
                  />

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
                    
                    {/* LEFT: Icon + Meta + Event Name */}
                    <div className="flex gap-4 md:gap-5 items-start sm:items-center min-w-0">

                      <div className="space-y-2 min-w-0 text-left">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 text-[10px] md:text-[11px] font-bold uppercase tracking-wider text-neutral-300">
                            <Calendar size={11} className="text-orange-500 shrink-0" />
                            {contest.month}, {contest.year}
                          </span>
                        </div>

                        <h3 className="text-base sm:text-lg md:text-2xl font-black text-white group-hover:text-orange-500 transition-colors flex items-center gap-2 tracking-tight">
                          <span className="truncate">{contest.event}</span>
                          <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0 text-neutral-500 opacity-60 group-hover:opacity-100 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                        </h3>
                      </div>
                    </div>

                    {/* RIGHT: Result & Arrow */}
                    <div className="flex items-center justify-between lg:justify-end gap-5 border-t border-white/5 lg:border-none pt-3.5 lg:pt-0 shrink-0">
                      <div className="flex lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-2 lg:gap-1">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-500 font-bold">
                          Result
                        </span>
                        <p className="text-xs sm:text-sm md:text-lg font-black text-white flex items-center gap-2 group-hover:text-orange-400 transition-colors">
                          <ResultIcon className={`w-4 h-4 shrink-0 text-orange-500`} />
                          <span>{contest.result}</span>
                        </p>
                      </div>

                      <ChevronRight className="w-5 h-5 text-neutral-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all shrink-0" />
                    </div>

                  </div>
                </a>
              );
            })}
          </div>

        </div>
      </section>
      
      <Footer />
    </main>
  );
}