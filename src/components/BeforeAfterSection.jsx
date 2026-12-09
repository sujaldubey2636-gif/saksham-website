import React, { useState, useEffect, useRef } from 'react';
import Card3D from './Card3D';

export default function BeforeAfterSection() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(3800);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runSimulation = () => {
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
    <section className="w-full px-6 sm:px-10 lg:px-16 py-20 lg:py-28 bg-[#121316] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header + Interactive Speed Test Trigger */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-2 text-left max-w-2xl">
            <span className="pill-eyebrow self-start mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Proof of Performance
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] font-['Bricolage_Grotesque',sans-serif]">
              Legacy agency bloat vs. SAKSHAM clean code.
            </h2>
            <p className="text-base text-[#9BA3B0] font-['IBM_Plex_Sans',sans-serif]">
              See why speed isn't a vanity metric — test the real-time load difference visitors experience on mobile.
            </p>
          </div>

          <button
            type="button"
            onClick={runSimulation}
            className="btn-primary rounded-xl text-xs px-5 py-3.5 shrink-0 self-start lg:self-auto flex items-center gap-2 cursor-pointer shadow-[0_8px_24px_rgba(229,142,38,0.25)]"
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

        {/* 3D Interactive Comparison Board */}
        <div className="perspective-1200">
          <Card3D
            maxTilt={3}
            glare={true}
            scale={1.01}
            borderGlow={true}
            glowColor="rgba(76,215,246,0.45)"
            className="rounded-xl"
          >
            <div className="w-full rounded-xl bg-[#1A1C21] border border-[#2A2D35] overflow-hidden shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 min-h-[390px]">
                {/* Left Side: Bloated Build */}
                <div className="bg-[#1c1416] p-6 sm:p-10 flex flex-col justify-between md:border-r border-b md:border-b-0 border-[#E58E26]/60">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded bg-rose-950/50 text-rose-300 border border-rose-800/40 text-xs font-mono font-medium">
                      Typical Agency / WordPress Stack
                    </span>
                    <span className="text-[11px] font-mono text-rose-400">
                      {legacyDone ? '3.8s Load' : `${(elapsedMs / 1000).toFixed(1)}s Loading...`}
                    </span>
                  </div>

                  {/* Interactive Progress Waterfall Bar */}
                  <div className="mt-6">
                    <div className="flex justify-between text-[11px] font-mono text-[#8A919E] mb-1.5">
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
                      <div className="text-xs text-[#8A919E] mt-0.5">Severe mobile visitor drop-off</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-rose-950/60">
                      <div>
                        <div className="text-lg font-bold text-rose-400">41/100</div>
                        <div className="text-[11px] text-[#8A919E]">PageSpeed Score</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-rose-300">2.8 MB</div>
                        <div className="text-[11px] text-[#8A919E]">45+ Plugins &amp; Trackers</div>
                      </div>
                    </div>
                    <div className="text-xs text-rose-400 pt-2 flex items-center gap-1.5">
                      <span>&#10007; Code locked behind monthly agency retainer</span>
                    </div>
                  </div>

                  <div className="text-left text-[11px] font-mono text-[#8A919E] mt-6">
                    Heavy Page Builders &bull; Uncached DB Queries &bull; Fragile Plugins
                  </div>
                </div>

                {/* Right Side: SAKSHAM Clean Build */}
                <div className="bg-[#16181D] p-6 sm:p-10 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono ${
                        sakshamDone ? 'text-emerald-400 font-semibold' : 'text-[#4cd7f6]'
                      }`}
                    >
                      {sakshamDone ? '✓ Interactive at 0.4s' : `${(elapsedMs / 1000).toFixed(2)}s...`}
                    </span>
                    <span className="px-3 py-1 rounded bg-[#276375]/30 text-[#4cd7f6] border border-[#276375]/50 text-xs font-mono font-medium">
                      SAKSHAM Clean Architecture
                    </span>
                  </div>

                  {/* Interactive Progress Bar (Done in 0.4s!) */}
                  <div className="mt-6">
                    <div className="flex justify-between text-[11px] font-mono text-[#8A919E] mb-1.5">
                      <span>Render Progress</span>
                      <span className="text-emerald-400">{sakshamPct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#2A2D35] overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#4cd7f6] to-emerald-400 transition-[width] duration-75"
                        style={{ width: `${sakshamPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="max-w-md md:ml-auto text-left md:text-right space-y-4 font-mono mt-6">
                    <div>
                      <div className="text-4xl sm:text-5xl font-bold text-emerald-400">0.4s</div>
                      <div className="text-xs text-[#8A919E] mt-0.5">Sub-second First Contentful Paint</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#2A2D35]">
                      <div>
                        <div className="text-lg font-bold text-emerald-400">99/100</div>
                        <div className="text-[11px] text-[#8A919E]">PageSpeed Score</div>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-[#F0F1F3]">28 kB</div>
                        <div className="text-[11px] text-[#8A919E]">Clean Gzipped Core</div>
                      </div>
                    </div>
                    <div className="text-xs text-emerald-400 pt-2 flex items-center justify-start md:justify-end gap-1.5">
                      <span>&#10003; 100% GitHub Code Ownership</span>
                    </div>
                  </div>

                  <div className="text-left md:text-right text-[11px] font-mono text-[#8A919E] mt-6">
                    React &bull; Three.js / Next.js &bull; Tailwind v4 &bull; Webhooks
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
