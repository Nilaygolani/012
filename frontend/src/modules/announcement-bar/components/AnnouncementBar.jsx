import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const MESSAGES = [
  { text: "Complimentary Pan-India Express Delivery on orders above ₹999", code: "FREESHIP" },
  { text: "Privé Atelier Drop: The Festive Anarkali & Mulmul Symphony", link: "#catalog" },
  { text: "Welcome Privilege: 15% Savings on Your Maiden Purchase", code: "NAIL15" },
  { text: "Instant 100% Encrypted Checkout — UPI, Cards & NetBanking (COD Disabled)", badge: "Zero Fees" }
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  if (!visible) return null;

  const current = MESSAGES[index];

  return (
    <div className="bg-[#181412] text-white text-[10px] sm:text-[11px] py-1.5 sm:py-2 px-2.5 sm:px-4 relative border-b border-brand-gold/20 select-none overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/10 via-transparent to-brand-gold/10 pointer-events-none" />
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1 sm:gap-2 relative z-10">
        {/* Left Status */}
        <div className="hidden lg:flex items-center gap-2 text-brand-sand/75 tracking-[0.22em] text-[9.5px] uppercase shrink-0 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.8)]"></span>
          <span>Atelier Open &bull; 24H Dispatch</span>
        </div>

        {/* Center Live Message */}
        <div className="flex-1 flex items-center justify-center text-center px-1 sm:px-4 min-w-0">
          <div key={index} className="inline-flex items-center gap-1.5 sm:gap-2 font-light tracking-wide animate-fadeIn max-w-full">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
            <span className="text-brand-sand/95 truncate sm:text-clip text-[10px] sm:text-[11px]">{current.text}</span>
            {current.code && (
              <span className="bg-white/10 text-brand-gold px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-mono tracking-wider border border-brand-gold/35 shrink-0 shadow-inner">
                {current.code}
              </span>
            )}
            {current.badge && (
              <span className="bg-brand-primary/40 text-brand-sand px-2 py-0.5 rounded-full text-[9px] uppercase tracking-wider border border-white/15 shrink-0">
                {current.badge}
              </span>
            )}
          </div>
        </div>

        {/* Right Dismiss */}
        <div className="flex items-center shrink-0">
          <button
            onClick={() => setVisible(false)}
            className="text-brand-sand/60 hover:text-white p-1 transition-colors rounded-full hover:bg-white/10"
            title="Dismiss announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
