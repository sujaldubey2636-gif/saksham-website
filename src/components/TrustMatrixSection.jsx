import React, { useState } from 'react';
import Card3D from './Card3D';

const COMPARISON_ROWS = [
  'Communication',
  'Turnaround',
  'Code Rights',
  'Pricing Model',
  'After Launch',
];

const TrustMatrixSection = () => {
  const [focusedRow, setFocusedRow] = useState(null);

  const sakshamItems = [
    'Direct senior engineer',
    '7-14 day delivery',
    '100% code ownership',
    'Fixed milestone pricing',
    '30-day post-launch support',
  ];

  const agencyItems = [
    'Junior account managers',
    '3-6 month timelines',
    'Proprietary lock-in',
    'Hourly billing surprises',
    'Expensive retainers',
  ];

  const freelancerItems = [
    'Often unavailable',
    'Unpredictable timelines',
    'Messy handoffs',
    'Pay per task',
    'No support guarantees',
  ];

  const renderRowClass = (idx, isSaksham = false) => {
    const isFocused = focusedRow === idx;
    const isDimmed = focusedRow !== null && focusedRow !== idx;
    return `flex items-start justify-between gap-2 rounded-lg px-2.5 py-2 -mx-2.5 transition-all duration-200 cursor-pointer ${
      isFocused
        ? isSaksham
          ? 'bg-[#D4A853]/15 ring-1 ring-[#D4A853]/45'
          : 'bg-white/[0.06] ring-1 ring-white/15'
        : isDimmed
          ? 'opacity-45'
          : 'hover:bg-white/[0.03]'
    }`;
  };

  return (
    <section className="w-full py-20 lg:py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto bg-[#070E0D] border-b border-white/[0.06]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 animate-on-scroll">
        <div className="flex flex-col gap-3 text-left max-w-2xl">
          <span className="pill-eyebrow self-start">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A853]" />
            Comparison
          </span>
          <h2 className="text-4xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F5F6F2]">
            The SAKSHAM difference
          </h2>
          <p className="text-lg text-[#9CA8A3] max-w-2xl mt-2">
            See how we stack up against traditional options. We believe in direct communication, speed, and complete transparency.
          </p>
        </div>

        {/* Simple Interactive Criterion Pill Strip */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] shrink-0">
          {COMPARISON_ROWS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onMouseEnter={() => setFocusedRow(idx)}
              onClick={() => setFocusedRow((prev) => (prev === idx ? null : idx))}
              className={`px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                focusedRow === idx
                  ? 'bg-[#D4A853] text-[#070E0D] border-[#D4A853] font-semibold'
                  : 'bg-[#081210] border-white/10 text-[#9CA8A3] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div
        onMouseLeave={() => setFocusedRow(null)}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 perspective-1200"
      >
        {/* Team SAKSHAM — Highlighted */}
        <Card3D maxTilt={6} glare={true} scale={1.02} borderGlow={true} glowColor="rgba(212,168,83,0.6)" className="animate-on-scroll rounded-2xl" style={{ transitionDelay: '0ms' }}>
          <div className="group spatial-card border border-[#D4A853]/55 ring-1 ring-[#D4A853]/20 hover:border-[#D4A853]/80 rounded-2xl p-8 flex flex-col gap-6 transition-all duration-500 h-full relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#D4A853]/10 rounded-full blur-3xl transition-all duration-700" />

            <div className="relative flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-['Bricolage_Grotesque',sans-serif] font-semibold text-[#F5F6F2]">Team SAKSHAM</h3>
                <span className="text-sm text-[#D4A853] mt-1 block font-mono">The modern partner</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#D4A853]/15 border border-[#D4A853]/40 text-[10px] font-mono font-semibold text-[#EBD29B] uppercase tracking-wider shrink-0">
                Recommended
              </span>
            </div>
            <ul className="flex flex-col gap-1.5 relative">
              {sakshamItems.map((item, i) => (
                <li
                  key={item}
                  onMouseEnter={() => setFocusedRow(i)}
                  onClick={() => setFocusedRow((prev) => (prev === i ? null : i))}
                  className={renderRowClass(i, true)}
                >
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#D4A853] mt-0.5 text-xl">check_circle</span>
                    <span className="text-[#F5F6F2] text-base">{item}</span>
                  </div>
                  <span className="text-[9px] font-mono text-[#EBD29B]/75 uppercase mt-1 hidden sm:inline">
                    {COMPARISON_ROWS[i]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Card3D>

        {/* Agencies */}
        <Card3D maxTilt={4} glare={false} scale={1.01} borderGlow={true} glowColor="rgba(244,63,94,0.22)" className="animate-on-scroll opacity-85 hover:opacity-100 transition-opacity" style={{ transitionDelay: '120ms' }}>
          <div className="group bg-[#0D1917] border border-[#1B332D] hover:border-rose-900/40 rounded-xl p-8 flex flex-col gap-6 transition-all duration-500 h-full">
            <div>
              <h3 className="text-lg font-['Bricolage_Grotesque',sans-serif] font-semibold text-[#F5F6F2]">Agencies</h3>
              <span className="text-sm text-[#6B7E77] mt-1 block font-mono">Traditional & slow</span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {agencyItems.map((item, i) => (
                <li
                  key={item}
                  onMouseEnter={() => setFocusedRow(i)}
                  onClick={() => setFocusedRow((prev) => (prev === i ? null : i))}
                  className={renderRowClass(i, false)}
                >
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#6B7E77] group-hover:text-rose-500/60 mt-0.5 text-xl transition-colors duration-300">cancel</span>
                    <span className="text-[#9CA8A3] text-base">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Card3D>

        {/* Freelancers */}
        <Card3D maxTilt={4} glare={false} scale={1.01} borderGlow={true} glowColor="rgba(244,63,94,0.22)" className="animate-on-scroll opacity-85 hover:opacity-100 transition-opacity" style={{ transitionDelay: '240ms' }}>
          <div className="group bg-[#0D1917] border border-[#1B332D] hover:border-rose-900/40 rounded-xl p-8 flex flex-col gap-6 transition-all duration-500 h-full">
            <div>
              <h3 className="text-lg font-['Bricolage_Grotesque',sans-serif] font-semibold text-[#F5F6F2]">Freelancers</h3>
              <span className="text-sm text-[#6B7E77] mt-1 block font-mono">Hit or miss</span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {freelancerItems.map((item, i) => (
                <li
                  key={item}
                  onMouseEnter={() => setFocusedRow(i)}
                  onClick={() => setFocusedRow((prev) => (prev === i ? null : i))}
                  className={renderRowClass(i, false)}
                >
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-[#6B7E77] group-hover:text-rose-500/60 mt-0.5 text-xl transition-colors duration-300">cancel</span>
                    <span className="text-[#9CA8A3] text-base">{item}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Card3D>
      </div>
    </section>
  );
};

export default TrustMatrixSection;
