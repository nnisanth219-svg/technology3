'use client';

import React, { useEffect, useRef, useState } from 'react';

const STAR_DELAYS = [0, 320, 640, 960, 1280];

function ParticleGrid() {
  // Use a seeded random function to ensure consistent server/client rendering
  const seededRandom = (seed: number) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* SVG grid lines */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(139,92,246,0.06)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" className="grid-line" />
      </svg>

      {/* Floating particles */}
      {Array.from({ length: 28 }).map((_, i) => {
        const size = parseFloat((seededRandom(i * 2) * 3 + 1).toFixed(2));
        const left = parseFloat((seededRandom(i * 3) * 100).toFixed(2));
        const top = parseFloat((seededRandom(i * 5) * 100).toFixed(2));
        const duration = parseFloat((4 + seededRandom(i * 7) * 5).toFixed(2));
        const delay = parseFloat((seededRandom(i * 11) * 4).toFixed(2));
        const opacity = parseFloat((0.25 + seededRandom(i * 13) * 0.3).toFixed(3));
        return (
          <div
            key={i}
            className="absolute rounded-full particle"
            style={{
              width: `${size}px`,
              height: `${size}px`,
              left: `${left}%`,
              top: `${top}%`,
              background: 'var(--purple)',
              opacity,
              '--drift-duration': `${duration}s`,
              '--drift-delay': `${delay}s`,
            } as React.CSSProperties}
          />
        );
      })}

      {/* Radial glow center */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.05) 0%, transparent 70%)',
        }}
      />
    </div>
  );
}

function StarRating() {
  const [filledCount, setFilledCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (animatedRef.current) return;
    animatedRef.current = true;

    STAR_DELAYS.forEach((delay, i) => {
      setTimeout(() => {
        setFilledCount(i + 1);
      }, delay + 400);
    });

    // Count-up for review number
    const start = Date.now();
    const target = 3847;
    const duration = 2200;
    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setReviewCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    setTimeout(() => requestAnimationFrame(tick), 800);
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Stars */}
      <div className="flex items-center gap-3 md:gap-4">
        {STAR_DELAYS.map((_, i) => (
          <svg
            key={i}
            width="52"
            height="52"
            viewBox="0 0 24 24"
            className={i < filledCount ? 'star-filled' : ''}
            style={{
              fill: i < filledCount ? 'var(--purple)' : 'none',
              stroke: i < filledCount ? 'var(--purple)' : 'var(--silver-dim)',
              strokeWidth: 1.5,
              opacity: i < filledCount ? 1 : 0.2,
              transition: 'stroke 0.2s ease',
            }}
          >
            <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
          </svg>
        ))}
      </div>

      {/* Live review counter */}
      <div className="flex items-center gap-3">
        {/* Live indicator */}
        <div className="relative flex items-center">
          <div
            className="absolute w-3 h-3 rounded-full purple-ping"
            style={{ background: 'var(--purple)', opacity: 0.4 }}
          />
          <div
            className="relative w-2 h-2 rounded-full live-dot"
            style={{ background: 'var(--purple)' }}
          />
        </div>
        <span className="font-mono text-sm" style={{ color: 'var(--silver)' }}>
          <span className="purple-glow-text font-semibold">{reviewCount.toLocaleString()}</span>
          {' '}data points analyzed today
        </span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center pt-16 pb-24 px-6"
      style={{ background: 'var(--void)' }}
    >
      <ParticleGrid />

      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto gap-10">
        {/* Badge */}
        <div
          className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-medium uppercase tracking-widest"
          style={{
            background: 'var(--purple-dim)',
            border: '1px solid rgba(139,92,246,0.25)',
            color: 'var(--purple)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full live-dot" style={{ background: 'var(--purple)' }} />
          Platform v4.1 — All systems operational
        </div>

        {/* Star rating widget */}
        <div
          className="relative p-8 md:p-12 rounded-3xl"
          style={{
            background: 'rgba(30,27,46,0.6)',
            border: '1px solid rgba(139,92,246,0.15)',
            backdropFilter: 'blur(16px)',
            boxShadow: '0 0 80px rgba(139,92,246,0.08), 0 20px 60px rgba(0,0,0,0.6)',
          }}
        >
          <StarRating />

          {/* Widget label */}
          <div
            className="mt-6 flex items-center justify-center gap-2 text-xs font-mono"
            style={{ color: 'var(--silver-dim)' }}
          >
            <span style={{ color: 'var(--purple)' }}>{'<'}</span>
            DataWidget
            <span style={{ color: 'var(--silver-dim)' }}>theme=&quot;auto&quot;</span>
            <span style={{ color: 'var(--purple)' }}>{'/>'}</span>
          </div>
        </div>

        {/* Headline */}
        <div className="space-y-4">
          <h1
            className="font-sans font-semibold leading-tight tracking-tight"
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              color: 'var(--silver)',
              letterSpacing: '-0.025em',
            }}
          >
            Intelligent insights.{' '}
            <span className="purple-glow-text">Real results.</span>
          </h1>
          <p
            className="text-lg md:text-xl max-w-xl mx-auto leading-relaxed"
            style={{ color: 'var(--silver-dim)' }}
          >
            AI-powered analytics and automated insights that transform raw data into strategic intelligence. 
            Seamless integration. Unlimited potential.
          </p>
        </div>

        {/* CTA pair */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#request-access"
            className="px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest transition-all duration-200"
            style={{ background: 'var(--purple)', color: '#0A0712' }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = '0 0 24px rgba(139,92,246,0.5)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Start Free Trial
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-6 py-4 rounded-full font-semibold text-sm uppercase tracking-widest transition-all duration-200"
            style={{ color: 'var(--silver)', border: '1px solid var(--slate-border)' }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(139,92,246,0.35)';
              e.currentTarget.style.color = 'var(--purple)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'var(--slate-border)';
              e.currentTarget.style.color = 'var(--silver)';
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            View Dashboard
          </a>
        </div>

        {/* Scroll hint */}
        <div
          className="flex flex-col items-center gap-2 mt-4 opacity-40"
          style={{ color: 'var(--silver)' }}
        >
          <span className="text-xs font-mono uppercase tracking-widest">Scroll to inspect</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </div>
      </div>
    </section>
  );
}