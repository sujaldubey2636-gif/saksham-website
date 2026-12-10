import React, { useState, useEffect, useRef } from 'react';
import Card3D from './Card3D';

export default function BeforeAfterSection() {
  const [viewMode, setViewMode] = useState('wipe'); // 'wipe' | 'race'
  const [splitPct, setSplitPct] = useState(26); // % showing Legacy on left, SAKSHAM Clean Architecture on right
  const [isDraggingWipe, setIsDraggingWipe] = useState(false);

  const [isSimulating, setIsSimulating] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(3800);
  const rafRef = useRef(null);
  const wipeContainerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const updateWipeFromClientX = (clientX) => {
    const el = wipeContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, Math.round(rawPct))));
  };

  const runSimulation = () => {
    setViewMode('race');
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setIsSimulating(true);
    setElapsedMs(0);

    const startTime = performance.now();
    const duration = 3800;

    const step = (now) => {
      const elapsed = Math.min(duration, now - startTime);
      setElapsedMs(elapsed);

      if (elapsed < duration) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setIsSimulating(false);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const legacyPct = Math.min(100, Math.round((elapsedMs / 3800) * 100));
  const sakshamPct = Math.min(100, Math.round((elapsedMs / 400) * 100));
  const sakshamDone = elapsedMs >= 400;
  const legacyDone = elapsedMs >= 3800;

  return (
    <section className="w-full px-6 sm:px-10 lg:px-16 py-20 lg:py-28 bg-[#070E0D] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header + Interactive Speed Test & Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 text-left max-w-2xl">
            <span className="pill-eyebrow self-start mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Proof of Performance
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F5F6F2] font-['Bricolage_Grotesque',sans-serif]">
              Legacy agency bloat vs. SAKSHAM clean code.
            </h2>
            <p className="text-base text-[#9CA8A3] font-['IBM_Plex_Sans',sans-serif]">
              See why speed isn't a vanity metric — test the real-time load difference visitors experience on mobile.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#161922] border border-white/10 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setViewMode('wipe')}
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'wipe'
                    ? 'bg-[#D4A853] text-[#070E0D] font-semibold'
                    : 'text-[#9CA8A3] hover:text-white'
                }`}
              >
                Wipe Compare
              </button>
              <button
                type="button"
                onClick={() => setViewMode('race')}
                className={`px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'race'
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-[#9CA8A3] hover:text-white'
                }`}
              >
                Side-by-Side
              </button>
            </div>

            <button
              type="button"
              onClick={runSimulation}
              className="btn-primary rounded-xl text-xs px-5 py-3 shrink-0 flex items-center gap-2 cursor-pointer shadow-[0_8px_24px_rgba(212,168,83,0.25)]"
            >
              <span className="material-symbols-outlined text-[18px]">
                {isSimulating ? 'hourglass_top' : 'play_arrow'}
              </span>
              <span>
                {isSimulating
                  ? `Simulating... ${(elapsedMs / 1000).toFixed(1)}s`
                  : 'Simulate Live Load Speed'}
              </span>
            </button>
          </div>
        </div>

        {/* Comparison Board */}
        <div className="perspective-1200">
          <Card3D
            maxTilt={3}
            glare={true}
            scale={1.01}
            borderGlow={true}
            glowColor="rgba(212,168,83,0.45)"
            className="rounded-xl"
          >
            {viewMode === 'wipe' ? (
              <div className="w-full rounded-xl bg-[#0D1917] border border-[#1B332D] overflow-hidden shadow-2xl">
                {/* Quick Scrubber Preset Bar */}
                <div className="px-5 py-3 bg-[#0A1614] border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="text-[#9CA8A3]">
                    Drag the gold divider horizontally to inspect both architectures
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSplitPct(88)}
                      className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                        splitPct > 70
                          ? 'bg-rose-950/60 border-rose-500/50 text-rose-300'
                          : 'bg-white/[0.03] border-white/10 text-[#9CA8A3] hover:text-white'
                      }`}
                    >
                      Legacy Stack
                    </button>
                    <button
                      type="button"
                      onClick={() => setSplitPct(50)}
                      className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                        splitPct >= 40 && splitPct <= 60
                          ? 'bg-white/15 border-white/30 text-white'
                          : 'bg-white/[0.03] border-white/10 text-[#9CA8A3] hover:text-white'
                      }`}
                    >
                      50 / 50
                    </button>
                    <button
                      type="button"
                      onClick={() => setSplitPct(12)}
                      className={`px-2 py-0.5 rounded border cursor-pointer transition-colors ${
                        splitPct < 30
                          ? 'bg-emerald-500/15 border-emerald-500/45 text-emerald-300'
                          : 'bg-white/[0.03] border-white/10 text-[#9CA8A3] hover:text-white'
                      }`}
                    >
                      SAKSHAM Clean
                    </button>
                  </div>
                </div>

                {/* Overlapping Wipe Stage */}
                <div
                  ref={wipeContainerRef}
                  onMouseDown={(e) => {
                    setIsDraggingWipe(true);
                    updateWipeFromClientX(e.clientX);
                  }}
                  onMouseMove={(e) => {
                    if (isDraggingWipe) updateWipeFromClientX(e.clientX);
                  }}
                  onMouseUp={() => setIsDraggingWipe(false)}
                  onMouseLeave={() => setIsDraggingWipe(false)}
                  onTouchStart={(e) => {
                    if (e.touches[0]) updateWipeFromClientX(e.touches[0].clientX);
                  }}
                  onTouchMove={(e) => {
                    if (e.touches[0]) updateWipeFromClientX(e.touches[0].clientX);
                  }}
                  className="relative min-h-[380px] sm:min-h-[395px] select-none cursor-ew-resize overflow-hidden"
                  style={{ touchAction: 'pan-y' }}
                >
                  {/* Base Layer: Typical Agency / WordPress Bloated Stack */}
                  <div className="bg-[#1c1416] p-7 sm:p-12 min-h-[380px] sm:min-h-[395px] flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded bg-rose-950/50 text-rose-300 border border-rose-800/40 text-xs font-mono font-medium">
                        Typical Agency / WordPress Stack
                      </span>
                      <span className="text-[11px] font-mono text-rose-400">3.8s Load</span>
                    </div>

                    <div className="my-auto py-6 font-mono">
                      <div className="text-5xl sm:text-6xl font-bold text-rose-400">3.8s</div>
                      <div className="text-sm text-[#9CA8A3] mt-1">Severe mobile visitor drop-off</div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-8 pt-6 border-t border-rose-950/60">
                        <div>
                          <div className="text-xl font-bold text-rose-400">41/100</div>
                          <div className="text-[11px] text-[#9CA8A3]">PageSpeed Score</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-rose-300">2.8 MB</div>
                          <div className="text-[11px] text-[#9CA8A3]">45+ Plugins &amp; Trackers</div>
                        </div>
                        <div className="col-span-2 sm:col-span-1 flex items-center text-xs text-rose-400">
                          &#10007; Code locked behind retainer
                        </div>
                      </div>
                    </div>

                    <div className="text-[11px] font-mono text-[#9CA8A3]">
                      Heavy Page Builders &bull; Uncached DB Queries &bull; Fragile Plugins
                    </div>
                  </div>

                  {/* Top Revealed Layer: SAKSHAM Clean Architecture */}
                  <div
                    className="absolute inset-0 bg-[#0A1614] p-7 sm:p-12 flex flex-col justify-between"
                    style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-emerald-400 font-semibold">
                        &#10003; Interactive at 0.4s
                      </span>
                      <span className="px-3 py-1 rounded bg-[#D4A853]/15 text-[#EBD29B] border border-[#D4A853]/40 text-xs font-mono font-medium">
                        SAKSHAM Clean Architecture
                      </span>
                    </div>

                    <div className="my-auto py-6 font-mono text-right">
                      <div className="text-5xl sm:text-6xl font-bold text-emerald-400">0.4s</div>
                      <div className="text-sm text-[#D1DBD6] mt-1">Sub-second First Contentful Paint</div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 mt-8 pt-6 border-t border-white/10 text-right">
                        <div className="col-span-2 sm:col-span-1 flex items-center justify-end text-xs text-emerald-400">
                          &#10003; 100% GitHub Code Ownership
                        </div>
                        <div>
                          <div className="text-xl font-bold text-emerald-400">99/100</div>
                          <div className="text-[11px] text-[#9CA8A3]">PageSpeed Score</div>
                        </div>
                        <div>
                          <div className="text-xl font-bold text-[#F5F6F2]">28 kB</div>
                          <div className="text-[11px] text-[#9CA8A3]">Clean Gzipped Core</div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right text-[11px] font-mono text-[#9CA8A3]">
                      React &bull; Three.js / Next.js &bull; Tailwind v4 &bull; Webhooks
                    </div>
                  </div>

                  {/* Interactive Champagne Divider Handle */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[#D4A853] shadow-[0_0_16px_rgba(212,168,83,0.85)] z-20"
                    style={{ left: `${splitPct}%` }}
                  >
                    <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#D4A853] text-[#070E0D] shadow-xl border-2 border-[#070E0D] flex items-center justify-center font-mono text-xs font-bold">
                      &harr;
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full rounded-xl bg-[#0D1917] border border-[#1B332D] overflow-hidden shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 min-h-[390px]">
                  {/* Left Side: Bloated Build */}
                  <div className="bg-[#1c1416] p-6 sm:p-10 flex flex-col justify-between md:border-r border-b md:border-b-0 border-[#D4A853]/60">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded bg-rose-950/50 text-rose-300 border border-rose-800/40 text-xs font-mono font-medium">
                        Typical Agency / WordPress Stack
                      </span>
                      <span className="text-[11px] font-mono text-rose-400">
                        {legacyDone ? '3.8s Load' : `${(elapsedMs / 1000).toFixed(1)}s Loading...`}
                      </span>
                    </div>

                    <div className="mt-6">
                      <div className="flex justify-between text-[11px] font-mono text-[#9CA8A3] mb-1.5">
                        <span>Render Progress</span>
                        <span className="text-rose-400">{legacyPct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-rose-950/60 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-[width] duration-75"
                          style={{ width: `${legacyPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="max-w-md text-left space-y-4 font-mono mt-6">
                      <div>
                        <div className="text-4xl sm:text-5xl font-bold text-rose-400">3.8s</div>
                        <div className="text-xs text-[#9CA8A3] mt-0.5">Severe mobile visitor drop-off</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-rose-950/60">
                        <div>
                          <div className="text-lg font-bold text-rose-400">41/100</div>
                          <div className="text-[11px] text-[#9CA8A3]">PageSpeed Score</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-rose-300">2.8 MB</div>
                          <div className="text-[11px] text-[#9CA8A3]">45+ Plugins &amp; Trackers</div>
                        </div>
                      </div>
                      <div className="text-xs text-rose-400 pt-2 flex items-center gap-1.5">
                        <span>&#10007; Code locked behind monthly agency retainer</span>
                      </div>
                    </div>

                    <div className="text-left text-[11px] font-mono text-[#9CA8A3] mt-6">
                      Heavy Page Builders &bull; Uncached DB Queries &bull; Fragile Plugins
                    </div>
                  </div>

                  {/* Right Side: SAKSHAM Clean Build */}
                  <div className="bg-[#0D1917] p-6 sm:p-10 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-mono ${
                          sakshamDone ? 'text-emerald-400 font-semibold' : 'text-[#D4A853]'
                        }`}
                      >
                        {sakshamDone ? '✓ Interactive at 0.4s' : `${(elapsedMs / 1000).toFixed(2)}s...`}
                      </span>
                      <span className="px-3 py-1 rounded bg-[#D4A853]/15 text-[#EBD29B] border border-[#D4A853]/40 text-xs font-mono font-medium">
                        SAKSHAM Clean Architecture
                      </span>
                    </div>

                    <div className="mt-6">
                      <div className="flex justify-between text-[11px] font-mono text-[#9CA8A3] mb-1.5">
                        <span>Render Progress</span>
                        <span className="text-emerald-400">{sakshamPct}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-[#1B332D] overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#D4A853] to-emerald-400 transition-[width] duration-75"
                          style={{ width: `${sakshamPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="max-w-md md:ml-auto text-left md:text-right space-y-4 font-mono mt-6">
                      <div>
                        <div className="text-4xl sm:text-5xl font-bold text-emerald-400">0.4s</div>
                        <div className="text-xs text-[#9CA8A3] mt-0.5">Sub-second First Contentful Paint</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1B332D]">
                        <div>
                          <div className="text-lg font-bold text-emerald-400">99/100</div>
                          <div className="text-[11px] text-[#9CA8A3]">PageSpeed Score</div>
                        </div>
                        <div>
                          <div className="text-lg font-bold text-[#F5F6F2]">28 kB</div>
                          <div className="text-[11px] text-[#9CA8A3]">Clean Gzipped Core</div>
                        </div>
                      </div>
                      <div className="text-xs text-emerald-400 pt-2 flex items-center justify-start md:justify-end gap-1.5">
                        <span>&#10003; 100% GitHub Code Ownership</span>
                      </div>
                    </div>

                    <div className="text-left md:text-right text-[11px] font-mono text-[#9CA8A3] mt-6">
                      React &bull; Three.js / Next.js &bull; Tailwind v4 &bull; Webhooks
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Card3D>
        </div>
      </div>
    </section>
  );
}
