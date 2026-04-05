'use client';

import React, { useEffect, useRef, useState } from 'react';

const VOLUME_OPTIONS = ['Under 10K/month', '10K – 100K/month', '100K+/month'];
const PLATFORM_OPTIONS = ['Analytics Platform', 'SaaS Product', 'Data Pipeline', 'Other'];

export default function StickyCTA() {
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    email: '',
    company: '',
    volume: '',
    platform: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const triggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const validateStep1 = () => {
    const e: Record<string, string> = {};
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Valid work email required';
    if (!form.company.trim()) e.company = 'Company name required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.volume) errs.volume = 'Select volume';
    if (!form.platform) errs.platform = 'Select platform';
    setErrors(errs);
    if (Object.keys(errs).length === 0) setSubmitted(true);
  };

  return (
    <>
      {/* Scroll trigger anchor */}
      <div ref={triggerRef} id="request-access" className="h-px" />

      {/* Sticky bar */}
      {visible && (
        <div
          className="fixed bottom-0 left-0 w-full z-50 sticky-slide-up"
          style={{
            background: 'rgba(10,7,18,0.97)',
            backdropFilter: 'blur(24px)',
            borderTop: '1px solid var(--slate-border)',
            boxShadow: '0 -8px 40px rgba(0,0,0,0.6)',
          }}
        >
          <div className="max-w-5xl mx-auto px-4 md:px-8 py-4 md:py-5">
            {submitted ? (
              <div className="flex items-center justify-center gap-4 py-2">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'var(--purple)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0A0712" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: 'var(--offwhite)' }}>Request received.</p>
                    <p className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
                      Our team will reach out within 4 hours.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                {/* Left label */}
                <div className="flex-shrink-0 hidden md:block">
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-2 h-2 rounded-full live-dot" style={{ background: 'var(--purple)' }} />
                    <span className="text-sm font-semibold" style={{ color: 'var(--offwhite)' }}>Start Free Trial</span>
                  </div>
                  <p className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
                    Step {step} of 2 — {step === 1 ? 'Contact info' : 'Usage profile'}
                  </p>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-10 self-center" style={{ background: 'var(--slate-border)' }} />

                {/* Form */}
                {step === 1 ? (
                  <form
                    className="flex flex-col sm:flex-row gap-3 flex-1 w-full"
                    onSubmit={e => { e.preventDefault(); handleNext(); }}
                  >
                    <div className="flex-1">
                      <input
                        type="email"
                        placeholder="work@company.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono outline-none transition-all duration-200"
                        style={{
                          background: 'var(--slate)',
                          border: `1px solid ${errors.email ? '#FF4D4F' : 'var(--slate-border)'}`,
                          color: 'var(--offwhite)',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)')}
                        onBlur={e => (e.currentTarget.style.borderColor = errors.email ? '#FF4D4F' : 'var(--slate-border)')}
                      />
                      {errors.email && <p className="text-xs mt-1 font-mono" style={{ color: '#FF4D4F' }}>{errors.email}</p>}
                    </div>
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder="Company name"
                        value={form.company}
                        onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono outline-none transition-all duration-200"
                        style={{
                          background: 'var(--slate)',
                          border: `1px solid ${errors.company ? '#FF4D4F' : 'var(--slate-border)'}`,
                          color: 'var(--offwhite)',
                        }}
                        onFocus={e => (e.currentTarget.style.borderColor = 'rgba(139,92,246,0.5)')}
                        onBlur={e => (e.currentTarget.style.borderColor = errors.company ? '#FF4D4F' : 'var(--slate-border)')}
                      />
                      {errors.company && <p className="text-xs mt-1 font-mono" style={{ color: '#FF4D4F' }}>{errors.company}</p>}
                    </div>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-200 flex-shrink-0"
                      style={{ background: 'var(--purple)', color: '#0A0712' }}
                      onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.4)')}
                      onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                    >
                      Continue →
                    </button>
                  </form>
                ) : (
                  <form className="flex flex-col sm:flex-row gap-3 flex-1 w-full" onSubmit={handleSubmit}>
                    <div className="flex-1">
                      <select
                        value={form.volume}
                        onChange={e => setForm(f => ({ ...f, volume: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono outline-none transition-all duration-200 appearance-none"
                        style={{
                          background: 'var(--slate)',
                          border: `1px solid ${errors.volume ? '#FF4D4F' : 'var(--slate-border)'}`,
                          color: form.volume ? 'var(--offwhite)' : 'var(--silver-dim)',
                        }}
                      >
                        <option value="" disabled>Monthly data volume</option>
                        {VOLUME_OPTIONS.map(v => <option key={v} value={v} style={{ background: '#1E1B2E' }}>{v}</option>)}
                      </select>
                    </div>
                    <div className="flex-1">
                      <select
                        value={form.platform}
                        onChange={e => setForm(f => ({ ...f, platform: e.target.value }))}
                        className="w-full px-4 py-2.5 rounded-xl text-sm font-mono outline-none transition-all duration-200 appearance-none"
                        style={{
                          background: 'var(--slate)',
                          border: `1px solid ${errors.platform ? '#FF4D4F' : 'var(--slate-border)'}`,
                          color: form.platform ? 'var(--offwhite)' : 'var(--silver-dim)',
                        }}
                      >
                        <option value="" disabled>Platform type</option>
                        {PLATFORM_OPTIONS.map(p => <option key={p} value={p} style={{ background: '#1E1B2E' }}>{p}</option>)}
                      </select>
                    </div>
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-4 py-2.5 rounded-xl text-sm font-mono transition-all duration-200"
                        style={{ background: 'var(--slate)', color: 'var(--silver)', border: '1px solid var(--slate-border)' }}
                      >
                        ←
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-xl font-bold text-sm uppercase tracking-widest transition-all duration-200"
                        style={{ background: 'var(--purple)', color: '#0A0712' }}
                        onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(139,92,246,0.4)')}
                        onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
                      >
                        Start Trial
                      </button>
                    </div>
                  </form>
                )}

                {/* Docs link */}
                <a
                  href="#"
                  className="hidden lg:flex items-center gap-2 text-xs font-mono flex-shrink-0 transition-colors duration-200"
                  style={{ color: 'var(--silver-dim)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--silver-dim)')}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  View Dashboard
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}