import React, { useState } from 'react';
import Card3D from './Card3D';

const WhySakhamSection = () => {
  const [activeCard, setActiveCard] = useState(0);
  const [milestoneStage, setMilestoneStage] = useState(1);

  const guarantees = [
    {
      icon: 'verified_user',
      title: 'Milestone-based billing',
      description: 'You approve each phase before any payment is triggered. No surprise invoices.',
      accent: '#D4A853',
    },
    {
      icon: 'lock_open_right',
      title: '100% code ownership',
      description: 'Full repository, design files, and deployment access transferred to you on day one.',
      accent: '#34D399',
    },
    {
      icon: 'health_and_safety',
      title: '30-day post-launch care',
      description: 'We monitor, patch bugs, and answer questions for a full month after going live.',
      accent: '#10b981',
    },
  ];

  const milestoneLabels = ['Scope Lock', 'Staging Tested', 'Final Release'];

  return (
    <section className="w-full py-20 lg:py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto bg-[#070E0D] border-b border-white/[0.06]">
      <div className="flex flex-col gap-3 text-left max-w-2xl mb-14 animate-on-scroll">
        <span className="pill-eyebrow self-start">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Guarantees
        </span>
        <h2 className="text-4xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F5F6F2]">
          Built-in guarantees
        </h2>
        <p className="text-lg text-[#9CA8A3] max-w-2xl mt-2">
          We strip away the risk of working with external partners by embedding trust and accountability into our core offering.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 perspective-1200">
        {guarantees.map((item, idx) => {
          const isInspected = activeCard === idx;
          return (
            <Card3D
              key={item.title}
              maxTilt={7}
              glare={true}
              scale={1.03}
              borderGlow={true}
              glowColor={`${item.accent}80`}
              className="animate-on-scroll rounded-2xl"
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <div
                onClick={() => setActiveCard(idx)}
                className={`group h-full spatial-card border rounded-2xl p-8 flex flex-col transition-all duration-500 relative overflow-hidden cursor-pointer ${
                  isInspected ? 'border-white/25' : 'border-white/[0.08] hover:border-white/20'
                }`}
              >
                <div
                  className="absolute -bottom-16 -right-16 w-32 h-32 rounded-full blur-3xl transition-all duration-700 opacity-0 group-hover:opacity-100"
                  style={{ backgroundColor: `${item.accent}15` }}
                />

                {/* Header: Icon + Executive Clause Index */}
                <div className="flex items-start justify-between gap-3 mb-6">
                  <div
                    className="relative w-14 h-14 rounded-xl flex items-center justify-center transition-all duration-500 group-hover:shadow-lg"
                    style={{
                      backgroundColor: `${item.accent}12`,
                    }}
                  >
                    <span
                      className="material-symbols-outlined text-[28px] transition-all duration-500 group-hover:scale-110"
                      style={{ color: item.accent }}
                    >
                      {item.icon}
                    </span>
                    <div
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ boxShadow: `0 0 20px ${item.accent}25, inset 0 0 20px ${item.accent}08` }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-mono uppercase tracking-widest border rounded-full px-2.5 py-1 transition-colors"
                    style={{
                      color: isInspected ? item.accent : '#9CA8A3',
                      borderColor: isInspected ? `${item.accent}55` : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    Protection 0{idx + 1}
                  </span>
                </div>

                {/* Core Guarantee Text */}
                <h3 className="relative text-lg font-['Bricolage_Grotesque',sans-serif] font-semibold text-[#F5F6F2] group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="relative text-sm text-[#9CA8A3] mt-3 leading-relaxed group-hover:text-[#9CA8A3] transition-colors">
                  {item.description}
                </p>

                {/* Simple Tactile Safeguard Inspector Footer */}
                <div className="mt-6 pt-5 border-t border-white/[0.07]">
                  {idx === 0 && (
                    <div className="space-y-2 font-mono text-[10px]">
                      <div className="flex items-center justify-between text-[#9CA8A3]">
                        <span>APPROVAL GATE</span>
                        <span className="text-[#EBD29B]">{milestoneLabels[milestoneStage]}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {milestoneLabels.map((lbl, mIdx) => (
                          <button
                            key={lbl}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCard(0);
                              setMilestoneStage(mIdx);
                            }}
                            className={`py-1 rounded border text-center transition-colors cursor-pointer ${
                              milestoneStage === mIdx
                                ? 'bg-[#D4A853]/20 border-[#D4A853]/60 text-[#EBD29B]'
                                : 'bg-white/[0.03] border-white/[0.06] text-[#9CA8A3] hover:text-white'
                            }`}
                          >
                            M{mIdx + 1}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {idx === 1 && (
                    <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#081210] border border-white/[0.08] font-mono text-[10px]">
                      <span className="text-[#9CA8A3]">REPO HOLDER</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">
                        Your Business (100%)
                      </span>
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="space-y-1.5 font-mono text-[10px]">
                      <div className="flex items-center justify-between text-[#9CA8A3]">
                        <span>POST-LAUNCH WINDOW</span>
                        <span className="text-emerald-400">Day 1 &rarr; Day 30 Active</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div className="h-full w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-[#D4A853]" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card3D>
          );
        })}
      </div>
    </section>
  );
};

export default WhySakhamSection;
