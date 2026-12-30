import React from 'react';

export default function Logo({ size = 'md', className = '', showTagline = false }) {
  const sizeClasses = {
    sm: 'text-lg sm:text-xl tracking-[0.18em] sm:tracking-[0.22em]',
    md: 'text-lg sm:text-2xl md:text-3xl tracking-[0.16em] sm:tracking-[0.22em] md:tracking-[0.24em]',
    lg: 'text-2xl sm:text-3xl md:text-4xl tracking-[0.2em] sm:tracking-[0.26em] md:tracking-[0.28em]'
  };

  return (
    <div className={`inline-flex flex-col items-center select-none cursor-pointer group ${className}`}>
      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {/* Brand Royal Seal Emblem */}
        <img
          src="/logo-icon.svg?v=2"
          alt="nailmores emblem"
          className="w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 object-contain group-hover:scale-105 transition-transform duration-300 shrink-0"
        />
        
        {/* Brand Couture Name */}
        <span className={`font-serif uppercase font-normal text-brand-dark ${sizeClasses[size] || sizeClasses.md}`}>
          nailmores
        </span>
      </div>
      {showTagline && (
        <span className="hidden sm:block text-[9px] tracking-[0.38em] uppercase text-brand-muted font-sans font-medium mt-1">
          Couture &middot; Artisanal &middot; Atelier
        </span>
      )}
    </div>
  );
}
