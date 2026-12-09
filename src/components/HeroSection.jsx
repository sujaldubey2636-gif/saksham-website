import React, { lazy, Suspense, useState } from 'react';
import Card3D from './Card3D';
import lifeFirstPreview from '../assets/life-first-healthcare.jpg';

const HeroScene3D = lazy(() => import('./HeroScene3D'));

const TRUST_FEATURES = {
  github: {
    key: 'github',
    label: 'Day-1 GitHub',
    badge: 'OWNERSHIP GUARANTEE',
    accent: '#ffcf70',
    icon: 'folder_managed',
    title: '100% Source Code in Your GitHub From Day 1',
    detail:
      'Your private GitHub repository is created under your ownership before coding begins — never locked behind agency retainers.',
  },
  speed: {
    key: 'speed',
    label: '99+ Speed',
    badge: 'PERFORMANCE TARGET',
    accent: '#10b981',
    icon: 'bolt',
    title: 'Sub-Second Loads & Clean Architecture',
    detail:
      'Zero bloated themes or fragile plugins. Clean React + edge builds load near ~0.4s so visitors trust your site and convert.',
  },
  demos: {
    key: 'demos',
    label: '3-Day Demos',
    badge: 'TRANSPARENT PROGRESS',
    accent: '#4cd7f6',
    icon: 'devices',
    title: 'Live Working Staging Previews Every 72 Hours',
    detail:
      'Never wait weeks in the dark. Inspect real clickable URLs on your phone every 3 days and sign off milestones before final payout.',
  },
};

