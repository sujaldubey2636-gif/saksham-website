import React, { useState } from 'react';
import Card3D from './Card3D';

const ONBOARDING_STEPS = [
  {
    step: '01',
    timing: 'Day 1 · 15 Mins',
    title: 'Scope Lock & Fixed Quote',
    shortDesc: 'Align on exact pages, features, timeline, and fixed milestone pricing with zero sales scripts.',
    accent: '#E58E26',
    icon: 'handshake',
    deliverables: [
      'Written feature blueprint & technical stack',
      'Locked delivery schedule (7-day or 14-day sprint)',
      'Fixed milestone quote with zero hourly billing surprises',
    ],
    protection: 'You approve the full blueprint and price before any kickoff milestone begins.',
    clientEffort: 'One 15-minute call or WhatsApp chat.',
  },
  {
    step: '02',
    timing: 'Day 2 · Setup',
    title: 'Your Repo & Live Link',
    shortDesc: 'Private GitHub repository created under your ownership plus a live private preview URL.',
    accent: '#4cd7f6',
    icon: 'folder_managed',
    deliverables: [
      'Private GitHub repository initialized in your name',
      'Live staging URL active so you track progress anytime',
      'Direct WhatsApp engineering line straight with Saksham',
    ],
    protection: '100% source code ownership from day one — zero agency lock-in ever.',
    clientEffort: 'Share logo/brand assets (or let us draft copy).',
  },
  {
    step: '03',
    timing: 'Every 72 Hours',
    title: '3-Day Working Demos',
    shortDesc: 'Test real clickable pages on your phone and laptop every 3 days and request tweaks directly.',
    accent: '#10b981',
    icon: 'devices',
    deliverables: [
      'Clickable live staging updates every 72 hours',
      'Mobile + desktop responsive polish before sign-off',
      'Direct revision loop — zero waiting weeks for small edits',
    ],
    protection: 'Each milestone is marked complete only after you test it and approve.',
    clientEffort: '10 minutes reviewing the link on your phone.',
  },
  {
    step: '04',
    timing: 'Launch + 30 Days',
    title: 'Verified Launch & Care',
    shortDesc: 'Domain & SSL deployment, speed verification, full handoff, and 30 days of included post-launch care.',
    accent: '#d0bcff',
    icon: 'rocket_launch',
    deliverables: [
      'Custom domain, DNS & SSL verification',
      'SEO meta tags, analytics setup, and speed QA',
      '30 days of complimentary bug fixes & content tweaks',
    ],
    protection: 'Full handoff documentation + 30-day hypercare guarantee after launch.',
    clientEffort: 'Open your live site and start converting customers.',
  },
];

