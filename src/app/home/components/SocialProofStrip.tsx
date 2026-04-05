'use client';

import React, { useEffect, useRef, useState } from 'react';

const CLIENTS = [
  { name: 'DataFlow Systems', role: 'VP Engineering' },
  { name: 'InsightHub', role: 'CTO' },
  { name: 'PredictAI Labs', role: 'Platform Lead' },
  { name: 'Nexul Analytics', role: 'Product Director' },
  { name: 'Quantum SaaS', role: 'Engineering Manager' },
  { name: 'Vector IO', role: 'Co-founder' },
];

const TESTIMONIALS = [
  {
    quote: "We replaced our entire analytics stack in one sprint. Nexul's API integrated so seamlessly that our team didn't notice the transition.",
    author: 'Sarah Chen',
    role: 'CTO, InsightHub',
    metric: '2 days',
    metricLabel: 'to full integration',
  },
  {
    quote: "The AI predictions are incredibly accurate. We've reduced manual data analysis by 80% while improving decision quality.",
    author: 'Michael Rodriguez',
    role: 'VP Engineering, DataFlow Systems',
    metric: '80%',
    metricLabel: 'manual work eliminated',
  },
  {
    quote: "Predictive insights saved us from building an entire ML team. We ship features now instead of maintaining data pipelines.",
    author: 'Aisha Thompson',
    role: 'Platform Lead, PredictAI Labs',
    metric: '4 sprints',
    metricLabel: 'of infra work saved',
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref?.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs?.observe(el);
    return () => obs?.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function SocialProofStrip() {
  const { ref, inView } = useInView(0.1);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % TESTIMONIALS?.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const t = TESTIMONIALS?.[activeTestimonial];

  return (
    <section
      ref={ref}
      className="px-4 md:px-8 lg:px-12 py-20 max-w-7xl mx-auto"
    >
      {/* Client logo strip */}
      <div className="mb-16">
        <p
          className="text-xs font-mono uppercase tracking-widest text-center mb-8"
          style={{ color: 'var(--silver-dim)' }}
        >
          // trusted_by_data_teams_at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
          {CLIENTS?.map((c, i) => (
            <div
              key={c?.name}
              className="flex flex-col items-center gap-1 opacity-0"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(12px)',
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
              }}
            >
              <span className="text-sm font-semibold" style={{ color: 'var(--silver)' }}>{c?.name}</span>
              <span className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{c?.role}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Testimonial */}
      <div
        className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
        style={{
          background: 'var(--slate)',
          border: '1px solid var(--slate-border)',
        }}
      >
        {/* Background accent */}
        <div
          className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.04) 0%, transparent 70%)',
          }}
        />

        <div className="relative grid md:grid-cols-3 gap-8 items-center">
          {/* Metric */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div
              className="text-5xl font-mono font-bold purple-glow-text"
              style={{ letterSpacing: '-0.03em' }}
            >
              {t?.metric}
            </div>
            <div className="text-sm font-mono" style={{ color: 'var(--silver-dim)' }}>
              {t?.metricLabel}
            </div>
          </div>

          {/* Quote */}
          <div className="md:col-span-2 space-y-6">
            <div
              className="text-3xl font-mono leading-none"
              style={{ color: 'rgba(139,92,246,0.3)' }}
            >
              "
            </div>
            <p
              className="text-base md:text-lg font-medium leading-relaxed"
              style={{ color: 'var(--offwhite)' }}
            >
              {t?.quote}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--offwhite)' }}>{t?.author}</p>
                <p className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{t?.role}</p>
              </div>
              {/* Nav dots */}
              <div className="flex gap-2">
                {TESTIMONIALS?.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className="transition-all duration-300 rounded-full"
                    style={{
                      width: i === activeTestimonial ? 20 : 6,
                      height: 6,
                      background: i === activeTestimonial ? 'var(--purple)' : 'var(--slate-border)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}