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

const SCULPTURE_MODES = [
  { id: 'assemble', label: 'Full Suite', icon: 'laptop_mac' },
  { id: 'explode', label: 'Explode Layers', icon: 'layers' },
  { id: 'wave', label: 'Client Screen', icon: 'visibility' },
];

export default function HeroSection() {
  const [activeFeature, setActiveFeature] = useState(null);
  const [sculptureMode, setSculptureMode] = useState('assemble');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const featureData = activeFeature ? TRUST_FEATURES[activeFeature] : null;

  return (
    <section className="relative w-full min-h-[calc(100vh)] flex items-end lg:items-center bg-[#0c0e13] text-[#F0F1F3] px-6 sm:px-10 lg:px-16 pt-48 sm:pt-56 lg:pt-24 pb-10 lg:pb-12 border-b border-white/[0.06] overflow-hidden">
      {/* FULL-BLEED REALISTIC 3D STUDIO HARDWARE CANVAS (UI Overlaps Cleanly Above) */}
      <div className="absolute inset-0 z-[1]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 spatial-grid-bg opacity-40"
        />
        <Suspense
          fallback={
            <div className="w-full h-full flex items-center justify-center text-xs font-mono text-[#8A919E]">
              Initializing Studio 3D Showcase...
            </div>
          }
        >
          <HeroScene3D
            mode={sculptureMode}
            activeFeature={activeFeature}
            onSelectFeature={(key) => setActiveFeature((prev) => (prev === key ? null : key))}
          />
        </Suspense>
      </div>

      {/* Directional Atmospheric Contrast Scrim (Protects overlapping UI legibility without hiding 3D depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0c0e13]/95 via-[#0c0e13]/58 to-transparent lg:bg-gradient-to-r lg:from-[#0c0e13]/92 lg:via-[#0c0e13]/48 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 z-[2] bg-gradient-to-t from-[#121316] to-transparent"
      />

      {/* Overlapping Foreground Hero Interface (pointer-events-none allows 3D orbit drag anywhere in open space) */}
      <div className="relative z-10 pointer-events-none max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end lg:items-center">
        {/* Left Overlapping Editorial Glass Block */}
        <div className="lg:col-span-6 flex flex-col items-start justify-center text-left">
          <div className="pill-eyebrow mb-5 pointer-events-auto backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-[#E5E9F0]">Direct Senior Engineering &bull; Open for Builds</span>
          </div>

          <h1 className="pointer-events-auto text-4xl sm:text-5xl xl:text-[3.45rem] font-bold tracking-tight text-[#F8FAFC] leading-[1.07] font-['Bricolage_Grotesque',sans-serif] drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
            We build the systems that grow your business —{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffcf70] via-[#E58E26] to-[#4cd7f6]">
              crafted for trust.
            </span>
          </h1>

          <p className="pointer-events-auto mt-4 sm:mt-5 text-sm sm:text-lg text-[#D0D6E0] max-w-xl leading-relaxed font-['IBM_Plex_Sans',sans-serif] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Zero account managers, zero bloated retainers, zero outsourcing. Work directly with Saksham, inspect live staging builds every 3 days, and own 100% of your GitHub repository from day one.
          </p>

          <div className="pointer-events-auto mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('contact-section')}
              onMouseEnter={() => window.triggerHyperdrive && window.triggerHyperdrive(true)}
              onMouseLeave={() => window.triggerHyperdrive && window.triggerHyperdrive(false)}
              className="btn-primary px-6 py-3.5 rounded-xl text-sm shadow-[0_12px_34px_rgba(229,142,38,0.35)] cursor-pointer select-none"
            >
              Start Your Project &rarr;
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('onboarding-section')}
              onMouseEnter={() => window.triggerHyperdrive && window.triggerHyperdrive(true)}
              onMouseLeave={() => window.triggerHyperdrive && window.triggerHyperdrive(false)}
              className="btn-secondary px-5 py-3.5 rounded-xl text-sm bg-[#141720]/85 backdrop-blur-md border-white/15 hover:border-[#ffcf70]/55 cursor-pointer select-none flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px] text-[#4cd7f6]">verified</span>
              <span>How Onboarding Works</span>
            </button>
          </div>

          <div className="pointer-events-auto mt-7 sm:mt-8 pt-4 border-t border-white/15 w-full max-w-lg flex flex-wrap items-center gap-5 sm:gap-7 font-mono">
            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-[#ffcf70]">100%</div>
              <div className="text-[11px] text-[#B5BCC8] uppercase tracking-wider leading-tight">
                Code Ownership
              </div>
            </div>

            <div className="hidden sm:block h-6 w-px bg-white/15" />

            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-emerald-400">99+</div>
              <div className="text-[11px] text-[#B5BCC8] uppercase tracking-wider leading-tight">
                PageSpeed Score
              </div>
            </div>

            <div className="hidden sm:block h-6 w-px bg-white/15" />

            <div className="flex items-center gap-2.5">
              <div className="text-xl sm:text-2xl font-bold text-[#4cd7f6]">3-Day</div>
              <div className="text-[11px] text-[#B5BCC8] uppercase tracking-wider leading-tight">
                Live Demo Cycles
              </div>
            </div>
          </div>
        </div>

        {/* Right Floating HUD Column (Open top space reveals the 3D Titanium Suite; compact Dock sits bottom-right) */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-end">
          {/* Open Viewport Window directly over 3D Titanium Laptop, Mobile & Floating Trust Cards */}
          <div className="hidden lg:flex w-full h-[270px] xl:h-[300px] items-start justify-end pointer-events-none">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#13161E]/75 border border-white/10 text-[10px] font-mono text-[#B5BCC8] backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6] animate-pulse" />
              <span>Drag background to orbit &bull; Click floating 3D cards</span>
            </div>
          </div>

          {/* Interactive 3D Switcher Pill Overlapping Lower Canvas */}
          <div className="pointer-events-auto w-full max-w-md mb-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#12151D]/90 backdrop-blur-md border border-white/15 font-mono text-[10px] shadow-xl">
              {SCULPTURE_MODES.map((m) => {
                const isActive = sculptureMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSculptureMode(m.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#E58E26] text-[#121316] font-semibold shadow-sm'
                        : 'text-[#A0A8B8] hover:text-[#F0F1F3]'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[13px]">{m.icon}</span>
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => window.triggerSolarPulse && window.triggerSolarPulse()}
              className="px-2.5 py-1.5 rounded-xl bg-[#12151D]/90 backdrop-blur-md border border-[#4cd7f6]/35 hover:border-[#ffcf70]/60 text-[#4cd7f6] hover:text-[#ffcf70] font-mono text-[10px] transition-colors cursor-pointer shadow-lg"
            >
              Sync Pulse &#9889;
            </button>
          </div>

          {/* Overlapping Verified Client & Trust Proof Glass Card */}
          <div className="pointer-events-auto w-full max-w-md perspective-1200">
            <Card3D
              maxTilt={6}
              glare={true}
              scale={1.015}
              borderGlow={true}
              glowColor="rgba(255,207,112,0.5)"
              className="rounded-2xl"
            >
              <div className="glass-3d-panel rounded-2xl border border-white/15 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.75)]">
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
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
}
