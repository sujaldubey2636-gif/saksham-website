import React, { useState, useRef, useEffect, useCallback } from 'react';

const STAMP_TEETH = Array.from({ length: 14 });
const CANVAS_W = 320;
const CANVAS_H = 356;

export default function ScratchRevealStamp({ onClaimAudit }) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCountRef = useRef(0);

  const [scratchedPct, setScratchedPct] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const paintFoilLayer = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // Rich dark metallic charcoal & amber foil gradient matching Team SAKSHAM palette
    const bgGrad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
    bgGrad.addColorStop(0, '#E58E26');
    bgGrad.addColorStop(0.48, '#d47c18');
    bgGrad.addColorStop(1, '#ffcf70');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Diagonal brushed metallic sheen bands
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    for (let x = -CANVAS_H; x < CANVAS_W + CANVAS_H; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 10, 0);
      ctx.lineTo(x - 100, CANVAS_H);
      ctx.lineTo(x - 110, CANVAS_H);
      ctx.closePath();
      ctx.fill();
    }

    // Technical inner hairline frame
    ctx.strokeStyle = 'rgba(18, 19, 22, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(14, 14, CANVAS_W - 28, CANVAS_H - 28);

    // Center geometric SAKSHAM emblem mark
    ctx.save();
    ctx.translate(CANVAS_W / 2, CANVAS_H / 2 - 22);
    ctx.fillStyle = '#121316';
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#ffcf70';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-11, 10);
    ctx.lineTo(-2, -11);
    ctx.lineTo(4, -2);
    ctx.lineTo(13, -12);
    ctx.stroke();

    ctx.fillStyle = '#4cd7f6';
    ctx.beginPath();
    ctx.arc(13, -12, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Bold uppercase foil typography
    ctx.fillStyle = '#121316';
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px "IBM Plex Mono", monospace';
    ctx.fillText('FOUNDER AUDIT PASS', CANVAS_W / 2, CANVAS_H / 2 + 44);

    ctx.fillStyle = 'rgba(18, 19, 22, 0.78)';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText('DRAG TO SCRATCH OFF FOIL', CANVAS_W / 2, CANVAS_H - 42);

    setScratchedPct(0);
    setRevealed(false);
    strokeCountRef.current = 0;
  }, []);

  useEffect(() => {
    paintFoilLayer();
  }, [paintFoilLayer]);

  const computeClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return 0;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return 0;

    // Sample every 12px for sub-millisecond alpha check
    const imgData = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
    let cleared = 0;
    let sampled = 0;
    const step = 12;
    for (let y = 16; y < CANVAS_H - 16; y += step) {
      for (let x = 16; x < CANVAS_W - 16; x += step) {
        const alphaIdx = (y * CANVAS_W + x) * 4 + 3;
        sampled += 1;
        if (imgData[alphaIdx] < 40) {
          cleared += 1;
        }
      }
    }
    return sampled > 0 ? Math.round((cleared / sampled) * 100) : 0;
  }, []);

  const eraseAt = (clientX, clientY, isStart = false) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = ((clientX - rect.left) / rect.width) * CANVAS_W;
    const y = ((clientY - rect.top) / rect.height) * CANVAS_H;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 44;

    if (isStart || !lastPointRef.current) {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;

    if (strokeCountRef.current % 7 === 0) {
      const pct = computeClearedRatio();
      setScratchedPct(pct);
      if (pct >= 42) {
        setRevealed(true);
        setScratchedPct(100);
      }
    }
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    eraseAt(e.clientX, e.clientY, true);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    eraseAt(e.clientX, e.clientY, false);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (!revealed) {
      const pct = computeClearedRatio();
      setScratchedPct(pct);
      if (pct >= 42) {
        setRevealed(true);
        setScratchedPct(100);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 w-full max-w-[332px] mx-auto select-none">
      {/* Postage Stamp Container with Perforated Scallop Teeth */}
      <div className="relative w-full aspect-[320/356] shadow-[0_28px_70px_rgba(0,0,0,0.75)]">
        {/* Top Perforated Stamp Teeth */}
        <div
          aria-hidden="true"
          className="absolute -top-2 left-0 right-0 flex justify-between px-2 z-30 pointer-events-none"
        >
          {STAMP_TEETH.map((_, i) => (
            <span key={`top-${i}`} className="w-3.5 h-3.5 rounded-full bg-[#121316]" />
          ))}
        </div>

        {/* Bottom Perforated Stamp Teeth */}
        <div
          aria-hidden="true"
          className="absolute -bottom-2 left-0 right-0 flex justify-between px-2 z-30 pointer-events-none"
        >
          {STAMP_TEETH.map((_, i) => (
            <span key={`bot-${i}`} className="w-3.5 h-3.5 rounded-full bg-[#121316]" />
          ))}
        </div>

        {/* Underlying Voucher Stamp Content */}
        <div className="relative w-full h-full bg-[#F8FAFC] text-[#121316] p-6 sm:p-7 flex flex-col justify-between border border-white/20">
          {/* Subtle paper grid texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-45"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(18,19,22,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(18,19,22,0.06) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded bg-[#121316] text-[#ffcf70] font-mono text-[10px] font-bold uppercase tracking-wider">
              Unlocked &bull; Free
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#475569]">
              24h Turnaround
            </span>
          </div>

          <div className="relative z-10 my-auto py-3">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#b45309] font-bold mb-1.5">
              Saksham Founder Pass
            </div>
            <h4 className="font-['Bricolage_Grotesque',sans-serif] text-2xl sm:text-[26px] font-extrabold leading-[1.08] tracking-tight text-[#121316]">
              Free 15-Min Tech &amp; Conversion Audit.
            </h4>
            <p className="text-xs sm:text-[13px] text-[#334155] mt-2.5 leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
              Share your current link or idea — get a practical bottleneck scorecard, speed check, and fixed milestone roadmap on WhatsApp.
            </p>
          </div>

          <button
            type="button"
            onClick={onClaimAudit}
            className="relative z-10 w-full py-3 px-4 rounded-lg bg-[#121316] hover:bg-[#E58E26] text-[#F8FAFC] hover:text-[#121316] font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Claim Free Audit</span>
            <span>&rarr;</span>
          </button>
        </div>

        {/* Interactive Scratch Foil Canvas Overlay */}
        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Scratch to reveal free founder engineering audit pass"
          style={{ touchAction: 'none' }}
          className={`absolute inset-0 w-full h-full z-20 cursor-crosshair transition-opacity duration-500 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>

      {/* Controls Bar Under Stamp */}
      <div className="w-full flex items-center justify-between gap-2 px-1 font-mono text-[11px] text-[#8A919E]">
        <span>
          {revealed
            ? 'Pass unlocked!'
            : scratchedPct > 0
            ? `${scratchedPct}% scratched`
            : 'Scratch coin/cursor to reveal'}
        </span>

        {!revealed ? (
          <button
            type="button"
            onClick={() => {
              setRevealed(true);
              setScratchedPct(100);
            }}
            className="text-[#ffcf70] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Quick Reveal
          </button>
        ) : (
          <button
            type="button"
            onClick={paintFoilLayer}
            className="text-[#4cd7f6] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Reset Foil
          </button>
        )}
      </div>
    </div>
  );
}
