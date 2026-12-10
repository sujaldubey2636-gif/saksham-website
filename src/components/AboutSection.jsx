import React from 'react';
import Card3D from './Card3D';

const PILLARS = [
  {
    title: 'Affordable',
    desc: 'No big-agency price tags. Senior engineering at transparent, milestone-locked costs.',
    accent: '#D4A853',
  },
  {
    title: 'Fast',
    desc: 'Never wait months for updates. Live working staging links shipped every 3 days.',
    accent: '#34D399',
  },
  {
    title: 'Modern',
    desc: 'Modern 3D interaction and AI-ready automation built to convert visitors into leads.',
    accent: '#10b981',
  },
  {
    title: 'Direct',
    desc: 'Talk directly to Saksham doing the build — zero middlemen or canned sales scripts.',
    accent: '#EBD29B',
  },
];

const AboutSection = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about-section" className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#070E0D] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 animate-on-scroll">
          <div className="flex flex-col gap-3">
            <span className="pill-eyebrow self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853]" />
              Who We Are
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F5F6F2] leading-[1.1]">
              We build what your
              <span className="text-[#D4A853]"> business </span>
              actually needs.
            </h2>
          </div>

          <div className="flex flex-col gap-6 justify-center">
            <p className="text-lg text-[#9CA8A3] leading-relaxed">
              We help businesses get online, build instant customer credibility, and automate busywork — combining modern 3D web design, clean code, and direct communication.
            </p>
            <p className="text-base text-[#9CA8A3] leading-relaxed">
              Whether you need a customer-converting website, interactive client portal, or automated WhatsApp/CRM workflows — everything ships under your full ownership.
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-[#1B332D] my-14 lg:my-16" />

        <div className="animate-on-scroll">
          <h3 className="text-sm font-mono text-[#9CA8A3] uppercase tracking-widest mb-8">
            Why teams onboard with us
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 perspective-1200">
            {PILLARS.map((p, idx) => (
              <Card3D
                key={p.title}
                maxTilt={6}
                glare={true}
                scale={1.02}
                borderGlow={true}
                glowColor={`${p.accent}66`}
                className="rounded-xl h-full"
              >
                <div
                  className="h-full spatial-card rounded-xl p-6 flex flex-col gap-2.5"
                  style={{ borderTopWidth: '2px', borderTopColor: p.accent }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F5F6F2]">
                      {p.title}
                    </span>
                    <span className="text-[10px] font-mono text-[#9CA8A3]">0{idx + 1}</span>
                  </div>
                  <span className="text-sm text-[#9CA8A3] leading-relaxed">{p.desc}</span>
                </div>
              </Card3D>
            ))}
          </div>
        </div>

        <div className="mt-14 perspective-1200">
          <Card3D maxTilt={3} glare={true} scale={1.01} borderGlow={true} glowColor="rgba(212,168,83,0.5)" className="rounded-xl">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-xl glass-3d-panel border border-[#1B332D] animate-on-scroll">
              <div>
                <h3 className="text-xl md:text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F5F6F2]">
                  Ready to grow your business?
                </h3>
                <p className="text-sm text-[#9CA8A3] mt-1">
                  Start Step 01 with zero obligation — get a fixed timeline &amp; scope in 15 minutes.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                className="btn-primary text-base px-8 py-4 cursor-pointer shrink-0"
              >
                Get in touch &rarr;
              </button>
            </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
