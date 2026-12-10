import React, { useState } from 'react';
import Card3D from './Card3D';

const FAQ_ITEMS = [
  {
    tag: 'Payments',
    q: 'How do milestone payments protect me?',
    a: 'You never pay the full amount blindly upfront. Every project starts with a fixed written scope and is split into clear milestones — you test the live working build on a staging link and sign off before releasing the final payout.',
  },
  {
    tag: 'Revisions',
    q: 'What if I want design or text changes mid-project?',
    a: 'We share live clickable staging previews every 3 days specifically so you can inspect pages on your own phone and request layout, copy, or color adjustments directly with Saksham on WhatsApp.',
  },
  {
    tag: 'Ownership',
    q: 'Who owns the code, domain, and hosting accounts?',
    a: 'You own 100% of everything. Your GitHub repository, domain DNS, and hosting deployment stay under your credentials from day one — zero proprietary lock-in or mandatory monthly retainers.',
  },
  {
    tag: 'Post-Launch',
    q: 'What happens if a bug or update comes up after launch?',
    a: 'Every launch includes 30 days of complimentary post-launch care covering bug fixes, speed checks, and minor content tweaks. After 30 days, you can request updates pay-as-you-need or manage it independently.',
  },
];

export default function OnboardingFaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FAQ_ITEMS[activeIndex];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + FAQ_ITEMS.length) % FAQ_ITEMS.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % FAQ_ITEMS.length);

  return (
    <section
      id="faq-section"
      className="scroll-mt-24 w-full py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#070E0D] border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-left animate-on-scroll max-w-2xl">
          <span className="pill-eyebrow mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853]" />
            Zero-Surprise FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F5F6F2]">
            Common onboarding questions, answered clearly.
          </h2>
          <p className="text-base text-[#9CA8A3] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
            Everything you should know about payments, code ownership, and post-launch support before we start.
          </p>
        </header>

        {/* Simple & Distinct Briefing Deck Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Index Rail (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-xl p-4 sm:p-5 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'spatial-card border-[#D4A853]/60 shadow-[0_12px_30px_rgba(0,0,0,0.45)]'
                      : 'bg-white/[0.015] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/15'
                  }`}
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-1 rounded-md shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-[#D4A853]/20 text-[#EBD29B]'
                          : 'bg-white/[0.04] text-[#9CA8A3]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#9CA8A3] block">
                        {item.tag}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-['Bricolage_Grotesque',sans-serif] font-semibold leading-snug mt-0.5 block ${
                          isSelected ? 'text-[#F5F6F2]' : 'text-[#D1DBD6]'
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 transition-transform ${
                      isSelected ? 'text-[#D4A853] translate-x-0.5' : 'text-[#6B7E77]'
                    }`}
                  >
                    arrow_forward
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Spotlight Briefing Card (7 cols) */}
          <div className="lg:col-span-7 perspective-1200 flex">
            <Card3D
              maxTilt={4}
              glare={true}
              scale={1.01}
              borderGlow={true}
              glowColor="rgba(212,168,83,0.5)"
              className="w-full rounded-2xl"
            >
              <div className="h-full glass-3d-panel rounded-2xl border border-white/10 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/[0.08] font-mono text-[11px]">
                    <span className="px-2.5 py-1 rounded-full bg-[#D4A853]/15 border border-[#D4A853]/35 text-[#EBD29B] uppercase tracking-wider">
                      Topic 0{activeIndex + 1} &bull; {current.tag}
                    </span>
                    <span className="text-[#9CA8A3]">
                      0{activeIndex + 1} / 0{FAQ_ITEMS.length}
                    </span>
                  </div>

                  <div key={current.q} className="animate-fade-in">
                    <h3 className="text-2xl sm:text-3xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F5F6F2] mt-6 leading-tight">
                      {current.q}
                    </h3>
                    <p className="text-base sm:text-lg text-[#D1DBD6] mt-5 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                      {current.a}
                    </p>
                  </div>
                </div>

                {/* Simple Stepper Bar */}
                <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                  <div className="flex items-center gap-1.5">
                    {FAQ_ITEMS.map((item, idx) => (
                      <button
                        key={item.tag}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select question ${idx + 1}`}
                        className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                        style={{
                          width: idx === activeIndex ? '24px' : '8px',
                          backgroundColor: idx === activeIndex ? '#D4A853' : 'rgba(255,255,255,0.16)',
                        }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 hover:border-white/25 text-[#D1DBD6] cursor-pointer transition-colors"
                    >
                      &larr; Prev
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      className="px-3.5 py-1.5 rounded-lg bg-[#D4A853] hover:bg-[#C19440] text-[#070E0D] font-semibold cursor-pointer transition-colors"
                    >
                      Next &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
}
