'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import SpecGrid from './components/SpecGrid';
import SocialProofStrip from './components/SocialProofStrip';
import StickyCTA from './components/StickyCTA';

export default function HomePage() {
  return (
    <div style={{ background: 'var(--void)', minHeight: '100vh' }}>
      <Header />
      <main>
        <HeroSection />
        <SpecGrid />
        <SocialProofStrip />
        <StickyCTA />
      </main>
      <Footer />
    </div>
  );
}