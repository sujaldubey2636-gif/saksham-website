import React, { useState, useRef } from 'react';
import { TOP_BOTTLENECKS } from '../data/frictionLabData';

const BACK_STACK_LAYERS = [
  { angle: -18, bg: '#24272E', border: 'rgba(255,255,255,0.12)' },
  { angle: 16, bg: '#E58E26', border: 'rgba(255,207,112,0.55)' },
  { angle: -12, bg: '#e2e8f0', border: 'rgba(255,255,255,0.4)' },
  { angle: 10, bg: '#1A1C21', border: 'rgba(76,215,246,0.35)' },
  { angle: -6, bg: '#d47c18', border: 'rgba(255,207,112,0.45)' },
  { angle: 5, bg: '#f1f5f9', border: 'rgba(255,255,255,0.5)' },
];

export default function BottleneckFanDeck({ onSolveBottleneck }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const total = TOP_BOTTLENECKS.length;
  const activeCard = TOP_BOTTLENECKS[activeIndex];

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handlePointerDown = (e) => {
    if (e.target.closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startXRef.current = e.clientX;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - startXRef.current;
    setDragOffset(Math.max(-150, Math.min(150, dx)));
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    if (dragOffset < -50) {
      goNext();
    } else if (dragOffset > 50) {
      goPrev();
    }
    setDragOffset(0);
    setIsDragging(false);
  };

  const getFrontPalette = (tone) => {
    if (tone === 'amber') {
      return {
        cardBg: 'bg-gradient-to-br from-[#ffcf70] via-[#E58E26] to-[#d07e1e] text-[#121316]',
        badge: 'bg-[#121316]/15 text-[#121316] border-[#121316]/20',
        divider: 'border-[#121316]/15',
        fixBox: 'bg-[#121316]/10 border-[#121316]/15 text-[#121316]',
        ctaBtn: 'bg-[#121316] text-[#F8FAFC] hover:bg-[#1A1C21]',
      };
    }
    if (tone === 'dark') {
      return {
        cardBg: 'spatial-card text-[#F8FAFC]',
        badge: 'bg-[#4cd7f6]/15 text-[#4cd7f6] border-[#4cd7f6]/35',
        divider: 'border-white/10',
        fixBox: 'bg-[#121316]/85 border-white/10 text-[#cbd5e1]',
        ctaBtn: 'bg-[#E58E26] text-[#121316] hover:bg-[#ffcf70]',
      };
    }
    return {
      cardBg: 'bg-[#F8FAFC] text-[#121316]',
      badge: 'bg-[#121316]/8 text-[#121316] border-[#121316]/15',
      divider: 'border-[#121316]/10',
      fixBox: 'bg-[#e2e8f0]/70 border-[#cbd5e1] text-[#1e293b]',
      ctaBtn: 'bg-[#121316] text-[#F8FAFC] hover:bg-[#E58E26] hover:text-[#121316]',
    };
  };

  const palette = getFrontPalette(activeCard.cardTone);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Top Deck Bar */}
      <div className="w-full flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="pill-eyebrow mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6]" />
            Top 10 Founder Bottlenecks
          </span>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-['Bricolage_Grotesque',sans-serif] font-extrabold tracking-tight text-[#F8FAFC]">
            Swipe real problems businesses ask us to fix.
          </h3>
        </div>
        <div className="font-mono text-xs text-[#8A919E]">
          Drag card left/right or click arrows &bull;{' '}
          <span className="text-[#ffcf70] font-semibold">
            {String(activeIndex + 1).padStart(2, '0')} / {total}
          </span>
        </div>
      </div>

      {/* Radial Fanned Stack Stage */}
      <div className="relative w-full max-w-[380px] sm:max-w-[420px] min-h-[395px] sm:min-h-[410px] flex items-center justify-center my-2 px-4 overflow-visible">
        {/* Decorative Rotated Fanned Deck Layers behind Active Card */}
        {BACK_STACK_LAYERS.map((layer, i) => {
          const dynamicAngle = layer.angle + (activeIndex % 2 === 0 ? 1 : -1) * (i % 2 === 0 ? 2 : -2);
          return (
            <div
              key={i}
              aria-hidden="true"
              style={{
                backgroundColor: layer.bg,
                border: `1px solid ${layer.border}`,
                transform: `rotate(${dynamicAngle}deg) scale(${0.92 + i * 0.01})`,
              }}
              className="absolute inset-x-6 inset-y-4 rounded-[26px] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition-transform duration-500 ease-out pointer-events-none"
            />
          );
        })}

        {/* Active Swipeable Top Card */}
        <div
          role="region"
          aria-label={`Bottleneck ${activeIndex + 1} of ${total}: ${activeCard.category}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            transform: `translate3d(${dragOffset}px, 0, 0) rotate(${dragOffset * 0.05}deg)`,
            touchAction: 'pan-y',
          }}
          className={`relative z-20 w-full min-h-[375px] rounded-[26px] p-6 sm:p-7 border border-white/20 shadow-[0_28px_70px_rgba(0,0,0,0.75)] flex flex-col justify-between select-none cursor-grab active:cursor-grabbing ${
            isDragging ? '' : 'transition-transform duration-300 ease-out'
          } ${palette.cardBg}`}
        >
          {/* Card Header Pills */}
          <div className="flex items-center justify-between gap-2">
            <span className={`px-3 py-1 rounded-full border font-mono text-[11px] font-semibold ${palette.badge}`}>
              {activeCard.category}
            </span>
            <span className="font-mono text-[11px] opacity-70 font-semibold">
              #{String(activeIndex + 1).padStart(2, '0')}
            </span>
          </div>

          {/* Core Relatable Bottleneck Question */}
          <div className="my-5">
            <h4 className="font-['Bricolage_Grotesque',sans-serif] text-2xl sm:text-[26px] font-bold leading-[1.18] tracking-tight">
              {activeCard.question}
            </h4>
          </div>

          {/* SAKSHAM Engineering Resolution Box */}
          <div className="space-y-3">
            <div className={`p-3.5 rounded-xl border text-xs leading-relaxed font-['IBM_Plex_Sans',sans-serif] ${palette.fixBox}`}>
              <div className="font-mono text-[10px] uppercase tracking-wider font-bold opacity-80 mb-1">
                SAKSHAM Fix &bull; {activeCard.timeline}
              </div>
              {activeCard.fixSummary}
            </div>

            <div className={`pt-2 border-t flex items-center justify-between gap-3 ${palette.divider}`}>
              <span className="font-mono text-[10px] opacity-75 truncate">
                {activeCard.estimatorType}
              </span>
              <button
                type="button"
                onClick={() => onSolveBottleneck(activeCard.estimatorType, activeCard.category)}
                className={`px-3.5 py-2 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer shrink-0 ${palette.ctaBtn}`}
              >
                Scope This Fix &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Working < Swipe > Navigation Controls + Dots */}
      <div className="mt-6 flex flex-col items-center gap-3">
        <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-[#1A1C21] border border-white/10 font-mono text-xs text-[#F0F1F3]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous bottleneck card"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#E58E26] hover:text-[#121316] flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>

          <span className="px-2 text-[11px] uppercase tracking-widest text-[#cbd5e1]">
            Swipe ({activeIndex + 1}/{total})
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next bottleneck card"
            className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#E58E26] hover:text-[#121316] flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>

        {/* Direct Jump Dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Select bottleneck card">
          {TOP_BOTTLENECKS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Card ${idx + 1}: ${item.category}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-6 bg-[#E58E26]' : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
