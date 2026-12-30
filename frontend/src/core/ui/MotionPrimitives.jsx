import React, { useEffect, useRef, useState } from 'react';

/**
 * Spatial 3D scroll reveal driven by IntersectionObserver.
 * Transitions smoothly in perspective space once entering the viewport.
 */
export function Reveal3D({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  as: Component = 'div'
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenTransforms = {
    up: 'opacity-0 translate-y-7 scale-[0.98] [transform:perspective(1200px)_translateY(26px)_rotateX(5deg)_scale(0.98)]',
    down: 'opacity-0 -translate-y-6 scale-[0.98]',
    left: 'opacity-0 translate-x-7 scale-[0.98]',
    right: 'opacity-0 -translate-x-7 scale-[0.98]',
    zoom: 'opacity-0 scale-[0.94]'
  };

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible
          ? 'opacity-100 translate-y-0 translate-x-0 scale-100 [transform:perspective(1200px)_translateY(0)_rotateX(0deg)_scale(1)]'
          : hiddenTransforms[direction] || hiddenTransforms.up
      } ${className}`}
    >
      {children}
    </Component>
  );
}

/**
 * Interactive hardware-accelerated 3D tilt container with realistic studio specular glare.
 * Uses direct DOM transforms to stay 60fps+ with zero React re-renders during pointer motion.
 */
export function Tilt3DStage({
  children,
  maxTilt = 7,
  scale = 1.015,
  glare = true,
  className = ''
}) {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const finePointerRef = useRef(false);

  useEffect(() => {
    finePointerRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: fine)').matches;
  }, []);

  const handleMouseMove = (e) => {
    if (!finePointerRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = ((x - 0.5) * 2 * maxTilt).toFixed(2);
    const rotateX = ((0.5 - y) * 2 * maxTilt).toFixed(2);

    cardRef.current.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale}, ${scale}, ${scale})`;

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = '1';
      glareRef.current.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 42%, transparent 72%)`;
    }
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-300 ease-out [transform-style:preserve-3d] ${className}`}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 z-20 mix-blend-soft-light"
        />
      )}
    </div>
  );
}

/**
 * Top luxury champagne-gold scroll progress indicator.
 */
export function ScrollProgressRibbon() {
  const barRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      if (!barRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      barRef.current.style.transform = `scaleX(${progress})`;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent">
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-brand-gold via-brand-primary to-brand-gold shadow-[0_0_8px_rgba(197,168,128,0.65)] transition-transform duration-75"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