export default function HeroSection() {
  const [activeFeature, setActiveFeature] = useState(null);
  const [calmMode, setCalmMode] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featureData = activeFeature ? TRUST_FEATURES[activeFeature] : null;

  return (
    <section className="relative w-full min-h-[100vh] flex items-end lg:items-center bg-[#0d0f14] text-[#F0F1F3] px-6 sm:px-10 lg:px-16 pb-12 pt-[270px] sm:pt-[320px] lg:pt-28 lg:pb-16 border-b border-white/[0.06] overflow-hidden">
      {/* Natural 3D Sun & Lit Topographic Horizon Canvas */}
      <div className="absolute inset-0 z-0 animate-fade-in">
        <Suspense fallback={<div className="w-full h-full bg-[#0d0f14]" />}>
          <HeroScene3D
            activeFeature={activeFeature}
            calmMode={calmMode}
            onSelectFeature={(key) => setActiveFeature((prev) => (prev === key ? null : key))}
          />
        </Suspense>
      </div>

      {/* Left-only gentle readability scrim + seamless bottom edge blend into #121316 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full lg:w-[46%] bg-gradient-to-r from-[#0d0f14]/80 via-[#0d0f14]/30 to-transparent z-[1]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#121316] to-transparent z-[1]"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end lg:items-stretch pointer-events-none">
        {/* Left Column: Clean Spatial Headline, Pitch & CTAs (6 cols) */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center text-left pointer-events-none lg:py-6">
          <div className="pill-eyebrow mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[#E5E9F0]">Direct Senior Engineering &bull; Open for Builds</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight text-[#F8FAFC] leading-[1.07] font-['Bricolage_Grotesque',sans-serif] drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            We build the systems that grow your business —{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffcf70] via-[#E58E26] to-[#4cd7f6]">
              crafted for trust.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#C2C8D2] max-w-xl leading-relaxed font-['IBM_Plex_Sans',sans-serif] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Zero account managers, zero bloated retainers, zero outsourcing. Work directly with Saksham, review live staging builds every 3 days, and own 100% of your GitHub repository from day one.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => scrollToSection('contact-section')}
              onMouseEnter={() => window.triggerHyperdrive && window.triggerHyperdrive(true)}
              onMouseLeave={() => window.triggerHyperdrive && window.triggerHyperdrive(false)}
              className="btn-primary px-6 py-3.5 rounded-xl text-sm shadow-[0_10px_30px_rgba(229,142,38,0.28)] cursor-pointer select-none"
            >
              Start Your Project &rarr;
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('onboarding-section')}
              onMouseEnter={() => window.triggerHyperdrive && window.triggerHyperdrive(true)}
              onMouseLeave={() => window.triggerHyperdrive && window.triggerHyperdrive(false)}
              className="btn-secondary px-5 py-3.5 rounded-xl text-sm backdrop-blur-md bg-[#161922]/80 border-white/10 hover:border-[#ffcf70]/50 cursor-pointer select-none flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-[#4cd7f6]">verified</span>
              <span>How Onboarding Works</span>
            </button>
          </div>

          <div className="mt-9 pt-5 border-t border-white/10 w-full flex flex-wrap items-center gap-6 sm:gap-8 font-mono">
            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-[#ffcf70]">100%</div>
              <div className="text-[11px] text-[#9BA3B0] uppercase tracking-wider leading-tight">
                Code Ownership
              </div>
            </div>

            <div className="hidden sm:block h-6 w-px bg-white/10" />

            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-emerald-400">99+</div>
              <div className="text-[11px] text-[#9BA3B0] uppercase tracking-wider leading-tight">
                PageSpeed Score
              </div>
            </div>

            <div className="hidden sm:block h-6 w-px bg-white/10" />

            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-[#4cd7f6]">3-Day</div>
              <div className="text-[11px] text-[#9BA3B0] uppercase tracking-wider leading-tight">
                Live Demo Cycles
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Clear Stage for Natural 3D Sun + Compact Translucent Proof Dock (6 cols) */}
        <div className="lg:col-span-6 flex flex-col justify-end items-stretch lg:items-end lg:min-h-[520px] pointer-events-none">
          <div className="w-full max-w-md pointer-events-auto perspective-1200">
            <Card3D
              maxTilt={6}
              glare={true}
              scale={1.015}
              borderGlow={true}
              glowColor="rgba(255,207,112,0.5)"
              className="rounded-2xl"
            >
              <div className="glass-3d-panel rounded-2xl border border-white/10 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
                {/* Interactive Pill Tabs Synced With Sculpted Orbital Orbs */}
                <div className="flex flex-wrap items-center gap-1.5 pb-3 mb-3 border-b border-white/[0.08] font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setActiveFeature(null)}
                    className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                      activeFeature === null
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-white/[0.03] text-[#9BA3B0] border border-white/[0.06] hover:text-[#F0F1F3]'
                    }`}
                  >
                    Live Client
                  </button>
                  {Object.values(TRUST_FEATURES).map((feat) => (
                    <button
                      key={feat.key}
                      type="button"
                      onClick={() => setActiveFeature(feat.key)}
                      className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                        activeFeature === feat.key
                          ? 'bg-[#E58E26]/20 text-[#ffcf70] border border-[#E58E26]/50'
                          : 'bg-white/[0.03] text-[#9BA3B0] border border-white/[0.06] hover:text-[#F0F1F3]'
                      }`}
                    >
                      {feat.label}
                    </button>
                  ))}
                </div>

                {!featureData ? (
                  <div className="flex items-center gap-3.5 animate-fade-in">
                    <a
                      href="https://life-first-healthcare.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-24 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 group relative"
                    >
                      <img
                        src={lifeFirstPreview}
                        alt="Life First Healthcare website preview"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </a>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">
                          Verified Live Ship
                        </span>
                      </div>
                      <div className="text-sm font-bold text-white truncate font-['Bricolage_Grotesque',sans-serif] mt-0.5">
                        Life First Healthcare
                      </div>
                      <div className="text-[11px] text-[#9BA3B0] truncate font-mono">
                        2000+ Families &bull; Milestone Approved
                      </div>
                    </div>

                    <a
                      href="https://life-first-healthcare.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-xl bg-[#E58E26] hover:bg-[#d07e1e] text-[#121316] text-xs font-mono font-semibold flex items-center gap-1 transition-colors shrink-0"
                    >
                      <span>Live</span>
                      <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                    </a>
                  </div>
                ) : (
                  <div className="flex items-start gap-3 animate-fade-in">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                      style={{
                        backgroundColor: `${featureData.accent}18`,
                        color: featureData.accent,
                        border: `1px solid ${featureData.accent}40`,
                      }}
                    >
                      <span className="material-symbols-outlined text-[20px]">{featureData.icon}</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: featureData.accent }}>
                        {featureData.badge}
                      </div>
                      <div className="text-sm font-bold text-white font-['Bricolage_Grotesque',sans-serif] mt-0.5">
                        {featureData.title}
                      </div>
                      <p className="text-xs text-[#9BA3B0] mt-1 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                        {featureData.detail}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-3 pt-3 border-t border-white/[0.08] grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                  <button
                    type="button"
                    onClick={() => setActiveFeature('github')}
                    className={`rounded-lg px-2 py-1.5 border transition-colors cursor-pointer ${
                      activeFeature === 'github'
                        ? 'bg-[#E58E26]/15 border-[#E58E26]/60'
                        : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <span className="text-[#ffcf70] block font-semibold">DAY 01</span>
                    <span className="text-[#9BA3B0]">Your GitHub</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFeature('demos')}
                    className={`rounded-lg px-2 py-1.5 border transition-colors cursor-pointer ${
                      activeFeature === 'demos'
                        ? 'bg-[#4cd7f6]/15 border-[#4cd7f6]/60'
                        : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <span className="text-[#4cd7f6] block font-semibold">DAY 03</span>
                    <span className="text-[#9BA3B0]">Live Staging</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFeature('speed')}
                    className={`rounded-lg px-2 py-1.5 border transition-colors cursor-pointer ${
                      activeFeature === 'speed'
                        ? 'bg-emerald-500/15 border-emerald-500/60'
                        : 'bg-white/[0.02] border-white/[0.06] hover:border-white/20'
                    }`}
                  >
                    <span className="text-emerald-400 block font-semibold">LAUNCH</span>
                    <span className="text-[#9BA3B0]">99+ &amp; Care</span>
                  </button>
                </div>
              </div>
            </Card3D>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[10px] font-mono text-[#8A919E]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.triggerSolarPulse && window.triggerSolarPulse()}
                  className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 hover:border-[#ffcf70]/50 text-[#ffcf70] transition-colors cursor-pointer"
                >
                  Pulse Flare &#9889;
                </button>
                <button
                  type="button"
                  onClick={() => setCalmMode((prev) => !prev)}
                  className={`px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                    calmMode
                      ? 'bg-[#4cd7f6]/15 border-[#4cd7f6]/45 text-[#4cd7f6]'
                      : 'bg-white/[0.04] border-white/10 hover:border-white/25 text-[#9BA3B0]'
                  }`}
                >
                  {calmMode ? 'Calm Orbit: On' : 'Calm Orbit'}
                </button>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('work-section')}
                className="text-[#ffcf70] hover:underline cursor-pointer"
              >
                Case studies &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
