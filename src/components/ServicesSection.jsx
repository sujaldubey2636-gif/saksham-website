import React from 'react';
import Card3D from './Card3D';

export default function ServicesSection({ onSelectService }) {
  const handleSelect = (estimatorKey) => {
    if (onSelectService) {
      onSelectService(estimatorKey);
    }
    document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services-section"
      className="scroll-mt-24 relative py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 animate-on-scroll">
          <span className="pill-eyebrow mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4cd7f6]" />
            Capabilities
          </span>
          <h2 className="text-4xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC] tracking-tight">
            Modern architecture across every layer.
          </h2>
          <p className="text-base sm:text-lg text-[#8A919E] max-w-2xl mt-4">
            Designed like a modern 3D studio — fast websites, automated operational pipelines, and measurable client growth under one roof.
          </p>
        </header>

        {/* Modern Asymmetric 12-Column 3D Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 perspective-1200">
          {/* BENTO 1 (7 cols): Flagship Web & 3D Interactive Platforms */}
          <Card3D
            maxTilt={6}
            glare={true}
            scale={1.015}
            borderGlow={true}
            glowColor="rgba(229,142,38,0.6)"
            className="lg:col-span-7 rounded-2xl animate-on-scroll"
          >
            <article className="group h-full spatial-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between preserve-3d overflow-hidden relative">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#E58E26]/15 border border-[#E58E26]/35 text-[#ffcf70] text-xs font-mono mb-4">
                    <span className="material-symbols-outlined text-[16px]">code_blocks</span>
                    <span>Flagship Web Builds</span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC]">
                    Interactive 3D &amp; High-Speed Websites
                  </h3>
                  <p className="text-sm sm:text-base text-[#9BA3B0] mt-3 leading-relaxed">
                    Bespoke React, Next.js, and WebGL experiences engineered to make visitors trust your brand in seconds and convert seamlessly on mobile.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {['React', 'Next.js', 'Three.js', '99+ Speed'].map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono text-[#C2C8D2] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-lg"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Isometric 3D Layered UI Component inside Bento */}
                <div className="md:col-span-5 flex items-center justify-center py-2">
                  <div className="w-full max-w-[230px] isometric-stack space-y-2.5">
                    <div className="p-3 rounded-xl glass-3d-panel border border-white/15 flex items-center justify-between shadow-xl">
                      <span className="text-[10px] font-mono text-[#ffcf70]">UI LAYER</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    </div>
                    <div className="p-3 rounded-xl spatial-card border border-[#4cd7f6]/35 flex items-center justify-between translate-x-2 shadow-xl">
                      <span className="text-[10px] font-mono text-[#4cd7f6]">3D CANVAS</span>
                      <span className="text-[10px] font-mono text-[#9BA3B0]">60 FPS</span>
                    </div>
                    <div className="p-3 rounded-xl spatial-card border border-emerald-400/35 flex items-center justify-between translate-x-4 shadow-xl">
                      <span className="text-[10px] font-mono text-emerald-400">EDGE CDN</span>
                      <span className="text-[10px] font-mono text-white">0.4s</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleSelect('High-Converting Website')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#ffcf70] hover:underline cursor-pointer"
                >
                  <span>Estimate Website Scope</span>
                  <span>&rarr;</span>
                </button>
                <span className="text-[11px] font-mono text-[#8A919E]">7–14 Day Sprint</span>
              </div>
            </article>
          </Card3D>

          {/* BENTO 2 (5 cols): Workflow & API Automation */}
          <Card3D
            maxTilt={7}
            glare={true}
            scale={1.02}
            borderGlow={true}
            glowColor="rgba(16,185,129,0.55)"
            className="lg:col-span-5 rounded-2xl animate-on-scroll"
            style={{ transitionDelay: '100ms' }}
          >
            <article className="group h-full spatial-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between preserve-3d">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono mb-4">
                  <span className="material-symbols-outlined text-[16px]">hub</span>
                  <span>Zero Busywork</span>
                </div>

                <h3 className="text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC]">
                  Workflow &amp; WhatsApp Automation
                </h3>
                <p className="text-sm text-[#9BA3B0] mt-2.5 leading-relaxed">
                  Connect inquiry forms, CRMs, invoices, and instant WhatsApp notifications so zero customer leads slip away.
                </p>

                {/* Live 3D-Elevated Pipeline Visual */}
                <div className="mt-6 p-4 rounded-xl bg-[#0e1015] border border-white/[0.07] flex items-center justify-between gap-2 font-mono text-[10px] depth-layer-1">
                  <span className="px-2.5 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 text-[#F0F1F3]">
                    Form
                  </span>
                  <span className="flex-1 h-px bg-gradient-to-r from-[#2A2D35] via-emerald-400 to-[#2A2D35]" />
                  <span className="px-2.5 py-1.5 rounded-lg bg-[#4cd7f6]/10 border border-[#4cd7f6]/35 text-[#4cd7f6]">
                    Webhook
                  </span>
                  <span className="flex-1 h-px bg-gradient-to-r from-[#2A2D35] via-emerald-400 to-[#2A2D35]" />
                  <span className="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-300">
                    WhatsApp
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleSelect('Workflow & API Automation')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400 hover:underline cursor-pointer"
                >
                  <span>Estimate Automation Scope</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </article>
          </Card3D>

          {/* BENTO 3 (5 cols): Growth & Performance */}
          <Card3D
            maxTilt={7}
            glare={true}
            scale={1.02}
            borderGlow={true}
            glowColor="rgba(76,215,246,0.55)"
            className="lg:col-span-5 rounded-2xl animate-on-scroll"
            style={{ transitionDelay: '160ms' }}
          >
            <article className="group h-full spatial-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between preserve-3d">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#4cd7f6]/15 border border-[#4cd7f6]/35 text-[#4cd7f6] text-xs font-mono mb-4">
                  <span className="material-symbols-outlined text-[16px]">campaign</span>
                  <span>Growth Engine</span>
                </div>

                <h3 className="text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC]">
                  Digital Presence &amp; Technical SEO
                </h3>
                <p className="text-sm text-[#9BA3B0] mt-2.5 leading-relaxed">
                  Structured metadata, lightning Core Web Vitals, and high-trust UX engineered so prospects pick you over competitors.
                </p>

                <div className="mt-6 p-4 rounded-xl bg-[#0e1015] border border-white/[0.07] flex items-center justify-between gap-4 depth-layer-1">
                  <div>
                    <span className="text-[10px] font-mono text-[#8A919E] uppercase block">Lighthouse Target</span>
                    <span className="text-2xl font-bold font-mono text-emerald-400">99 / 100</span>
                  </div>
                  <div className="flex items-end gap-1.5 h-10">
                    {[40, 58, 52, 76, 92, 100].map((h, i) => (
                      <div
                        key={i}
                        className="w-2 rounded-t"
                        style={{
                          height: `${h}%`,
                          backgroundColor: i >= 4 ? '#4cd7f6' : 'rgba(255,255,255,0.12)',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.07]">
                <button
                  type="button"
                  onClick={() => handleSelect('Full Digital Overhaul')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#4cd7f6] hover:underline cursor-pointer"
                >
                  <span>Estimate Digital Overhaul</span>
                  <span>&rarr;</span>
                </button>
              </div>
            </article>
          </Card3D>

          {/* BENTO 4 (7 cols): Trust & Ownership Guarantee Banner */}
          <Card3D
            maxTilt={5}
            glare={true}
            scale={1.015}
            borderGlow={true}
            glowColor="rgba(255,207,112,0.45)"
            className="lg:col-span-7 rounded-2xl animate-on-scroll"
            style={{ transitionDelay: '220ms' }}
          >
            <article className="h-full spatial-card rounded-2xl p-7 sm:p-8 flex flex-col justify-between preserve-3d">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[11px] font-mono text-[#ffcf70] uppercase tracking-wider mb-2">
                    CLIENT SAFEGUARDS INCLUDED BY DEFAULT
                  </div>
                  <h3 className="text-2xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F8FAFC]">
                    Direct Senior Engineering, Zero Lock-In.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelect('Custom Web App & Portal')}
                  className="btn-primary rounded-xl text-xs py-3 px-5 shrink-0 cursor-pointer"
                >
                  Build Custom Portal &rarr;
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono">
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <span className="text-xs text-[#ffcf70] font-semibold block">GitHub Day 1</span>
                  <span className="text-[11px] text-[#9BA3B0] mt-1 block">Full code repository in your name</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <span className="text-xs text-[#4cd7f6] font-semibold block">Milestone Billing</span>
                  <span className="text-[11px] text-[#9BA3B0] mt-1 block">Approve staging before final release</span>
                </div>
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                  <span className="text-xs text-emerald-400 font-semibold block">30-Day Care</span>
                  <span className="text-[11px] text-[#9BA3B0] mt-1 block">Post-launch patches &amp; guidance included</span>
                </div>
              </div>
            </article>
          </Card3D>
        </div>
      </div>
    </section>
  );
}
