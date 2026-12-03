'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ANIMATION_CONFIG, Z_INDEX } from '@/lib/constants';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Members', href: '/members' },
  { label: 'Contests', href: '/contests' },
  { label: 'Contacts', href: '/contacts' },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > ANIMATION_CONFIG.SCROLL_THRESHOLD_PX);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 bg-black/60 backdrop-blur-xs md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden="true"
        style={{ zIndex: Z_INDEX.NAVBAR_BACKDROP }}
      />

      <nav 
        className={`fixed top-0 w-full transition-all duration-300 [transform:translateZ(0)] ${
          scrolled || isOpen
            ? 'bg-black/95 backdrop-blur-md border-b border-white/10 py-1.5 md:py-3' 
            : 'bg-transparent border-b border-transparent py-2 md:py-4'
        }`}
        style={{ zIndex: Z_INDEX.NAVBAR }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          <a 
            href="/" 
            className="flex items-center gap-2 transition-all duration-300 ease-out hover:scale-105 hover:drop-shadow-[0_0_12px_rgba(249,115,22,0.4)] active:scale-95 -mb-2 md:mb-0 md:-my-1"
          >
            <img 
              src="/favicon.ico" 
              alt="Arcanists Icon" 
              className="w-16 h-16 md:w-20 md:h-20"
              loading="eager"
            />
          </a>

          <div className="hidden md:flex items-center gap-10">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1.5 terminal-text text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 hover:text-orange-500 transition-all duration-300 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.5)] after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-orange-500 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300 after:ease-out"
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden relative w-9 h-9 flex items-center justify-center text-orange-500 rounded-lg active:bg-orange-500/10 active:scale-90 transition-all duration-200"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <Menu 
              size={24} 
              className={`absolute transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'opacity-0 rotate-90 scale-50' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <X 
              size={24} 
              className={`absolute transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-50'
              }`}
            />
          </button>
        </div>

        <div 
          className={`absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 md:hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isOpen 
              ? 'opacity-100 translate-y-0 visible pointer-events-auto' 
              : 'opacity-0 -translate-y-3 invisible pointer-events-none'
          }`}
        >
          <div className="px-8 py-7 flex flex-col gap-5">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                style={{ transitionDelay: isOpen ? `${idx * 55}ms` : '0ms' }}
                className={`py-1 terminal-text text-xs font-bold uppercase tracking-[0.3em] text-neutral-400 hover:text-orange-500 active:text-orange-500 active:translate-x-1.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}