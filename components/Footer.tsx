'use client';

import { Mail, ArrowRight, Instagram, Linkedin } from 'lucide-react';
import { BackdropFX } from '@/components/BackdropFX';

const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Members', href: '/members' },
  { label: 'Contests', href: '/contests' },
];

const SOCIAL_LINKS = [
  {
    icon: <Mail className="w-4 h-4 shrink-0" />,
    label: 'arcanists.umy@gmail.com',
    href: 'mailto:arcanists.umy@gmail.com',
  },
  {
    icon: <Linkedin className="w-4 h-4 shrink-0" />,
    label: 'Arcanists',
    href: 'https://www.linkedin.com/company/arcanists',
  },
  {
    icon: <Instagram className="w-4 h-4 shrink-0" />,
    label: '@arcanists.umy',
    href: 'https://www.instagram.com/arcanists.umy',
  },
];

export function Footer() {
  return (
    <footer className="relative w-full bg-black/90 border-t border-white/10 pt-14 pb-10 md:pt-20 md:pb-12 px-6 md:px-12 overflow-hidden font-mono [transform:translateZ(0)]">
      {/* Background Grid */}
      <BackdropFX grid="footer" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 md:pb-16">
          
          <div className="md:col-span-6 space-y-4 flex flex-col items-start">
            <a href="/" className="inline-block group active:scale-95 transition-transform">
              <img 
                src="/banner-text.png" 
                alt="Arcanists" 
                loading="lazy"
                className="w-44 md:w-52 h-auto transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
              Learn together. Break together. Secure together.
            </p>
          </div>

          {/* Navigation & Connect */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:col-span-6">
            
            {/* Navigation */}
            <div className="hidden md:block space-y-4">
              <h4 className="terminal-text text-[11px] md:text-xs uppercase tracking-[0.25em] text-white font-bold">
                Navigation
              </h4>
              <ul className="space-y-3 terminal-text text-xs uppercase tracking-widest">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a 
                      href={link.href} 
                      className="text-neutral-400 hover:text-orange-500 transition-all duration-300 flex items-center group"
                    >
                      <div className="w-0 group-hover:w-5 overflow-hidden transition-all duration-300 ease-in-out flex items-center">
                        <ArrowRight 
                          size={14} 
                          className="text-orange-500 min-w-[14px] -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out" 
                        />
                      </div>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                        {link.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="space-y-4">
              <h4 className="terminal-text text-[11px] md:text-xs uppercase tracking-[0.25em] text-white font-bold">
                Connect
              </h4>
              <ul className="space-y-3 text-xs tracking-wide">
                {SOCIAL_LINKS.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-neutral-400 hover:text-orange-500 transition-colors duration-200 group"
                    >
                      <span className="text-neutral-500 group-hover:text-orange-500 transition-colors duration-200">
                        {social.icon}
                      </span>
                      <span className="break-all">{social.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-[11px] md:text-xs text-neutral-500">
          <span>&copy; 2026 Arcanists. All rights reserved.</span>
          <span className="terminal-text text-[10px] md:text-[11px] uppercase tracking-widest text-neutral-600">
            Built by Arcanists Team
          </span>
        </div>

      </div>
    </footer>
  );
}