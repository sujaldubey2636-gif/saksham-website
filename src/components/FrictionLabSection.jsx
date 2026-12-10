import React from 'react';
import { LAB_METRICS } from '../data/frictionLabData';
import ScratchRevealStamp from './ScratchRevealStamp';
import BottleneckFanDeck from './BottleneckFanDeck';
import FrictionDirectory from './FrictionDirectory';

export default function FrictionLabSection({ onScopeProblem, onClaimAudit }) {
  const handleJumpToDeck = () => {
    document.getElementById('bottleneck-deck')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJumpToDirectory = () => {
    document.getElementById('bottleneck-directory')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="friction-lab"
      className="scroll-mt-24 w-full bg-[#121316] border-b border-white/[0.06] overflow-x-clip"
    >
      {/* 1. Tactile Blueprint Editorial Header + Interactive Scratch-to-Reveal Audit Stamp */}
      <div className="relative py-20 lg:py-24 px-6 sm:px-10 lg:px-16">
        <div aria-hidden="true" className="absolute inset-0 spatial-grid-bg opacity-75 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left 7 Cols: Stepped Editorial Headline + Angled Business Reality Stamps */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="pill-eyebrow">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E58E26]" />
                Interactive Growth Lab
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#8A919E]">
                Built Around Founder Pain Points
              </span>
            </div>

            {/* Signature Split-Wordmark Stamp Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-['Bricolage_Grotesque',sans-serif] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.04]">
              Stop tolerating tech that{' '}
              <span className="inline-block px-2.5 py-0.5 mx-0.5 bg-[#E58E26] text-[#121316] -rotate-1 rounded-md shadow-md">
                slowly
              </span>{' '}
              leaks customers.
            </h2>

            <p className="text-base sm:text-lg text-[#9BA3B0] max-w-2xl leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
              Instead of guessing what slows conversions down, explore the exact engineering bottlenecks founders bring to Team SAKSHAM — or scratch the founder pass on the right for a complimentary 24-hour teardown.
            </p>

            {/* Quick Navigation Split Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={handleJumpToDeck}
                className="btn-primary rounded-xl text-xs sm:text-sm px-5 py-3 flex items-center gap-2 cursor-pointer"
              >
                <span>Explore Top 10 Bottlenecks</span>
                <span>&darr;</span>
              </button>
              <button
                type="button"
                onClick={handleJumpToDirectory}
                className="btn-secondary rounded-xl text-xs sm:text-sm px-5 py-3 flex items-center gap-2 cursor-pointer"
              >
                <span>Browse Full Directory</span>
              </button>
            </div>

            {/* Tactile Editorial Cutout Tags (Inspired by physical stamp/tag collages) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
              <div className="p-4 rounded-xl bg-[#1A1C21] border border-white/10 -rotate-1 shadow-lg">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#ffcf70] mb-1">
                  Bounce Reality
                </div>
                <div className="text-sm font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC] leading-snug">
                  60%+ buyers leave slow sites in under 5 seconds.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] text-[#121316] rotate-1 shadow-lg">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#b45309] font-bold mb-1">
                  Zero Agency Fog
                </div>
                <div className="text-sm font-['Bricolage_Grotesque',sans-serif] font-bold leading-snug">
                  See clickable staging links every 3 days, not excuses.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1A1C21] border border-[#4cd7f6]/30 -rotate-1 shadow-lg">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#4cd7f6] mb-1">
                  Automated Trust
                </div>
                <div className="text-sm font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC] leading-snug">
                  Turn manual WhatsApp chasing into clean booking flows.
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Interactive Postage-Stamp Scratch-to-Reveal Card */}
          <div id="scratch-audit-pass" className="lg:col-span-5 flex flex-col items-center">
            <ScratchRevealStamp onClaimAudit={onClaimAudit} />
          </div>
        </div>
      </div>

      {/* 2. Solid 3-Column Credibility Metrics Divider Bar */}
      <div className="w-full bg-[#0b0c0f] border-y border-white/[0.08] px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
          {LAB_METRICS.map((metric) => (
            <div key={metric.label} className="py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full border flex items-center justify-center shrink-0"
                style={{
                  borderColor: `${metric.accent}45`,
                  color: metric.accent,
                  backgroundColor: `${metric.accent}10`,
                }}
              >
                <span className="material-symbols-outlined text-[20px]">{metric.icon}</span>
              </div>
              <div>
                <div className="font-mono text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#F8FAFC]">
                  {metric.label}
                </div>
                <div className="text-xs text-[#8A919E] mt-0.5 font-['IBM_Plex_Sans',sans-serif]">
                  {metric.sublabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Radial Fanned Swipeable Top-10 Bottleneck Deck */}
      <div
        id="bottleneck-deck"
        className="scroll-mt-24 py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#0d0e11] border-b border-white/[0.06] overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto">
          <BottleneckFanDeck onSolveBottleneck={onScopeProblem} />
        </div>
      </div>

      {/* 4. Filterable Expandable All-Problems Directory */}
      <div
        id="bottleneck-directory"
        className="scroll-mt-24 py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#121316]"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-16">
          <FrictionDirectory onSolveBottleneck={onScopeProblem} />

          {/* 5. Signature Halftone Blueprint Closing Banner (Inspired by "START BUILDING NOW") */}
          <div
            className="relative rounded-2xl border border-[#E58E26]/35 p-8 sm:p-12 overflow-hidden"
            style={{
              backgroundColor: '#16181f',
              backgroundImage: 'radial-gradient(rgba(229, 142, 38, 0.16) 1.25px, transparent 1.25px)',
              backgroundSize: '18px 18px',
            }}
          >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#ffcf70] mb-2">
                  Ready To Replace Friction With Revenue?
                </div>
                <h3 className="font-['Bricolage_Grotesque',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[0.98] text-[#F8FAFC]">
                  Stop Patching.
                  <br />
                  <span className="text-[#E58E26]">Start Shipping.</span>
                </h3>
              </div>

              <div className="lg:col-span-6 flex flex-col gap-5">
                <p className="text-sm sm:text-base text-[#cbd5e1] leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                  Every bottleneck in this lab can be mapped into a clean milestone sprint. Pick your architecture scope below or unlock the complimentary founder audit stamp above to get started today.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn-primary rounded-xl text-xs sm:text-sm px-5 py-3 flex items-center gap-2 cursor-pointer"
                  >
                    <span>Configure My Scope</span>
                    <span>&rarr;</span>
                  </button>
                  <button
                    type="button"
                    onClick={onClaimAudit}
                    className="btn-secondary rounded-xl text-xs sm:text-sm px-5 py-3 flex items-center gap-2 cursor-pointer border-white/20"
                  >
                    <span>Talk Directly To Saksham</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