export default function OnboardingJourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = ONBOARDING_STEPS[activeIndex];

  const whatsappUrl =
    'https://wa.me/919867781756?text=' +
    encodeURIComponent(
      'Hi Saksham, I reviewed your 4-step onboarding flow and would like to start Step 01 for my project.'
    );

  return (
    <section
      id="onboarding-section"
      className="scroll-mt-24 relative w-full py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-white/[0.06] overflow-hidden"
    >
      {/* Subtle Architectural Spatial Grid Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 spatial-grid-bg opacity-65" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 animate-on-scroll">
          <div className="max-w-2xl text-left">
            <span className="pill-eyebrow mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E58E26]" />
              Transparent Onboarding
            </span>
            <h2 className="text-3xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F0F1F3]">
              From idea to live launch —{' '}
              <span className="text-[#8A919E]">built around visibility.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl spatial-card font-mono text-xs text-emerald-300 shrink-0">
            <span className="material-symbols-outlined text-[18px] text-emerald-400">verified_user</span>
            <span>Milestone Approval &bull; Never Pay Blindly</span>
          </div>
        </header>

        {/* Modern Interactive 3D Split Feature Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Rail: 4 Interactive Step Selectors (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {ONBOARDING_STEPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                    isSelected
                      ? 'spatial-card border-white/20 shadow-[0_14px_34px_rgba(0,0,0,0.55)]'
                      : 'bg-white/[0.015] border-white/[0.06] hover:bg-white/[0.04] hover:border-white/15'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: isSelected ? `${item.accent}22` : 'rgba(255,255,255,0.03)',
                      color: isSelected ? item.accent : '#8A919E',
                      border: `1px solid ${isSelected ? `${item.accent}55` : 'rgba(255,255,255,0.08)'}`,
                    }}
                  >
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="text-[11px] font-mono uppercase tracking-wider font-semibold"
                        style={{ color: isSelected ? item.accent : '#8A919E' }}
                      >
                        Step {item.step} &bull; {item.timing}
                      </span>
                      <span
                        className="text-xs font-mono transition-transform duration-300"
                        style={{ color: isSelected ? item.accent : '#6b7280' }}
                      >
                        &rarr;
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F0F1F3] mt-0.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#8A919E] mt-1 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                      {item.shortDesc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Viewport: Elevated 3D Client Assurance Inspector (7 cols) */}
          <div className="lg:col-span-7 perspective-1200 flex">
            <Card3D
              maxTilt={5}
              glare={true}
              scale={1.015}
              borderGlow={true}
              glowColor={`${current.accent}88`}
              className="w-full rounded-2xl"
            >
              <div className="h-full glass-3d-panel rounded-2xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between preserve-3d relative overflow-hidden">
                {/* Ambient corner spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-20 transition-colors duration-500"
                  style={{ backgroundColor: current.accent }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
                    <span
                      className="text-xs font-mono font-bold px-3 py-1 rounded-full"
                      style={{
                        backgroundColor: `${current.accent}20`,
                        color: current.accent,
                        border: `1px solid ${current.accent}45`,
                      }}
                    >
                      STEP {current.step} &bull; {current.timing}
                    </span>

                    <div className="flex items-center gap-2 font-mono text-[10px] text-[#8A919E]">
                      <span>HOLO PIPELINE</span>
                      <span
                        className="inline-block w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: current.accent }}
                      />
                    </div>
                  </div>

                  {/* Interactive 3D Milestone Orbital Progress Track */}
                  <div className="mt-5 mb-2 p-3.5 rounded-xl bg-[#0c0e14]/90 border border-white/[0.08] preserve-3d">
                    <div className="relative flex items-center justify-between px-2">
                      {/* Base Track */}
                      <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-0.5 bg-white/10 rounded-full" />
                      {/* Energized Laser Beam */}
                      <div
                        className="absolute left-6 top-1/2 -translate-y-1/2 h-0.5 rounded-full transition-all duration-500"
                        style={{
                          width: `calc(${(activeIndex / (ONBOARDING_STEPS.length - 1)) * 100}% - 12px)`,
                          background: `linear-gradient(90deg, #E58E26, ${current.accent})`,
                          boxShadow: `0 0 12px ${current.accent}`,
                        }}
                      />

                      {ONBOARDING_STEPS.map((s, idx) => {
                        const isActiveNode = idx === activeIndex;
                        const isCompleted = idx < activeIndex;
                        return (
                          <button
                            key={s.step}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className="relative z-10 flex flex-col items-center gap-1.5 cursor-pointer group"
                          >
                            <div
                              className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-mono font-bold transition-all duration-300 border"
                              style={{
                                transform: isActiveNode ? 'scale(1.14) translateZ(16px)' : 'scale(1)',
                                backgroundColor: isActiveNode
                                  ? s.accent
                                  : isCompleted
                                    ? `${s.accent}28`
                                    : '#151821',
                                color: isActiveNode ? '#121316' : isCompleted ? s.accent : '#8A919E',
                                borderColor: isActiveNode || isCompleted ? s.accent : 'rgba(255,255,255,0.12)',
                                boxShadow: isActiveNode ? `0 0 20px ${s.accent}66` : 'none',
                              }}
                            >
                              {isCompleted ? '✓' : s.step}
                            </div>
                            <span
                              className="text-[9px] font-mono hidden sm:block transition-colors"
                              style={{ color: isActiveNode ? '#F8FAFC' : '#8A919E' }}
                            >
                              {s.timing.split('·')[0].trim()}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC] mt-6">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[#9BA3B0] mt-2 font-['IBM_Plex_Sans',sans-serif]">
                    What you receive and how your investment stays protected during this stage:
                  </p>

                  <ul className="space-y-3 mt-6 depth-layer-1">
                    {current.deliverables.map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-[#F0F1F3] font-['IBM_Plex_Sans',sans-serif]"
                      >
                        <span className="material-symbols-outlined text-[18px] text-emerald-400 mt-0.5 shrink-0">
                          check_circle
                        </span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10 mt-6 pt-6 border-t border-white/[0.08] flex flex-col gap-4">
                  <div className="p-4 rounded-xl bg-[#0e1015]/80 border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[15px]">shield</span>
                        <span>Risk Protection</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F0F1F3] mt-1 font-['IBM_Plex_Sans',sans-serif]">
                        {current.protection}
                      </p>
                    </div>
                    <div className="text-left sm:text-right font-mono shrink-0 border-t sm:border-t-0 sm:border-l border-white/10 pt-2 sm:pt-0 sm:pl-4">
                      <span className="text-[10px] text-[#8A919E] block uppercase">Your Effort</span>
                      <span className="text-xs text-[#ffcf70]">{current.clientEffort}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 rounded-xl text-xs py-3 text-center"
                    >
                      Start Step 01 on WhatsApp &rarr;
                    </a>
                    <button
                      type="button"
                      onClick={() => document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth' })}
                      className="btn-secondary rounded-xl text-xs py-3 border-white/10 cursor-pointer"
                    >
                      Scope Estimator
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
