import React, { useState } from 'react';
import {
  Mail, CheckCircle2, Instagram, Facebook, Twitter, Phone, MapPin, ShieldCheck, ArrowRight, Sparkles
} from 'lucide-react';
import { eventBus, EVENTS } from '../../../core/eventBus/bus';
import Logo, { NMMonogram } from '../../../core/branding/Logo';
import { Reveal3D, Tilt3DStage } from '../../../core/ui/MotionPrimitives';

export default function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  const handleCategoryClick = (catName) => {
    eventBus.emit(EVENTS.BACK_TO_HOME);
    eventBus.emit(EVENTS.FILTER_CATEGORY, catName);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePatronCareClick = (tab) => {
    eventBus.emit(EVENTS.OPEN_PATRON_CARE, { tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#120F0D] text-white pt-10 sm:pt-14 pb-7 sm:pb-10 border-t border-brand-gold/30 relative overflow-hidden">
      {/* Balanced Studio Ambient Lighting (subtle top-center warm spotlight, no muddy red bleed) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 0%, rgba(197, 168, 128, 0.10) 0%, transparent 70%), radial-gradient(ellipse 40% 45% at 15% 100%, rgba(156, 65, 61, 0.10) 0%, transparent 75%)'
        }}
      />

      {/* Subtle Giant Monogram Architectural Watermark */}
      <div className="hidden lg:block absolute -right-12 -bottom-12 w-72 h-72 text-white/[0.025] pointer-events-none select-none">
        <NMMonogram className="w-full h-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3D Sculpted Private Circle Newsletter Salon */}
        <Reveal3D className="mb-10 sm:mb-12 max-w-4xl mx-auto">
          <Tilt3DStage maxTilt={2.5} scale={1.005} className="rounded-2xl sm:rounded-3xl">
            <div className="relative rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:px-10 bg-gradient-to-br from-[#1E1916]/95 via-[#181412]/95 to-[#120F0D]/95 backdrop-blur-2xl border border-brand-gold/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_26px_64px_-16px_rgba(0,0,0,0.85)]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 sm:gap-7">
                <div className="text-center lg:text-left max-w-md mx-auto lg:mx-0">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold mb-2">
                    <Sparkles className="w-3 h-3" />
                    <span>Join The Nailmores Circle</span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-3xl font-normal text-white leading-tight">
                    Be the First to Discover New Offers
                  </h3>
                  <p className="text-xs text-brand-sand/70 mt-1.5 font-light leading-relaxed">
                    Private invitations to Jaipur atelier drops, early previews, and bespoke member privileges.
                  </p>
                </div>

                <div className="w-full lg:w-auto lg:min-w-[360px]">
                  {subscribed ? (
                    <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-emerald-950/70 border border-emerald-500/40 text-emerald-200 px-5 py-3 rounded-2xl text-xs shadow-lg">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        You&apos;re in the <strong>Nailmores Circle!</strong> Stay tuned for exclusive atelier drops.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                      <div className="relative flex-1">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email address"
                          required
                          className="w-full bg-white/[0.06] border border-white/15 focus:border-brand-gold rounded-full pl-10 pr-4 py-3 text-xs text-white placeholder-brand-sand/45 focus:outline-none focus:ring-1 focus:ring-brand-gold/60 transition-all shadow-inner"
                        />
                        <Mail className="w-4 h-4 text-brand-gold/70 absolute left-3.5 top-3" />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C5A880] to-[#DFC49B] hover:brightness-110 text-[#14100E] px-6 py-3 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_8px_24px_-6px_rgba(197,168,128,0.55)] hover:-translate-y-0.5 shrink-0"
                      >
                        <span>Subscribe</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </Tilt3DStage>
        </Reveal3D>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 sm:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex flex-col items-start">
              <Logo size="sm" tone="light" showTagline={false} />
              <span className="text-[9px] tracking-[0.34em] uppercase text-brand-gold/90 font-sans font-medium mt-1.5">
                Maison Jaipur &middot; Haute Prêt
              </span>
            </div>

            <p className="text-xs text-brand-sand/70 leading-relaxed font-light max-w-sm">
              Handcrafted women&apos;s kurtis, tunics, matching pants, and everyday co-ords tailored in Jaipur from 100% breathable mulmul cotton.
            </p>

            <div className="flex items-center gap-2.5 pt-1 text-brand-sand/85">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-brand-gold hover:bg-brand-gold hover:text-[#14100E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-brand-gold hover:bg-brand-gold hover:text-[#14100E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-brand-gold hover:bg-brand-gold hover:text-[#14100E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Kurti Collections */}
          <div className="lg:col-span-2">
            <h5 className="font-serif text-xs uppercase tracking-[0.22em] text-brand-gold font-semibold mb-4 pb-1.5 border-b border-brand-gold/20 inline-block">
              Kurti Collections
            </h5>
            <ul className="space-y-2.5 text-xs text-brand-sand/75">
              <li><button onClick={() => handleCategoryClick('Short Kurtis')} className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left">Short Kurtis &amp; Tunics</button></li>
              <li><button onClick={() => handleCategoryClick('Long Kurtis')} className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left">Long A-Line Kurtis</button></li>
              <li><button onClick={() => handleCategoryClick('Kurti Sets')} className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left">3-Piece Kurti Sets</button></li>
              <li><button onClick={() => handleCategoryClick('Ethnic Bottoms')} className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left">Linen Pants &amp; Palazzos</button></li>
              <li><button onClick={() => handleCategoryClick('Co-ord Sets')} className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left">Matching Co-ord Sets</button></li>
            </ul>
          </div>

          {/* Patron Care */}
          <div className="lg:col-span-2">
            <h5 className="font-serif text-xs uppercase tracking-[0.22em] text-brand-gold font-semibold mb-4 pb-1.5 border-b border-brand-gold/20 inline-block">
              Patron Care
            </h5>
            <ul className="space-y-2.5 text-xs text-brand-sand/75">
              <li>
                <button
                  onClick={() => handlePatronCareClick('tracking')}
                  className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left"
                >
                  Live Order Tracking (AWB)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePatronCareClick('exchange')}
                  className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left"
                >
                  7-Day Sizing Exchange
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePatronCareClick('shipping')}
                  className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  onClick={() => handlePatronCareClick('sizing')}
                  className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left"
                >
                  Size Guide &amp; Fit Tips
                </button>
              </li>
            </ul>
          </div>

          {/* Atelier Contact */}
          <div className="lg:col-span-3">
            <h5 className="font-serif text-xs uppercase tracking-[0.22em] text-brand-gold font-semibold mb-4 pb-1.5 border-b border-brand-gold/20 inline-block">
              Atelier Contact
            </h5>
            <div className="space-y-3 text-xs text-brand-sand/75">
              <div className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-brand-gold" />
                </span>
                <span className="leading-relaxed">Sanganer Handblock Studio, Jaipur, Rajasthan 302029</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="w-3.5 h-3.5 text-brand-gold" />
                </span>
                <span>+91 7567540190</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5 text-brand-gold" />
                </span>
                <span>nailmores.in@gmail.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Verified Payment Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-brand-sand/65 gap-3 sm:gap-4 text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-white font-medium tracking-wider">nailmores</strong>. All rights reserved. Handcrafted in India.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px]">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-emerald-300 font-medium">
              <ShieldCheck className="w-3 h-3" />
              <span>Razorpay Secure</span>
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-sand/85">UPI</span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-sand/85">Cards</span>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-brand-sand/85">NetBanking</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
