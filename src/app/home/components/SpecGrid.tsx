'use client';

import React, { useEffect, useRef, useState } from 'react';

/* ─── Utility: useInView ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/* ─── Card: Theme Switcher ─── */
const THEMES = [
  { name: 'Nexul', bg: '#0A0712', accent: '#8B5CF6', border: '#2D2847', label: 'Nexul' },
  { name: 'Pearl', bg: '#F9FAFB', accent: '#F59E0B', border: '#E5E7EB', label: 'Pearl' },
  { name: 'Crimson', bg: '#1A0A08', accent: '#EF4444', border: '#3D1410', label: 'Crimson' },
];

function ThemeSwitcherCard({ visible }: { visible: boolean }) {
  const [activeTheme, setActiveTheme] = useState(0);
  const t = THEMES[activeTheme];

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-6 card-reveal"
      style={{ animationDelay: visible ? '0ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>
            MOD_001
          </div>
          <h3 className="text-offwhite font-semibold text-lg leading-tight">Adaptive Intelligence</h3>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--silver-dim)' }}>
            AI models that learn from your data patterns automatically.
          </p>
        </div>
        <div
          className="px-2 py-1 rounded-md text-xs font-mono"
          style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--purple)' }}
        >
          LIVE
        </div>
      </div>

      {/* Widget preview */}
      <div
        className="rounded-2xl p-5 transition-all duration-500"
        style={{ background: t.bg, border: `1px solid ${t.border}` }}
      >
        <div className="flex items-center gap-1 mb-3">
          {[1, 2, 3, 4, 5].map(s => (
            <svg key={s} width="18" height="18" viewBox="0 0 24 24"
              style={{ fill: s <= 4 ? t.accent : 'none', stroke: t.accent, strokeWidth: 1.5 }}
            >
              <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
            </svg>
          ))}
          <span className="ml-2 text-sm font-bold" style={{ color: t.accent }}>4.8</span>
        </div>
        <div className="text-xs" style={{ color: t.bg === '#F7F8FA' ? '#64748B' : 'rgba(255,255,255,0.5)' }}>
          Based on 1,247 reviews
        </div>
        <div
          className="mt-3 text-xs font-mono px-2 py-1 rounded inline-block"
          style={{ background: t.bg === '#F7F8FA' ? '#F1F5F9' : 'rgba(255,255,255,0.05)', color: t.accent }}
        >
          theme=&quot;{t.name.toLowerCase()}&quot;
        </div>
      </div>

      {/* Theme selector */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>theme:</span>
        <div className="flex gap-2">
          {THEMES.map((th, i) => (
            <button
              key={th.name}
              onClick={() => setActiveTheme(i)}
              className={`theme-btn w-6 h-6 rounded-full border-2 transition-all ${i === activeTheme ? 'active' : ''}`}
              style={{ background: th.accent, borderColor: i === activeTheme ? 'var(--purple)' : 'transparent' }}
              title={th.label}
            />
          ))}
        </div>
        <span className="text-xs font-mono" style={{ color: 'var(--purple)' }}>{t.label}</span>
      </div>

      {/* Code snippet */}
      <div className="code-block p-3 rounded-xl text-xs font-mono" style={{ color: 'var(--silver)' }}>
        <span style={{ color: 'var(--purple)' }}>nexul</span>
        <span style={{ color: 'var(--silver-dim)' }}>.configure({'{'}</span>
        <br />
        <span className="pl-4">theme: </span>
        <span style={{ color: 'var(--purple)' }}>&quot;{t.name.toLowerCase()}&quot;</span>
        <br />
        <span style={{ color: 'var(--silver-dim)' }}>{'}'});</span>
      </div>
    </div>
  );
}

