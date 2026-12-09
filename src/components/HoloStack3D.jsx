import React, { useState, useRef } from 'react';

export default function HoloStack3D({ layers = [], projectType = '', isFastTrack = false }) {
  const [isExploded, setIsExploded] = useState(true);
  const [hoveredLayer, setHoveredLayer] = useState(null);
  const [tilt, setTilt] = useState({ x: 24, y: -18 });
  const isDraggingRef = useRef(false);
  const lastPointRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    const cx = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
    const cy = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;
    lastPointRef.current = { x: cx, y: cy };
  };

  const handlePointerMove = (e) => {
    const cx = e.clientX ?? (e.touches && e.touches[0]?.clientX) ?? 0;
    const cy = e.clientY ?? (e.touches && e.touches[0]?.clientY) ?? 0;

    if (isDraggingRef.current) {
      const dx = cx - lastPointRef.current.x;
      const dy = cy - lastPointRef.current.y;
      lastPointRef.current = { x: cx, y: cy };
      setTilt((prev) => ({
        x: Math.max(-10, Math.min(48, prev.x - dy * 0.28)),
        y: Math.max(-45, Math.min(45, prev.y + dx * 0.35)),
      }));
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const resetOrbit = () => {
    setTilt({ x: 24, y: -18 });
  };

  return (
    <div className="py-5 border-b border-white/[0.08]">
      {/* Holo Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6] animate-pulse" />
          <span className="text-[11px] font-mono text-[#8A919E] uppercase tracking-wider">
            3D Holo Blueprint
          </span>
        </div>

        <div className="flex items-center gap-1.5 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setIsExploded((v) => !v)}
            className={`px-2 py-1 rounded-md border transition-colors cursor-pointer ${
              isExploded
                ? 'bg-[#4cd7f6]/15 border-[#4cd7f6]/45 text-[#4cd7f6]'
                : 'bg-white/[0.04] border-white/10 text-[#9BA3B0] hover:text-white'
            }`}
          >
            {isExploded ? 'Exploded Z-View' : 'Compact Stack'}
          </button>
          <button
            type="button"
            onClick={resetOrbit}
            className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#9BA3B0] hover:text-[#ffcf70] transition-colors cursor-pointer"
          >
            Reset 3D
          </button>
        </div>
      </div>

      {/* Interactive 3D Perspective Chamber */}
      <div
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        className="relative rounded-2xl bg-[#0b0d12]/90 border border-white/[0.08] p-4 sm:p-5 overflow-hidden select-none cursor-grab active:cursor-grabbing"
        style={{ perspective: '1050px' }}
      >
        {/* Spatial Hologram Floor Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2 bottom-0 h-28 spatial-perspective-floor opacity-65"
        />

        {/* Ambient Spectrum Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(76,215,246,0.14),rgba(229,142,38,0.08),transparent_70%)] blur-xl"
        />

        {/* 3D Rotatable Scene Graph */}
        <div
          className="relative mx-auto transition-transform duration-200 ease-out py-2"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div
            className="flex flex-col gap-3"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {layers.map((item, idx) => {
              const isSelected = hoveredLayer === idx;
              const baseZ = isExploded ? (2 - idx) * 24 : (2 - idx) * 6;
              const activeZ = isSelected ? baseZ + 18 : baseZ;
              const offsetX = isExploded ? (idx - 1) * -6 : 0;

              return (
                <div
                  key={`${projectType}-${item.layer}`}
                  onMouseEnter={() => setHoveredLayer(idx)}
                  onMouseLeave={() => setHoveredLayer(null)}
                  onClick={() => setHoveredLayer((prev) => (prev === idx ? null : idx))}
                  className="relative rounded-xl p-3 border backdrop-blur-md transition-all duration-300 cursor-pointer"
                  style={{
                    transform: `translate3d(${offsetX}px, 0px, ${activeZ}px)`,
                    transformStyle: 'preserve-3d',
                    background: isSelected
                      ? 'linear-gradient(135deg, rgba(30,36,49,0.96), rgba(16,20,28,0.98))'
                      : 'linear-gradient(135deg, rgba(22,26,35,0.88), rgba(13,16,22,0.95))',
                    borderColor: isSelected ? item.color : 'rgba(255,255,255,0.11)',
                    boxShadow: isSelected
                      ? `0 18px 34px -10px ${item.color}40, 0 0 0 1px ${item.color}55 inset`
                      : `0 12px 24px -8px rgba(0,0,0,0.65), inset 3px 0 0 ${item.color}`,
                  }}
                >
                  {/* Animated Data Packet Conduit Along Top Edge */}
                  <div className="pointer-events-none absolute top-0 left-3 right-3 h-[1.5px] overflow-hidden opacity-70">
                    <div
                      className="w-12 h-full animate-packet-travel"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${item.color}, transparent)`,
                        animationDelay: `${idx * 0.55}s`,
                      }}
                    />
                  </div>

                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className="text-[10px] font-mono font-bold px-2 py-0.5 rounded shrink-0 mt-0.5"
                        style={{
                          backgroundColor: `${item.color}22`,
                          color: item.color,
                          border: `1px solid ${item.color}45`,
                        }}
                      >
                        L{idx + 1}
                      </span>
                      <div className="min-w-0 font-['IBM_Plex_Sans',sans-serif]">
                        <div className="text-xs font-semibold text-[#F8FAFC] truncate">
                          {item.layer}
                        </div>
                        <div className="text-[11px] text-[#9BA3B0] mt-0.5 leading-snug">
                          {item.detail}
                        </div>
                      </div>
                    </div>

                    <span
                      className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-black/40 border border-white/10 shrink-0"
                      style={{ color: item.color }}
                    >
                      Z+{activeZ}px
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Telemetry Caption */}
        <div className="relative z-10 mt-3 pt-2 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-[#8A919E]">
          <span>Drag inside chamber to orbit stack</span>
          <span className="text-emerald-400">
            {isFastTrack ? 'Fast-Track Parallel Build' : '14-Day Verified Sprint'}
          </span>
        </div>
      </div>
    </div>
  );
}
