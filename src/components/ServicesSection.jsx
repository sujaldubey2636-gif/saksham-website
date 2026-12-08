import React from 'react';
import Card3D from './Card3D';

function ServiceMiniVisual({ kind, accent }) {
  if (kind === 'web') {
    return (
      <div className="mt-5 p-3 rounded-lg bg-[#121316]/90 border border-[#2A2D35] preserve-3d overflow-hidden">
        <div className="flex items-center gap-1.5 mb-2.5">
          <span className="w-2 h-2 rounded-full bg-[#FF5F56]" />
          <span className="w-2 h-2 rounded-full bg-[#FFBD2E]" />
          <span className="w-2 h-2 rounded-full bg-[#27C93F]" />
          <span className="ml-auto text-[9px] font-mono text-[#8A919E]">99/100</span>
        </div>
        <div className="grid grid-cols-3 gap-2 transition-transform duration-500 group-hover:translate-x-0.5">
          <div
            className="col-span-2 h-10 rounded border p-2 flex flex-col justify-between"
            style={{ backgroundColor: `${accent}12`, borderColor: `${accent}35` }}
          >
            <div className="h-1.5 w-14 rounded bg-[#F0F1F3]/75" />
            <div className="h-1.5 w-9 rounded bg-[#8A919E]/50" />
          </div>
          <div className="h-10 rounded bg-[#1A1C21] border border-[#2A2D35] flex items-center justify-center">
            <span className="text-[10px] font-mono" style={{ color: accent }}>0.4s</span>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'growth') {
    const bars = [35, 52, 48, 70, 88, 100];
    return (
      <div className="mt-5 p-3 rounded-lg bg-[#121316]/90 border border-[#2A2D35] flex items-end justify-between gap-2 h-[74px]">
        <div className="flex flex-col justify-between h-full">
          <span className="text-[9px] font-mono text-[#8A919E] uppercase">Conversion</span>
          <span className="text-xs font-mono font-bold" style={{ color: accent }}>+Organic Reach</span>
        </div>
        <div className="flex items-end gap-1.5 h-11">
          {bars.map((pct, i) => (
            <div
              key={i}
              className="w-2 rounded-t transition-all duration-500 group-hover:brightness-125"
              style={{
                height: `${pct}%`,
                backgroundColor: i >= 4 ? accent : '#2A2D35',
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 p-3 rounded-lg bg-[#121316]/90 border border-[#2A2D35] flex items-center justify-between gap-2 h-[74px] font-mono text-[10px]">
      <span className="px-2 py-1 rounded bg-[#1A1C21] border border-[#2A2D35] text-[#F0F1F3]">Lead</span>
      <span className="flex-1 h-px bg-gradient-to-r from-[#2A2D35] via-[#10b981] to-[#2A2D35] relative">
        <span
          className="absolute -top-[3px] left-1/2 -translate-x-1/2 w-2 h-2 rounded-full group-hover:scale-125 transition-transform"
          style={{ backgroundColor: accent }}
        />
      </span>
      <span className="px-2 py-1 rounded bg-[#1A1C21] border border-[#2A2D35] text-[#4cd7f6]">API</span>
      <span className="flex-1 h-px bg-gradient-to-r from-[#2A2D35] via-[#10b981] to-[#2A2D35]" />
      <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300">WhatsApp</span>
    </div>
  );
}

export default function ServicesSection({ onSelectService }) {
  const services = [
    {
      icon: 'code_blocks',
      kind: 'web',
      title: 'Web Development',
      estimatorKey: 'High-Converting Website',
      desc: 'We design and build fast, responsive 3D & modern websites that turn visitors into inquiries. Built with React, Next.js, and edge hosting.',
      tags: ['React', 'Next.js', '3D WebGL', '99+ Speed'],
      accent: '#E58E26',
    },
    {
      icon: 'campaign',
      kind: 'growth',
      title: 'Digital Marketing',
      estimatorKey: 'Full Digital Overhaul',
      desc: 'Data-driven acquisition strategies, technical SEO structure, and conversion funnels that bring qualified leads to your doorstep.',
      tags: ['Technical SEO', 'Google Presence', 'Analytics'],
      accent: '#4cd7f6',
    },
    {
      icon: 'hub',
      kind: 'automation',
      title: 'Workflow Automation',
      estimatorKey: 'Workflow & API Automation',
      desc: 'We connect your forms, WhatsApp, CRM, and databases to eliminate manual follow-up and capture every client lead automatically.',
      tags: ['Webhooks', 'WhatsApp Flows', 'CRM Sync'],
      accent: '#10b981',
    },
  ];

  const handleSelect = (estimatorKey) => {
    if (onSelectService) {
      onSelectService(estimatorKey);
    }
    document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="services-section" className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-[#2A2D35]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 animate-on-scroll">
          <span className="text-xs font-mono text-[#E58E26] uppercase tracking-wider mb-4 block">
            // WHAT WE BUILD
          </span>
          <h2 className="text-4xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold text-[#F0F1F3] tracking-tight">
            Capabilities.
          </h2>
          <p className="text-lg text-[#8A919E] max-w-2xl mt-4">
            Everything your business needs to attract clients, build trust online, and automate onboarding under one roof.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 perspective-1200">
          {services.map((s, idx) => (
            <Card3D
              key={s.title}
              maxTilt={8}
              glare={true}
              scale={1.03}
              borderGlow={true}
              glowColor={`${s.accent}99`}
              className="h-full rounded-xl animate-on-scroll"
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <article className="group h-full bg-[#1A1C21] border border-[#2A2D35] rounded-xl p-8 flex flex-col justify-between hover:border-transparent transition-all duration-500 preserve-3d shadow-xl">
                <div>
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-500 group-hover:shadow-lg depth-layer-1"
                    style={{
                      backgroundColor: `${s.accent}18`,
                      color: s.accent,
                      border: `1px solid ${s.accent}35`,
                    }}
                  >
                    <span className="material-symbols-outlined transition-transform duration-300 group-hover:scale-110">
                      {s.icon}
                    </span>
                  </div>

                  <h3 className="text-xl font-['Bricolage_Grotesque',sans-serif] font-semibold text-[#F0F1F3] group-hover:text-white transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#8A919E] mt-3 leading-relaxed group-hover:text-[#a0a7b3] transition-colors">
                    {s.desc}
                  </p>

                  {/* Interactive 3D Depth Mini-Visual */}
                  <div className="depth-layer-1">
                    <ServiceMiniVisual kind={s.kind} accent={s.accent} />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[#2A2D35]/80 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-[#8A919E] bg-[#121316] border border-[#2A2D35] px-2.5 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(s.estimatorKey)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-medium transition-colors cursor-pointer self-start"
                    style={{ color: s.accent }}
                  >
                    <span>Estimate timeline &amp; scope</span>
                    <span>&rarr;</span>
                  </button>
                </div>
              </article>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
