import React, { useId } from 'react';

/**
 * Architectural interlocking NM monogram matching brand mark.
 * Uses unique SVG mask IDs per instance for clean over/under weave gaps on any surface.
 */
export function NMMonogram({ className = 'w-8 h-8' }) {
  const uid = useId().replace(/:/g, '');
  const maskBar2 = `nm-bar2-${uid}`;
  const maskBar3 = `nm-bar3-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <mask id={maskBar2}>
          <rect width="200" height="200" fill="white" />
          <line x1="38" y1="49" x2="137" y2="164" stroke="black" strokeWidth="24" />
        </mask>
        <mask id={maskBar3}>
          <rect width="200" height="200" fill="white" />
          <line x1="110" y1="101" x2="164" y2="47" stroke="black" strokeWidth="23" />
        </mask>
      </defs>
      <path fill="currentColor" mask={`url(#${maskBar2})`} d="M62,30 L71,40.5 V174 H62 Z" />
      <path fill="currentColor" mask={`url(#${maskBar3})`} d="M126,30 H135 V174 L126,163.5 Z" />
      <path fill="currentColor" d="M40,42 L135,152.5 V174 L49,74 V160 H40 Z" />
      <path fill="currentColor" d="M62,30 L113,89.5 L162,40.5 V160 H153 V62.5 L113,102.5 L62,43.5 Z" />
    </svg>
  );
}

export default function Logo({ size = 'md', className = '', showTagline = false, tone = 'dark' }) {
  const sizeClasses = {
    sm: 'text-lg sm:text-xl tracking-[0.2em] sm:tracking-[0.24em]',
    md: 'text-lg sm:text-2xl md:text-[26px] tracking-[0.18em] sm:tracking-[0.24em] md:tracking-[0.26em]',
    lg: 'text-2xl sm:text-3xl md:text-4xl tracking-[0.22em] sm:tracking-[0.28em]'
  };

  const iconSizes = {
    sm: 'w-7 h-7 sm:w-8 sm:h-8',
    md: 'w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10',
    lg: 'w-9 h-9 sm:w-11 sm:h-11'
  };

  const isLight = tone === 'light';

  return (
    <div className={`inline-flex flex-col items-center select-none cursor-pointer group ${className}`}>
      <div className="flex items-center gap-2 sm:gap-2.5">
        <div
          className={`relative flex items-center justify-center transition-transform duration-500 group-hover:scale-105 shrink-0 ${
            iconSizes[size] || iconSizes.md
          } ${isLight ? 'text-brand-sand' : 'text-[#221814]'}`}
        >
          <NMMonogram className="w-full h-full drop-shadow-[0_2px_6px_rgba(34,24,20,0.12)]" />
        </div>

        <span
          className={`font-serif uppercase font-normal leading-none transition-colors duration-300 ${
            sizeClasses[size] || sizeClasses.md
          } ${isLight ? 'text-white' : 'text-brand-dark group-hover:text-brand-primary'}`}
        >
          nailmores
        </span>
      </div>
      {showTagline && (
        <span
          className={`hidden sm:block text-[8.5px] tracking-[0.42em] uppercase font-sans font-medium mt-1 ${
            isLight ? 'text-brand-gold/90' : 'text-brand-muted'
          }`}
        >
          Maison Jaipur &middot; Haute Prêt
        </span>
      )}
    </div>
  );
}
