import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const links = [
    { label: 'Documentation', href: '#' },
    { label: 'API Reference', href: '#' },
    { label: 'Platform Status', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
  ];

  return (
    <footer
      className="w-full px-6 md:px-12 py-8"
      style={{ borderTop: '1px solid var(--slate-border)', background: 'var(--void)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <AppLogo size={22} text="Nexul" iconName="CubeIcon" className="text-offwhite" />

        {/* Links */}
        <div className="flex items-center gap-6 flex-wrap justify-center">
          {links?.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium transition-colors duration-200"
              style={{ color: 'var(--silver-dim)' }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--purple)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--silver-dim)')}
            >
              {label}
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-xs font-mono" style={{ color: 'var(--silver-dim)' }}>
          © 2026 Nexul, Inc.
        </p>
      </div>
    </footer>
  );
}