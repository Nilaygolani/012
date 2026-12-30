import React from 'react';
import { Truck, RefreshCw, Sparkles, ShieldCheck } from 'lucide-react';
import { Reveal3D } from '../../../core/ui/MotionPrimitives';

const PERKS = [
  {
    icon: Truck,
    title: '100% Free Express Delivery',
    desc: 'Free delivery on all items with real-time AWB courier tracking'
  },
  {
    icon: RefreshCw,
    title: '7-Day Seamless Exchange',
    desc: 'Complimentary doorstep sizing & silhouette exchange'
  },
  {
    icon: Sparkles,
    title: 'Pure Jaipur Mulmul',
    desc: 'Handblock carved wooden printing & skin-friendly dyes'
  },
  {
    icon: ShieldCheck,
    title: '100% Secure Checkout',
    desc: 'Instant encrypted online payments via UPI, Cards & NetBanking'
  }
];

export default function TrustBadges() {
  return (
    <section className="py-10 sm:py-16 bg-brand-sand/35 border-y border-brand-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {PERKS.map((p, idx) => {
            const Icon = p.icon;
            return (
              <Reveal3D key={idx} delay={idx * 60}>
                <div className="h-full flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-2.5 sm:gap-3.5 p-3.5 sm:p-5 rounded-2xl atelier-card-3d border border-white group hover:-translate-y-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-brand-bg border border-brand-gold/40 flex items-center justify-center text-brand-primary shrink-0 shadow-sm group-hover:bg-brand-dark group-hover:text-brand-gold group-hover:scale-110 transition-all duration-300">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.6]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-xs sm:text-base font-semibold text-brand-dark mb-0.5">
                      {p.title}
                    </h4>
                    <p className="text-[10px] sm:text-[11px] text-brand-muted font-light leading-snug">
                      {p.desc}
                    </p>
                  </div>
                </div>
              </Reveal3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
