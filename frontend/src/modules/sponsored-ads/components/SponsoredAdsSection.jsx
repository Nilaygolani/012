import React, { useEffect, useRef } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Reveal3D } from '../../../core/ui/MotionPrimitives';

const ADSTERRA_NATIVE_SCRIPT_SRC = 'https://bauval.org/21/5d42e8e861c5138fd072e45785cbc850';
const ADSTERRA_NATIVE_CONTAINER_ID = 'container-5d42e8e861c5138fd072e45785cbc850';
const ADSTERRA_SMARTLINK_URL = 'https://araplhn.org/4/efa41ec470eac57ab70a77e08d403e3e';

export default function SponsoredAdsSection() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Clear previous mount artifacts before injecting Adsterra NativeBanner_1
    host.innerHTML = '';

    const container = document.createElement('div');
    container.id = ADSTERRA_NATIVE_CONTAINER_ID;

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = ADSTERRA_NATIVE_SCRIPT_SRC;

    host.appendChild(script);
    host.appendChild(container);

    return () => {
      host.innerHTML = '';
    };
  }, []);

  return (
    <section className="py-8 sm:py-12 bg-white/60 border-t border-brand-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal3D>
          <div className="rounded-2xl sm:rounded-3xl p-4 sm:p-6 atelier-card-3d border border-white">
            {/* Header with Smartlink_1 Partner Offers CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-brand-border/50">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] uppercase tracking-[0.24em] font-bold text-brand-primary">
                  <Sparkles className="w-3 h-3 text-brand-gold" />
                  <span>Sponsored Showcase &bull; Curated Partners</span>
                </div>
                <h4 className="font-serif text-lg sm:text-2xl font-normal text-brand-dark mt-0.5">
                  Trending Partner Highlights
                </h4>
              </div>

              <a
                href={ADSTERRA_SMARTLINK_URL}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-2 bg-brand-dark hover:bg-brand-primary text-white px-5 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] transition-all shadow-sm hover:-translate-y-0.5 shrink-0"
              >
                <span>Explore Partner Deals</span>
                <ExternalLink className="w-3.5 h-3.5 text-brand-gold" />
              </a>
            </div>

            {/* Adsterra NativeBanner_1 Mount Target */}
            <div ref={hostRef} className="min-h-[80px] w-full overflow-hidden rounded-xl" />
          </div>
        </Reveal3D>
      </div>
    </section>
  );
}
