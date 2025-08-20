'use client';

import React from 'react';
import HeroSection from "@/components/heroSection";
import About from "@/components/about";
import Reveal from "@/components/reveal";
import Portfolio from "@/components/portfolio";
import Skills from "@/components/skills";
import ContactSection from '@/components/contact';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black pt-32 px-4">
      <HeroSection />

      {/* About Section */}
      <section
        id="about"
        className="min-h-screen mt-32 max-w-3xl mx-auto px-4 text-white"
      >
        <Reveal>
          <About />
        </Reveal>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="min-h-screen mt-32 text-white">
        <Reveal>
          <Portfolio />
        </Reveal>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen mt-32 text-white">
        <Reveal>
          <Skills />
        </Reveal>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="min-h-screen mt-32 max-w-4xl mx-auto px-4 text-white"
      >
        <Reveal>
          <ContactSection />
        </Reveal>
      </section>
    </main>
  );
}

