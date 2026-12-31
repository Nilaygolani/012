import React, { useState } from 'react';
import {
  Mail, CheckCircle2, Instagram, Facebook, Youtube, Phone, MapPin, ArrowRight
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
        {/* International Maison Private Invitation Card */}
        <Reveal3D className="mb-10 sm:mb-14 max-w-5xl mx-auto">
          <Tilt3DStage maxTilt={2} scale={1.004} className="rounded-2xl">
            <div className="relative rounded-2xl p-6 sm:p-9 lg:px-12 lg:py-10 bg-gradient-to-br from-[#1B1613] via-[#14100E] to-[#0E0B09] border border-brand-gold/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_30px_70px_-15px_rgba(0,0,0,0.9)] overflow-hidden">
              {/* Subtle Inner Museum Frame Hairline */}
              <div className="hidden sm:block absolute inset-3 rounded-xl border border-brand-gold/15 pointer-events-none" />
              {/* Warm Champagne Spotlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/3 w-96 h-56 rounded-full bg-brand-gold/10 blur-3xl"
              />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
                {/* Left: Editorial House Invitation */}
                <div className="text-center lg:text-left max-w-md mx-auto lg:mx-0">
                  <div className="inline-flex items-center gap-2.5 mb-3">
                    <span className="hidden sm:inline-block w-6 h-[1px] bg-brand-gold/60" />
                    <NMMonogram className="w-4 h-4 text-brand-gold shrink-0" />
                    <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-gold whitespace-nowrap">
                      The Nailmores Circle
                    </span>
                    <span className="hidden sm:inline-block w-6 h-[1px] bg-brand-gold/60" />
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[34px] font-normal text-white leading-[1.15] tracking-tight">
                    Private invitations to <span className="italic font-light text-brand-gold">new drops.</span>
                  </h3>
                  <p className="text-xs sm:text-[13px] text-brand-sand/65 mt-2 font-light leading-relaxed">
                    Receive early atelier previews, limited-edition Jaipur releases, and private patron privileges.
                  </p>
                </div>

                {/* Right: Unified International Atelier Subscription Bar */}
                <div className="w-full lg:w-[440px] shrink-0">
                  {subscribed ? (
                    <div className="flex items-center justify-center lg:justify-start gap-3 bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 px-5 py-4 rounded-xl text-xs shadow-lg">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>
                        Welcome to <strong>The Nailmores Circle.</strong> Your private atelier access is confirmed.
                      </span>
                    </div>
                  ) : (
                    <form onSubmit={handleSubscribe} className="space-y-3">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center p-1.5 rounded-xl bg-white/[0.04] border border-brand-gold/30 focus-within:border-brand-gold focus-within:bg-white/[0.07] transition-all duration-300 shadow-[inset_0_1px_4px_rgba(0,0,0,0.45)]">
                        <div className="relative flex-1 flex items-center">
                          <Mail className="w-4 h-4 text-brand-gold/75 ml-3 shrink-0" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email address"
                            required
                            className="w-full bg-transparent px-3 py-2.5 text-xs sm:text-[13px] text-white placeholder-brand-sand/40 focus:outline-none tracking-wide"
                          />
                        </div>
                        <button
                          type="submit"
                          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C5A880] via-[#DFC49B] to-[#C5A880] hover:brightness-110 text-[#14100E] px-6 py-2.5 sm:py-3 rounded-lg text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] transition-all duration-300 shadow-[0_6px_20px_-4px_rgba(197,168,128,0.5)] shrink-0 mt-1.5 sm:mt-0"
                        >
                          <span>Subscribe</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-center lg:justify-between text-[9px] uppercase tracking-[0.24em] text-brand-sand/45 px-1">
                        <span>Early Access</span>
                        <span>&bull;</span>
                        <span>Private Lookbooks</span>
                        <span>&bull;</span>
                        <span>No Spam</span>
                      </div>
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
                aria-label="YouTube"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-brand-gold hover:bg-brand-gold hover:text-[#14100E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                aria-label="Pinterest"
                className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/15 hover:border-brand-gold hover:bg-brand-gold hover:text-[#14100E] flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M8.5 20l3.5-8.5" />
                  <path d="M10.7 14c.44 1.26 1.43 2 2.55 2c2.07 0 3.75-1.55 3.75-4a5 5 0 1 0-9.7 1.7" />
                </svg>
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
              <li>
                <a
                  href="https://araplhn.org/4/efa41ec470eac57ab70a77e08d403e3e"
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="hover:text-brand-gold hover:translate-x-1 transition-all inline-block text-left"
                >
                  Partner Deals (Sponsored)
                </a>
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
                <span>+91 8849460737</span>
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

        {/* Bottom Copyright Strip */}
        <div className="pt-6 flex items-center justify-center sm:justify-between text-[11px] text-brand-sand/65 text-center sm:text-left">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-white font-medium tracking-wider">nailmores</strong>. All rights reserved. Handcrafted in India.
          </div>
        </div>
      </div>
    </footer>
  );
}
