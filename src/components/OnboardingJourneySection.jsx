import React, { useState } from 'react';
import Card3D from './Card3D';

const ONBOARDING_STEPS = [
  {
    step: '01',
    timing: 'Day 1 · 15 Mins',
    title: 'Scope Lock & Fixed Quote',
    shortDesc: 'Zero sales scripts. We align on exact pages, features, timeline, and fixed milestone pricing.',
    accent: '#E58E26',
    icon: 'handshake',
    deliverables: [
      'Written feature checklist & architecture plan',
      'Locked delivery timeline (7-day or 14-day sprint)',
      'Fixed milestone quote with zero surprise hourly billing',
    ],
    protection: 'You approve the full blueprint and price before any kickoff milestone begins.',
    clientEffort: 'One 15-minute call or WhatsApp voice/text chat.',
  },
  {
    step: '02',
    timing: 'Day 2 · Setup',
    title: 'Your Repo & Live Link',
    shortDesc: 'We initialize your GitHub repository and live private staging URL so everything stays in your control.',
    accent: '#4cd7f6',
    icon: 'folder_managed',
    deliverables: [
      'Private GitHub repository created under your ownership',
      'Live preview URL deployed so you never wonder what is built',
      'Direct WhatsApp engineering channel straight with Saksham',
    ],
    protection: '100% source code ownership from day one — zero agency lock-in ever.',
    clientEffort: 'Share logo/brand details (or let us draft copy for you).',
  },
  {
    step: '03',
    timing: 'Every 72 Hours',
    title: '3-Day Working Demos',
    shortDesc: 'Test real working pages on your phone and laptop every 3 days and request revisions directly.',
    accent: '#10b981',
    icon: 'devices',
    deliverables: [
      'Clickable staging updates shipped every 3 days',
      'Mobile + desktop responsive polish before sign-off',
      'Direct revision loop — zero waiting weeks for small edits',
    ],
    protection: 'Each milestone is only marked complete after you test it and say you love it.',
    clientEffort: '10 mins testing the preview link on your phone.',
  },
  {
    step: '04',
    timing: 'Launch + 30 Days',
    title: 'Verified Launch & Care',
    shortDesc: 'Custom domain + SSL setup, sub-second speed audit, and 30 days of included post-launch care.',
    accent: '#d0bcff',
    icon: 'rocket_launch',
    deliverables: [
      'Live deployment, domain DNS & SSL verification',
      'SEO meta tags, analytics hookup, and mobile speed check',
      '30 days of complimentary bug fixes & content tweaks',
    ],
    protection: 'Full handoff documentation + 30-day hypercare guarantee after launch.',
    clientEffort: 'Click through your live website and start onboarding customers.',
  },
];

export default function OnboardingJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ONBOARDING_STEPS[activeIndex];

  const whatsappUrl =
    'https://wa.me/919867781756?text=' +
    encodeURIComponent('Hi Saksham, I reviewed your 4-step onboarding flow and would like to start Step 01 for my project.');

  return (
    <section
      id="onboarding-section"
      className="scroll-mt-24 w-full py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-[#2A2D35]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 animate-on-scroll">
          <div className="max-w-2xl text-left">
            <span className="text-xs font-mono text-[#E58E26] uppercase tracking-widest mb-3 block">
              // TRANSPARENT ONBOARDING
            </span>
            <h2 className="text-3xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F0F1F3]">
              How we take you from idea to live product —{' '}
              <span className="text-[#8A919E]">with zero guesswork.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#1A1C21] border border-emerald-500/30 font-mono text-xs text-emerald-300 shrink-0">
            <span className="material-symbols-outlined text-[18px] text-emerald-400">verified_user</span>
            <span>Milestone Approval &bull; Never Pay Blindly</span>
          </div>
        </header>

        {/* 4 Interactive 3D Step Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 perspective-1200">
          {ONBOARDING_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <Card3D
                key={item.step}
                maxTilt={9}
                glare={true}
                scale={1.03}
                borderGlow={true}
                glowColor={`${item.accent}aa`}
                className="h-full rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`w-full h-full text-left rounded-xl p-6 flex flex-col justify-between border transition-all duration-300 cursor-pointer preserve-3d ${
                    isSelected
                      ? 'bg-[#1D2028] border-[#E58E26]/70 shadow-[0_18px_40px_rgba(0,0,0,0.55)]'
                      : 'bg-[#1A1C21] border-[#2A2D35] hover:border-[#8A919E]/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center depth-layer-1"
                        style={{
                          backgroundColor: `${item.accent}18`,
                          color: item.accent,
                          border: `1px solid ${item.accent}40`,
                        }}
                      >
                        <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: isSelected ? `${item.accent}25` : '#121316',
                          color: isSelected ? item.accent : '#8A919E',
                          border: `1px solid ${isSelected ? `${item.accent}60` : '#2A2D35'}`,
                        }}
                      >
                        STEP {item.step}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono text-[#8A919E] uppercase tracking-wider mb-1.5">
                      {item.timing}
                    </div>
                    <h3 className="text-lg font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F0F1F3]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#8A919E] mt-2.5 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                      {item.shortDesc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#2A2D35]/80 flex items-center justify-between text-[11px] font-mono">
                    <span style={{ color: isSelected ? item.accent : '#8A919E' }}>
                      {isSelected ? 'Inspecting details below' : 'Click to inspect'}
                    </span>
                    <span style={{ color: item.accent }}>&rarr;</span>
                  </div>
                </button>
              </Card3D>
            );
          })}
        </div>

        {/* Interactive 3D Client Assurance Inspector */}
        <div className="mt-8">
          <Card3D
            maxTilt={3}
            glare={true}
            scale={1.01}
            borderGlow={true}
            glowColor={`${current.accent}80`}
            className="rounded-2xl"
          >
            <div className="glass-3d-panel rounded-2xl border border-[#2A2D35] p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left: Step Deliverables */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="text-xs font-mono font-bold px-2.5 py-1 rounded"
                      style={{
                        backgroundColor: `${current.accent}20`,
                        color: current.accent,
                        border: `1px solid ${current.accent}45`,
                      }}
                    >
                      STEP {current.step} &bull; {current.timing}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F0F1F3]">
                      {current.title} — What You Receive
                    </h3>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {current.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-sm text-[#F0F1F3] font-['IBM_Plex_Sans',sans-serif]">
                        <span className="material-symbols-outlined text-[18px] text-emerald-400 mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Client Protection & Action */}
                <div className="lg:col-span-5 flex flex-col gap-4 p-5 rounded-xl bg-[#121316]/90 border border-[#2A2D35]">
                  <div>
                    <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[15px]">shield</span>
                      <span>Your Risk Protection</span>
                    </div>
                    <p className="text-sm text-[#F0F1F3] mt-1.5 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                      {current.protection}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#2A2D35] flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[#8A919E]">Your Effort:</span>
                    <span className="text-[#F0F1F3] text-right">{current.clientEffort}</span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 text-xs py-2.5 text-center"
                    >
                      Start Step 01 on WhatsApp &rarr;
                    </a>
                    <button
                      type="button"
                      onClick={() => document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth' })}
                      className="btn-secondary text-xs py-2.5 cursor-pointer"
                    >
                      Scope Estimator
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
}
