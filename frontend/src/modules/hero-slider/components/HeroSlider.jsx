import React, { useState, useEffect } from 'react';
import { ArrowRight, Star, ShieldCheck, Sparkles, Layers, X, ExternalLink } from 'lucide-react';
import { eventBus, EVENTS } from '../../../core/eventBus/bus';
import { Tilt3DStage } from '../../../core/ui/MotionPrimitives';

// Optional destination URL if you want clicking the FRIYO banner to open an external website
const SPONSOR_AD_URL = '';

export default function HeroSlider() {
  const [activeTab, setActiveTab] = useState(0);
  const [showSponsorAd, setShowSponsorAd] = useState(true);
  const [sponsorClosing, setSponsorClosing] = useState(false);
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);

  const dismissSponsorAd = () => {
    if (sponsorClosing || !showSponsorAd) return;
    setSponsorClosing(true);
    setTimeout(() => setShowSponsorAd(false), 450);
  };

  // Auto-hide partner banner after 8 seconds (unless user opened its preview modal)
  useEffect(() => {
    if (!showSponsorAd || sponsorModalOpen) return;
    const timer = setTimeout(() => {
      dismissSponsorAd();
    }, 8000);
    return () => clearTimeout(timer);
  }, [showSponsorAd, sponsorModalOpen]);

  const handleSponsorClick = () => {
    if (SPONSOR_AD_URL) {
      window.open(SPONSOR_AD_URL, '_blank', 'noopener,noreferrer');
    } else {
      setSponsorModalOpen(true);
    }
  };

  const heroDrops = [
    {
      title: "White Floral Mulmul Co-Ord Symphony",
      subtitle: "Jaipur Atelier • New Arrival Drop",
      edition: "Edition 01",
      description: "Pure white cotton mulmul co-ord silhouette hand-printed with delicate floral motifs, modern square neckline, and flattering side drawstring tie-ups. Includes matching wide-leg palazzos.",
      cta: "Shop Co-Ord Set",
      badge: "New Arrival Drop",
      featuredProduct: {
        id: "prod-1794568830962",
        name: "White Floral Cotton Co-Ord Set",
        price: 449,
        rating: 5.0,
        image: "https://images.meesho.com/images/products/1096061321/8kuz6_512.avif?width=512"
      },
      heroImage: "https://images.meesho.com/images/products/1096061321/8kuz6_512.avif?width=512"
    },
    {
      title: "Pink Sequins Embroidered Flared Gown",
      subtitle: "Celebration Privé • Spring Festive Drop",
      edition: "Edition 02",
      description: "Floor-length flared gown kurti crafted in delicate faux georgette accented with multithreaded floral Resham and glistening micro-sequin embroidery.",
      cta: "View Gown Kurti",
      badge: "Festive Bestseller",
      featuredProduct: {
        id: "prod-001",
        name: "Pink Georgette Embroidered Flared Gown",
        price: 649,
        rating: 4.9,
        image: "https://images.meesho.com/images/products/312631324/xsuvb_512.avif?width=512"
      },
      heroImage: "https://images.meesho.com/images/products/312631324/xsuvb_512.avif?width=512"
    }
  ];

  const current = heroDrops[activeTab];

  const marqueeItems = [
    'Maison Nailmores Jaipur',
    '100% Pure Mulmul Cotton',
    'Artisanal Handblock Silhouettes',
    'Architectural Tailoring',
    'Pan-India Express Dispatch',
    'Couture Everyday Essentials'
  ];

  return (
    <section className="relative overflow-hidden pt-5 pb-0 sm:pt-8 lg:pt-12 border-b border-brand-border/60">
      {/* Subtle Architectural Atelier Grid & 3D Studio Ambient Orbs */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(197,168,128,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(197,168,128,0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />
      <div className="absolute -top-24 left-1/4 w-[420px] h-[420px] bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-12 w-[380px] h-[380px] bg-brand-gold/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-12 sm:pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          
          {/* Left: Interactive Pop-Up Ad + International Haute Editorial Typography & CTAs */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 animate-fadeIn">

            {/* Workable 3D Pop-Up & Glowing Partner Spotlight Banner (Auto-hides in 8s or via Top-Left Close) */}
            {showSponsorAd && (
              <div
                className={`transition-all duration-500 ease-out origin-top ${
                  sponsorClosing
                    ? 'opacity-0 scale-95 -translate-y-2 max-h-0 overflow-hidden !m-0'
                    : 'opacity-100 scale-100 max-h-56 animate-popup-3d'
                }`}
              >
                <Tilt3DStage maxTilt={5} scale={1.015} className="rounded-xl sm:rounded-2xl">
                  <div
                    onClick={handleSponsorClick}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleSponsorClick();
                    }}
                    className="relative group rounded-xl sm:rounded-2xl overflow-hidden border border-brand-gold/60 bg-[#FAF4EB] cursor-pointer animate-ad-glow select-none"
                    title="Click to explore FRIYO Premium Premixes"
                  >
                    {/* Close (X) Button on the Top-Left Side */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        dismissSponsorAd();
                      }}
                      aria-label="Close advertisement"
                      title="Close ad"
                      className="absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-30 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#181412]/85 hover:bg-brand-primary text-white border border-brand-gold/60 flex items-center justify-center shadow-lg backdrop-blur-md transition-all duration-200 hover:scale-110 active:scale-95"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    {/* Micro Sponsored Badge on Top-Right */}
                    <span className="absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-30 px-2 py-0.5 rounded-full bg-[#181412]/70 text-brand-gold text-[8px] sm:text-[9px] font-bold uppercase tracking-widest backdrop-blur-md border border-brand-gold/30 pointer-events-none">
                      Featured Ad
                    </span>

                    {/* Banner Image (trimmed clean inside frame) */}
                    <div className="relative w-full aspect-[16/4.2] overflow-hidden">
                      <img
                        src="/friyo-ad.jpg"
                        alt="FRIYO Premium Premixes — Cake, Brownie, Waffle, Softy"
                        className="w-full h-full object-cover object-center scale-[1.095] group-hover:scale-[1.12] transition-transform duration-700 ease-out"
                      />

                      {/* Specular Light Shimmer Sweep */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-shimmer-sweep"
                      />
                    </div>

                    {/* Subtle 8-second Auto-Hide Gold Progress Strip */}
                    {!sponsorModalOpen && (
                      <div className="h-[2.5px] w-full bg-brand-dark/15 overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-r from-brand-gold via-brand-primary to-brand-gold animate-ad-timer" />
                      </div>
                    )}
                  </div>
                </Tilt3DStage>
              </div>
            )}

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-card text-brand-dark">
              <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.26em] font-semibold">
                {current.badge}
              </span>
              <span className="text-brand-gold font-serif italic text-xs">&mdash; Privé Atelier</span>
            </div>

            <div className="space-y-2">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-brand-muted font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                <span>{current.subtitle}</span>
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-normal leading-[1.06] tracking-tight text-brand-dark">
                Grace woven into <span className="italic font-light text-brand-primary">modern poetry.</span>
              </h1>
            </div>

            <p className="text-xs sm:text-base text-brand-muted leading-relaxed font-light max-w-lg">
              {current.description}
            </p>

            {/* 3D Tactile CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href="#catalog"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-dark hover:bg-brand-primary text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 terracotta-glow hover:-translate-y-0.5 group text-center"
              >
                <span>{current.cta}</span>
                <ArrowRight className="w-4 h-4 text-brand-gold group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#lookbook"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 rounded-full glass-card hover:bg-white text-brand-dark text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 text-center"
              >
                <Layers className="w-3.5 h-3.5 text-brand-primary" />
                <span>Runway Lookbook</span>
              </a>
            </div>

            {/* Social Proof Bar */}
            <div className="pt-4 sm:pt-5 flex flex-wrap items-center gap-3 sm:gap-6 border-t border-brand-border/70 text-[10px] sm:text-[11px]">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-brand-dark">4.9/5</span>
                <span className="text-[10px] sm:text-[11px] text-brand-muted">(2,400+ verified patrons)</span>
              </div>
              <span className="hidden sm:inline w-1 h-1 rounded-full bg-brand-gold"></span>
              <div className="flex items-center gap-1.5 text-brand-dark/80 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Pure Jaipur Mulmul & Silk</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3D Tilted Gallery Stage with Studio Depth */}
          <div className="lg:col-span-6 relative mt-2 lg:mt-0">
            {/* Soft 3D Ambient Halo Ring Behind Sculpture Frame */}
            <div className="hidden sm:block absolute -inset-4 rounded-[36px] border border-brand-gold/30 pointer-events-none transform rotate-2" />
            <div className="hidden sm:block absolute -inset-2 rounded-[32px] border border-brand-primary/15 pointer-events-none transform -rotate-1" />

            <Tilt3DStage maxTilt={6} scale={1.01} className="rounded-2xl sm:rounded-[30px]">
              <div className="relative aspect-[4/5] sm:aspect-[3/4] rounded-2xl sm:rounded-[30px] overflow-hidden photo-studio-frame border-2 sm:border-[5px] border-white bg-brand-sand/40">
                <img
                  key={current.heroImage}
                  src={current.heroImage}
                  alt={current.title}
                  className="w-full h-full object-cover object-top transition-transform duration-1000 ease-out hover:scale-105 animate-fadeIn"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161311]/75 via-transparent to-black/10 pointer-events-none" />

                {/* Top Left Edition Floating Stamp */}
                <div className="absolute top-3 left-3 sm:top-5 sm:left-5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-white text-[9px] sm:text-[10px] uppercase tracking-[0.22em] font-semibold">
                  {current.edition} &bull; 3D Studio View
                </div>

                {/* Bottom Caption Overlay (Desktop) */}
                <div className="hidden sm:block absolute bottom-7 left-7 right-7 text-white pointer-events-none">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-bold">
                    {current.subtitle}
                  </span>
                  <h3 className="font-serif text-2xl font-normal leading-snug mt-1 drop-shadow-md">
                    {current.title}
                  </h3>
                </div>
              </div>
            </Tilt3DStage>

            {/* Realistic Studio Floor Shadow Under 3D Stage */}
            <div className="hidden sm:block mx-auto w-4/5 h-6 -mt-2 rounded-full bg-brand-dark/20 blur-xl pointer-events-none" />

            {/* Floating 3D Glassmorphic Featured Product Card */}
            <div
              className="absolute left-2.5 bottom-2.5 sm:-bottom-6 sm:-left-8 glass-card p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl flex items-center gap-2.5 sm:gap-3.5 max-w-[calc(100%-1.25rem)] sm:max-w-xs animate-float-slow hover:scale-105 transition-transform cursor-pointer z-30"
              onClick={() => {
                eventBus.emit(EVENTS.VIEW_PRODUCT_DETAIL, current.featuredProduct.id);
              }}
            >
              <div className="relative shrink-0">
                <img
                  src={current.featuredProduct.image}
                  alt={current.featuredProduct.name}
                  className="w-11 h-14 sm:w-14 sm:h-16 object-cover rounded-lg sm:rounded-xl bg-brand-sand shadow-md border border-white"
                />
              </div>
              <div className="text-xs min-w-0 flex-1">
                <div className="flex items-center gap-1 text-amber-500 text-[9px] sm:text-[10px] font-bold">
                  <Star className="w-3 h-3 fill-current shrink-0" />
                  <span className="truncate">{current.featuredProduct.rating} Signature Drop</span>
                </div>
                <h5 className="font-serif font-medium text-brand-dark truncate mt-0.5 text-xs sm:text-sm">
                  {current.featuredProduct.name}
                </h5>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-xs sm:text-sm font-bold text-brand-primary font-sans">
                    ₹{current.featuredProduct.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider font-semibold text-brand-dark/70">
                    Inspect &rarr;
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Switch Tabs */}
            <div className="absolute top-3 right-3 sm:top-5 sm:right-5 flex gap-1.5 glass-card p-1 sm:p-1.5 rounded-full z-30">
              {heroDrops.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  className={`h-1.5 sm:h-2 transition-all rounded-full ${
                    i === activeTab ? 'w-5 sm:w-6 bg-brand-primary' : 'w-1.5 sm:w-2 bg-brand-dark/30 hover:bg-brand-dark/60'
                  }`}
                  aria-label={`Switch to drop ${i + 1}`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Sponsor Spotlight Modal when user clicks FRIYO banner */}
      {sponsorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fadeIn">
          <div className="absolute inset-0" onClick={() => setSponsorModalOpen(false)} />
          <div className="relative z-10 w-full max-w-xl glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl border border-brand-gold/50 animate-popup-3d">
            <button
              type="button"
              onClick={() => setSponsorModalOpen(false)}
              aria-label="Close spotlight"
              className="absolute top-3 left-3 z-20 w-8 h-8 rounded-full bg-[#181412] hover:bg-brand-primary text-white border border-brand-gold/50 flex items-center justify-center shadow-lg transition-transform hover:scale-110"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="rounded-xl overflow-hidden border border-brand-gold/40 mb-4">
              <img
                src="/friyo-ad.jpg"
                alt="FRIYO Premium Premixes"
                className="w-full h-auto object-cover scale-[1.04]"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-brand-primary">
                  Featured Partner Spotlight
                </span>
                <h4 className="font-serif text-xl sm:text-2xl text-brand-dark">
                  FRIYO — Premium Dessert Premixes
                </h4>
                <p className="text-xs text-brand-muted mt-0.5">
                  Cake &bull; Brownie &bull; Waffle &bull; Softy Mixes
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSponsorModalOpen(false);
                  dismissSponsorAd();
                }}
                className="inline-flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-primary text-white px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors shrink-0"
              >
                <span>Back to Store</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-gold" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* International Couture Marquee Strip */}
      <div className="bg-[#181412] text-brand-sand/90 py-2.5 sm:py-3 border-t border-brand-gold/20 overflow-hidden select-none">
        <div className="animate-marquee items-center gap-8 sm:gap-12 text-[9px] sm:text-[10px] uppercase tracking-[0.28em] font-medium">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8 sm:gap-12 whitespace-nowrap">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rotate-45 bg-brand-gold inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
