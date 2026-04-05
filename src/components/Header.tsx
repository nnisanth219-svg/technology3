'use client';

import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-10 h-16 flex items-center justify-between"
      style={{ background: 'rgba(10,7,18,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(45,40,71,0.6)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2">
        <AppLogo
          size={28}
          text="Nexul"
          iconName="CubeIcon"
          className="text-offwhite"
        />
      </div>
      {/* Nav */}
      <nav className="hidden md:flex items-center gap-8">
        {[
          { label: 'Solutions', href: '#solutions' },
          { label: 'Platform', href: '#platform' },
          { label: 'Enterprise', href: '#enterprise' },
        ]?.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-xs font-semibold uppercase tracking-widest transition-colors duration-200"
            style={{ color: 'var(--silver-dim)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--silver-dim)')}
          >
            {label}
          </a>
        ))}
      </nav>
      {/* CTA */}
      <a
        href="#request-access"
        className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-200"
        style={{ background: 'var(--purple-dim)', color: 'var(--purple)', border: '1px solid rgba(139,92,246,0.3)' }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'var(--purple)';
          e.currentTarget.style.color = '#0A0712';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'var(--purple-dim)';
          e.currentTarget.style.color = 'var(--purple)';
        }}
      >
        Get Started
      </a>
    </header>
  );
}