/* ─── Card: Sentiment Gauge ─── */
function SentimentGaugeCard({ visible }: { visible: boolean }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    if (visible && !animated) {
      setTimeout(() => setAnimated(true), 200);
    }
  }, [visible, animated]);

  const R = 70;
  const circumference = Math.PI * R;
  const positiveOffset = circumference * (1 - 0.82);
  const bars = [
    { label: 'Positive', pct: 82, color: '#8B5CF6' },
    { label: 'Neutral', pct: 13, color: '#6B7280' },
    { label: 'Negative', pct: 5, color: '#EF4444' },
  ];

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-6 card-reveal"
      style={{ animationDelay: visible ? '120ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_002</div>
          <h3 className="text-offwhite font-semibold text-lg leading-tight">Predictive Analytics</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>AI-powered insights with 99.7% accuracy.</p>
        </div>
        <span className="text-xs font-mono px-2 py-1 rounded-md" style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--purple)' }}>
          99.7% acc
        </span>
      </div>

      {/* Semi-circle gauge */}
      <div className="flex flex-col items-center">
        <svg width="160" height="90" viewBox="0 0 160 90">
          {/* Track */}
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none" stroke="var(--slate-border)" strokeWidth="10" strokeLinecap="round"
          />
          {/* Fill */}
          <path
            d="M 10 80 A 70 70 0 0 1 150 80"
            fill="none"
            stroke="var(--purple)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animated ? positiveOffset : circumference}
            style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.22,1,0.36,1)', filter: 'drop-shadow(0 0 6px var(--purple))' }}
          />
          <text x="80" y="72" textAnchor="middle" fill="var(--purple)" fontSize="22" fontWeight="700" fontFamily="Inter">82%</text>
          <text x="80" y="86" textAnchor="middle" fill="var(--silver-dim)" fontSize="9" fontFamily="Inter">ACCURATE</text>
        </svg>
      </div>

      {/* Bars */}
      <div className="space-y-3">
        {bars.map(bar => (
          <div key={bar.label} className="flex items-center gap-3">
            <span className="text-xs w-16 font-mono" style={{ color: 'var(--silver-dim)' }}>{bar.label}</span>
            <div className="flex-1 h-1.5 rounded-full" style={{ background: 'var(--slate-border)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  background: bar.color,
                  width: animated ? `${bar.pct}%` : '0%',
                  transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1)',
                  transitionDelay: '300ms',
                  boxShadow: bar.color === '#8B5CF6' ? '0 0 6px rgba(139,92,246,0.4)' : 'none',
                }}
              />
            </div>
            <span className="text-xs font-mono w-8 text-right" style={{ color: bar.color }}>{bar.pct}%</span>
          </div>
        ))}
      </div>

      <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
        Last updated: <span style={{ color: 'var(--silver)' }}>2s ago</span>
        <span className="ml-2 inline-flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full live-dot inline-block" style={{ background: 'var(--purple)' }} />
          streaming
        </span>
      </div>
    </div>
  );
}

/* ─── Card: Uptime SLA ─── */
function UptimeSLACard({ visible }: { visible: boolean }) {
  const sparkPoints = [30, 28, 32, 27, 31, 29, 33, 28, 30, 32, 29, 31, 30, 32, 28, 33, 30, 31, 29, 32];
  const maxP = Math.max(...sparkPoints);
  const minP = Math.min(...sparkPoints);
  const W = 200;
  const H = 40;
  const pts = sparkPoints.map((v, i) => {
    const x = (i / (sparkPoints.length - 1)) * W;
    const y = H - ((v - minP) / (maxP - minP)) * (H - 6) - 3;
    return `${x},${y}`;
  }).join(' ');

  const pathLength = 300;

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-6 card-reveal"
      style={{ animationDelay: visible ? '240ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_003</div>
          <h3 className="text-offwhite font-semibold text-lg leading-tight">Performance Metrics</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>Enterprise-grade reliability with real-time monitoring.</p>
        </div>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-2 gap-4">
        <div
          className="rounded-2xl p-4"
          style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}
        >
          <div className="text-3xl font-mono font-bold purple-glow-text">99.97<span className="text-lg">%</span></div>
          <div className="text-xs mt-1 font-mono" style={{ color: 'var(--silver-dim)' }}>Uptime SLA</div>
        </div>
        <div
          className="rounded-2xl p-4"
          style={{ background: 'rgba(30,27,46,0.8)', border: '1px solid var(--slate-border)' }}
        >
          <div className="text-3xl font-mono font-bold" style={{ color: 'var(--offwhite)' }}>
            {'<'}8<span className="text-lg font-normal" style={{ color: 'var(--silver-dim)' }}>ms</span>
          </div>
          <div className="text-xs mt-1 font-mono" style={{ color: 'var(--silver-dim)' }}>p99 Latency</div>
        </div>
      </div>

      {/* Sparkline */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>Response time — 20d</span>
          <span className="text-xs font-mono purple-glow-text">↓ 6% vs last period</span>
        </div>
        <svg width="100%" height="44" viewBox={`0 0 ${W} ${H + 4}`} preserveAspectRatio="none">
          {/* Area fill */}
          <defs>
            <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--purple)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="var(--purple)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polyline
            points={pts}
            fill="none"
            stroke="var(--purple)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={pathLength}
            strokeDashoffset={visible ? 0 : pathLength}
            style={{
              transition: 'stroke-dashoffset 1.8s cubic-bezier(0.22,1,0.36,1)',
              filter: 'drop-shadow(0 0 3px var(--purple))',
            }}
          />
        </svg>
      </div>

      {/* Status dots */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="w-2 h-2 rounded-sm"
            style={{ background: i === 7 ? '#EF4444' : 'var(--purple)', opacity: i === 7 ? 1 : 0.6 }}
          />
        ))}
        <span className="text-xs font-mono ml-2" style={{ color: 'var(--silver-dim)' }}>30-day history</span>
      </div>
    </div>
  );
}

