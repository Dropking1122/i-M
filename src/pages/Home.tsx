import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import Projects from '@/sections/Projects';
import Products from '@/sections/Products';
import Contact from '@/sections/Contact';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import PixelWorld from '@/components/PixelWorld';

export default function Home() {
  return (
    <div className="relative min-h-[100dvh] bg-[#09090B] text-zinc-200 selection:bg-emerald-500/30 selection:text-white">
      <ScrollProgressBar />
      {/* 8-bit backdrop: hills, walking sprite, floating coins/hearts */}
      <PixelWorld />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(16,185,129,0.10),transparent)]"
      />

      <Navbar />
      <div aria-hidden="true" className="h-16" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <main className="flex-grow">
          <Hero />
          <Projects />
          <Products />
          <Contact />
        </main>
        <Footer />
      </div>

      <BackToTop />
    </div>
  );
}
