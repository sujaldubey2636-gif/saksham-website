import React, { useState } from 'react';
import Card3D from './Card3D';

const FAQ_ITEMS = [
  {
    q: 'How do milestone payments protect me?',
    a: 'You never pay the full amount blindly upfront. Every project starts with a fixed written scope and is split into clear milestones — you test the live working build on a staging link and sign off before releasing the final payout.',
  },
  {
    q: 'What if I want design or text changes mid-project?',
    a: 'We share live clickable staging previews every 3 days specifically so you can inspect pages on your own phone and request layout, copy, or color adjustments directly with Saksham on WhatsApp.',
  },
  {
    q: 'Who owns the code, domain, and hosting accounts?',
    a: 'You own 100% of everything. Your GitHub repository, domain DNS, and hosting deployment stay under your credentials from day one — zero proprietary lock-in or mandatory monthly retainers.',
  },
  {
    q: 'What happens if a bug or update comes up after launch?',
    a: 'Every launch includes 30 days of complimentary post-launch care covering bug fixes, speed checks, and minor content tweaks. After 30 days, you can request updates pay-as-you-need or manage it independently.',
  },
];

export default function OnboardingFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq-section"
      className="scroll-mt-24 w-full py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-white/[0.06]"
    >
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 text-left animate-on-scroll">
          <span className="pill-eyebrow mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6]" />
            Zero-Surprise FAQ
          </span>
          <h2 className="text-3xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F8FAFC]">
            Common onboarding questions, answered clearly.
          </h2>
          <p className="text-base text-[#9BA3B0] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
            Everything you should know about payments, code ownership, and post-launch support before we start.
          </p>
        </header>

        <div className="space-y-4 perspective-1200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = idx === openIndex;
            return (
              <Card3D
                key={item.q}
                maxTilt={3}
                glare={false}
                scale={1.01}
                borderGlow={true}
                glowColor={isOpen ? 'rgba(229,142,38,0.5)' : 'rgba(76,215,246,0.35)'}
                className="rounded-xl"
              >
                <div
                  className={`rounded-xl border transition-colors duration-300 ${
                    isOpen
                      ? 'bg-[#1D2028] border-[#E58E26]/50'
                      : 'bg-[#1A1C21] border-[#2A2D35] hover:border-[#8A919E]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[#F0F1F3] font-['Bricolage_Grotesque',sans-serif]">
                      {item.q}
                    </span>
                    <span
                      className={`material-symbols-outlined text-[20px] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#E58E26]' : 'text-[#8A919E]'
                      }`}
                    >
                      expand_more
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 border-t border-[#2A2D35]/60 animate-fade-in">
                      <p className="text-sm sm:text-base text-[#9BA3B0] leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                        {item.a}
                      </p>
                    </div>
                  )}
                </div>
              </Card3D>
            );
          })}
        </div>
      </div>
    </section>
  );
}