/* ─── Card: API Integration ─── */
function APICard({ visible }: { visible: boolean }) {
  const [activeTab, setActiveTab] = useState<'js' | 'python' | 'curl'>('js');
  const code = {
    js: `import { Nexul } from '@nexul/sdk';

const nexul = new Nexul({
  apiKey: process.env.NEXUL_KEY,
  widgetId: 'wgt_prod_8f3b2',
});

// Initialize anywhere in your app
nexul.init('#analytics', {
  theme: 'auto',
  locale: 'en-US',
});`,
    python: `from nexul import Client

client = Client(api_key=os.getenv("NEXUL_KEY"))

analytics = client.analytics.retrieve(
  product_id="prod_8f3b2",
  limit=50,
  insight_type="predictive"
)`,
    curl: `curl -X POST \\
  https://api.nexul.io/v4/analytics \\
  -H "Authorization: Bearer $NEXUL_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"product_id":"prod_8f3b2","limit":50}'`,
  };

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-5 card-reveal"
      style={{ animationDelay: visible ? '360ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_004</div>
          <h3 className="text-offwhite font-semibold text-lg leading-tight">API & SDKs</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>Integrate in minutes. Full SDKs for JS, Python, Ruby, Go, and more.</p>
        </div>
        <span className="text-xs font-mono px-2 py-1 rounded-md" style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--purple)' }}>v4.1</span>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'rgba(0,0,0,0.3)' }}>
        {(['js', 'python', 'curl'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="flex-1 py-1.5 rounded-lg text-xs font-mono font-medium transition-all duration-200"
            style={{
              background: activeTab === tab ? 'var(--slate-border)' : 'transparent',
              color: activeTab === tab ? 'var(--purple)' : 'var(--silver-dim)',
            }}
          >
            {tab === 'js' ? 'Node.js' : tab === 'python' ? 'Python' : 'cURL'}
          </button>
        ))}
      </div>

      {/* Code */}
      <div
        className="code-block p-4 rounded-xl text-xs font-mono leading-relaxed overflow-x-auto"
        style={{ color: 'var(--silver)', maxHeight: 180 }}
      >
        <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
          {code[activeTab].split('\n').map((line, i) => (
            <div key={i} className="flex gap-3">
              <span style={{ color: 'var(--silver-dim)', userSelect: 'none', minWidth: 16 }}>{i + 1}</span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>

      {/* Metrics row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Endpoints', value: '47' },
          { label: 'Avg resp', value: '8ms' },
          { label: 'SDKs', value: '6' },
        ].map(m => (
          <div key={m.label} className="text-center rounded-xl p-3" style={{ background: 'rgba(0,0,0,0.3)' }}>
            <div className="text-lg font-mono font-bold purple-glow-text">{m.value}</div>
            <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{m.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Card: Volume Stats ─── */
function VolumeStatsCard({ visible }: { visible: boolean }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    if (visible && !animated) setTimeout(() => setAnimated(true), 300);
  }, [visible, animated]);

  const stats = [
    { label: 'Data points/day', value: '8.7M', pct: 87 },
    { label: 'Prediction accuracy', value: '99.7%', pct: 99 },
    { label: 'Active deployments', value: '420+', pct: 84 },
    { label: 'Processing speed', value: '<1s', pct: 95 },
  ];

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-6 card-reveal"
      style={{ animationDelay: visible ? '480ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div>
        <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_005</div>
        <h3 className="text-offwhite font-semibold text-lg leading-tight">Scale Intelligence</h3>
        <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>Real-time production metrics. No synthetic benchmarks.</p>
      </div>

      <div className="space-y-5">
        {stats.map((s, i) => (
          <div key={s.label} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{s.label}</span>
              <span className="text-sm font-mono font-bold purple-glow-text">{s.value}</span>
            </div>
            <div className="h-1 rounded-full" style={{ background: 'var(--slate-border)' }}>
              <div
                className="h-full rounded-full"
                style={{
                  background: 'linear-gradient(90deg, var(--purple), rgba(139,92,246,0.6))',
                  width: animated ? `${s.pct}%` : '0%',
                  transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 120}ms`,
                  boxShadow: '0 0 8px rgba(139,92,246,0.3)',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-2xl p-4 flex items-center gap-4"
        style={{ background: 'rgba(139,92,246,0.06)', border: '1px solid rgba(139,92,246,0.15)' }}
      >
        <div className="relative flex-shrink-0">
          <div className="w-3 h-3 rounded-full purple-ping absolute" style={{ background: 'var(--purple)' }} />
          <div className="w-2 h-2 rounded-full live-dot relative" style={{ background: 'var(--purple)', margin: '2px' }} />
        </div>
        <div>
          <div className="text-xs font-mono font-semibold" style={{ color: 'var(--offwhite)' }}>
            All systems operational
          </div>
          <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
            Last incident: 47 days ago
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Card: White-Label Proof ─── */
function WhiteLabelCard({ visible }: { visible: boolean }) {
  const clients = [
    { name: 'DataFlow', industry: 'Analytics', color: '#8B5CF6' },
    { name: 'InsightHub', industry: 'Business Intelligence', color: '#F59E0B' },
    { name: 'PredictAI', industry: 'Machine Learning', color: '#10B981' },
  ];
  const [activeClient, setActiveClient] = useState(0);
  const c = clients[activeClient];

  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-6 card-reveal col-span-1 md:col-span-2"
      style={{ animationDelay: visible ? '100ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_006</div>
          <h3 className="text-offwhite font-semibold text-lg leading-tight">White-Label Integration</h3>
          <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>
            Seamless branding that matches your product perfectly. Invisible to end users.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Client selector */}
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--silver-dim)' }}>
            Client config:
          </p>
          {clients.map((cl, i) => (
            <button
              key={cl.name}
              onClick={() => setActiveClient(i)}
              className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200"
              style={{
                background: i === activeClient ? 'rgba(139,92,246,0.08)' : 'rgba(0,0,0,0.2)',
                border: `1px solid ${i === activeClient ? 'rgba(139,92,246,0.3)' : 'var(--slate-border)'}`,
              }}
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ background: cl.color }}>
                {cl.name[0]}
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: i === activeClient ? 'var(--offwhite)' : 'var(--silver)' }}>
                  {cl.name}
                </div>
                <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{cl.industry}</div>
              </div>
              {i === activeClient && (
                <div className="ml-auto w-2 h-2 rounded-full" style={{ background: 'var(--purple)' }} />
              )}
            </button>
          ))}
        </div>

        {/* Preview */}
        <div
          className="rounded-2xl p-5 space-y-4"
          style={{ background: 'rgba(0,0,0,0.4)', border: '1px solid var(--slate-border)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md" style={{ background: c.color }} />
            <span className="text-sm font-semibold" style={{ color: 'var(--offwhite)' }}>{c.name}</span>
            <span className="ml-auto text-xs font-mono px-2 py-0.5 rounded" style={{ background: 'rgba(139,92,246,0.1)', color: 'var(--purple)' }}>
              powered by nexul
            </span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map(s => (
                <svg key={s} width="14" height="14" viewBox="0 0 24 24"
                  style={{ fill: s <= 4 ? c.color : 'none', stroke: c.color, strokeWidth: 1.5 }}>
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
              ))}
              <span className="text-xs font-bold ml-1" style={{ color: c.color }}>4.8</span>
            </div>
            <div className="text-xs" style={{ color: 'var(--silver-dim)' }}>3,847 insights generated</div>
            <div className="h-px" style={{ background: 'var(--slate-border)' }} />
            <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
              network: <span style={{ color: c.color }}>api.{c.name.toLowerCase().replace(' ', '')}.com</span>
            </div>
            <div className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
              brand: <span style={{ color: c.color }}>{c.name}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Card: Compliance ─── */
function ComplianceCard({ visible }: { visible: boolean }) {
  const badges = ['SOC 2 Type II', 'GDPR', 'CCPA', 'ISO 27001'];
  return (
    <div
      className="spec-card rounded-3xl p-7 flex flex-col gap-5 card-reveal"
      style={{ animationDelay: visible ? '220ms' : undefined, animationPlayState: visible ? 'running' : 'paused' }}
    >
      <div>
        <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--purple)' }}>MOD_007</div>
        <h3 className="text-offwhite font-semibold text-lg leading-tight">Security & Compliance</h3>
        <p className="text-xs mt-1" style={{ color: 'var(--silver-dim)' }}>Enterprise-ready security with comprehensive compliance certifications.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {badges.map(b => (
          <div
            key={b}
            className="rounded-xl p-3 flex items-center gap-2"
            style={{ background: 'rgba(139,92,246,0.05)', border: '1px solid rgba(139,92,246,0.15)' }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span className="text-xs font-mono font-medium" style={{ color: 'var(--offwhite)' }}>{b}</span>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {[
          { label: 'Data residency', value: 'US, EU, APAC' },
          { label: 'Encryption', value: 'AES-256 at rest' },
          { label: 'Auth', value: 'OAuth 2.0 + SAML' },
        ].map(r => (
          <div key={r.label} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid var(--slate-border)' }}>
            <span className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>{r.label}</span>
            <span className="text-xs font-mono" style={{ color: 'var(--silver)' }}>{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section header ─── */
function SectionHeader() {
  return (
    <div className="text-center mb-16 space-y-4">
      <div className="text-xs font-mono uppercase tracking-widest" style={{ color: 'var(--purple)' }}>
        // capability_config.json
      </div>
      <h2
        className="font-semibold leading-tight tracking-tight"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: 'var(--offwhite)',
          letterSpacing: '-0.02em',
        }}
      >
        Every feature. Fully integrated.
      </h2>
      <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--silver-dim)' }}>
        Not just features — these are live capabilities powering production systems.
      </p>
    </div>
  );
}

/* ─── Main Export ─── */
export default function SpecGrid() {
  const row1 = useInView(0.1);
  const row2 = useInView(0.1);
  const row3 = useInView(0.1);

  return (
    <section
      id="features"
      className="relative px-4 md:px-8 lg:px-12 py-24 max-w-7xl mx-auto"
    >
      <SectionHeader />

      {/* Row 1 */}
      <div ref={row1.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
        <ThemeSwitcherCard visible={row1.inView} />
        <SentimentGaugeCard visible={row1.inView} />
        <UptimeSLACard visible={row1.inView} />
      </div>

      {/* Row 2 */}
      <div ref={row2.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
        <APICard visible={row2.inView} />
        <VolumeStatsCard visible={row2.inView} />
      </div>

      {/* Row 3 */}
      <div ref={row3.ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <WhiteLabelCard visible={row3.inView} />
        <ComplianceCard visible={row3.inView} />
      </div>
    </section>
  );
}