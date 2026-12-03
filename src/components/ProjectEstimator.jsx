import React, { useState } from 'react';
import Card3D from './Card3D';

const ProjectEstimator = ({ onSelectScope, preselectedType }) => {
  const [projectType, setProjectType] = useState('High-Converting Website');
  const [appliedPreselect, setAppliedPreselect] = useState(preselectedType || '');
  const [timeline, setTimeline] = useState('Standard (14 days)');
  const [startingPoint, setStartingPoint] = useState('Content ready');

  if (preselectedType && preselectedType !== appliedPreselect) {
    setAppliedPreselect(preselectedType);
    setProjectType(preselectedType);
  }

  const types = [
    { title: 'High-Converting Website', desc: 'Bespoke 3D/modern marketing site built for speed & client trust' },
    { title: 'Custom Web App & Portal', desc: 'Client dashboard, booking flow, or interactive platform' },
    { title: 'Workflow & API Automation', desc: 'Connect CRMs, WhatsApp, and eliminate manual busywork' },
    { title: 'Full Digital Overhaul', desc: 'Complete rebuild: UI, backend integrations, and SEO foundation' },
  ];

  const timelines = [
    { title: 'Standard (14 days)', desc: 'Thoroughly tested, milestone-reviewed development sprint' },
    { title: 'Fast-track (7 days)', desc: 'Hyper-focused dedicated sprint for urgent launches' },
  ];

  const points = [
    { title: 'Content ready', desc: 'You have brand assets and copywriting prepared' },
    { title: 'Starting from scratch', desc: 'We draft clear copy, structure brand trust, and design assets' },
  ];

  const scopeSummary = `${projectType} [${timeline}, ${startingPoint}]`;

  const handleGetStarted = () => {
    if (onSelectScope) {
      onSelectScope(scopeSummary);
    }
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const whatsappMessage = encodeURIComponent(
    `Hi Saksham, I just estimated my project on your website:\n\n` +
      `• Type: ${projectType}\n` +
      `• Timeline: ${timeline}\n` +
      `• Status: ${startingPoint}\n\n` +
      `Can we lock in scope and review milestone pricing?`
  );

  return (
    <section id="estimator-section" className="scroll-mt-24 py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-[#2A2D35]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-xs font-mono text-[#E58E26] mb-3">
          <span>// INSTANT CLARITY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F0F1F3] font-['Bricolage_Grotesque',sans-serif]">
          Estimate your scope and timeline.
        </h2>
        <p className="text-base text-[#8A919E] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
          Configure your exact deliverables below to preview turnaround, onboarding terms, and code ownership protections.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-start animate-on-scroll delay-100">
          {/* Left Controls (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8 font-['IBM_Plex_Sans',sans-serif]">
            <div>
              <label className="text-xs font-mono text-[#F0F1F3] mb-3 block">
                1. SELECT PROJECT SPECIFICATION
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-on-scroll delay-100">
                {types.map((type) => (
                  <button
                    key={type.title}
                    type="button"
                    onClick={() => setProjectType(type.title)}
                    className={`text-left rounded-lg p-4 border transition-colors cursor-pointer ${
                      projectType === type.title
                        ? 'border-[#E58E26] bg-[#1A1C21] shadow-[0_0_20px_rgba(229,142,38,0.12)]'
                        : 'border-[#2A2D35] bg-[#16181D] hover:border-[#8A919E]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F0F1F3]">{type.title}</div>
                    <div className="text-xs text-[#8A919E] mt-1 leading-relaxed">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#F0F1F3] mb-3 block">
                2. DESIRED DELIVERY PACE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-on-scroll delay-100">
                {timelines.map((t) => (
                  <button
                    key={t.title}
                    type="button"
                    onClick={() => setTimeline(t.title)}
                    className={`text-left rounded-lg p-4 border transition-colors cursor-pointer ${
                      timeline === t.title
                        ? 'border-[#E58E26] bg-[#1A1C21] shadow-[0_0_20px_rgba(229,142,38,0.12)]'
                        : 'border-[#2A2D35] bg-[#16181D] hover:border-[#8A919E]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F0F1F3]">{t.title}</div>
                    <div className="text-xs text-[#8A919E] mt-1 leading-relaxed">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#F0F1F3] mb-3 block">
                3. STARTING MATERIAL
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-on-scroll delay-100">
                {points.map((p) => (
                  <button
                    key={p.title}
                    type="button"
                    onClick={() => setStartingPoint(p.title)}
                    className={`text-left rounded-lg p-4 border transition-colors cursor-pointer ${
                      startingPoint === p.title
                        ? 'border-[#E58E26] bg-[#1A1C21] shadow-[0_0_20px_rgba(229,142,38,0.12)]'
                        : 'border-[#2A2D35] bg-[#16181D] hover:border-[#8A919E]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F0F1F3]">{p.title}</div>
                    <div className="text-xs text-[#8A919E] mt-1 leading-relaxed">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 3D Summary Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-24 perspective-1200">
            <Card3D
              maxTilt={5}
              glare={true}
              scale={1.01}
              borderGlow={true}
              glowColor="rgba(229,142,38,0.55)"
              className="rounded-xl"
            >
              <div className="glass-3d-panel rounded-xl p-6 sm:p-8 border border-[#2A2D35] shadow-2xl font-mono preserve-3d">
                <div className="flex items-center justify-between border-b border-[#2A2D35] pb-4">
                  <div>
                    <span className="text-xs text-[#8A919E]">ESTIMATED SPRINT</span>
                    <div className="text-3xl font-bold text-[#F0F1F3] mt-1">
                      {timeline === 'Standard (14 days)' ? '~14 Days' : '~7 Days'}
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-[#276375]/20 text-[#4cd7f6] border border-[#276375]/40 text-xs">
                    Milestone Locked
                  </div>
                </div>

                <div className="py-6 border-b border-[#2A2D35] space-y-3 font-['IBM_Plex_Sans',sans-serif] text-xs">
                  <div className="text-xs font-mono text-[#8A919E] mb-2">INCLUDED DELIVERABLES &amp; SAFEGUARDS:</div>
                  <div className="flex items-start gap-2.5 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>{projectType} Architecture &amp; Production Build</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>Mobile-First Speed Optimization (95+ Lighthouse target)</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>
                      {startingPoint === 'Content ready'
                        ? 'Full integration of your existing brand assets'
                        : 'Technical copywriting & visual direction included'}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>Day-1 GitHub Repository Ownership Transfer</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>Approve staging milestones before final payout + 30-day care</span>
                  </div>
                </div>

                <div className="pt-6 space-y-3">
                  <button
                    type="button"
                    onClick={handleGetStarted}
                    className="btn-primary w-full py-3 text-sm tracking-tight text-center cursor-pointer"
                  >
                    Lock In This Scope With Saksham &rarr;
                  </button>

                  <a
                    href={`https://wa.me/919867781756?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full py-3 text-xs flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined text-emerald-400 text-[16px]">chat</span>
                    <span>Send This Scope on WhatsApp</span>
                  </a>
                </div>

                <div className="mt-4 text-[11px] text-[#8A919E] text-center">
                  Pre-fills your inquiry directly with these parameters.
                </div>
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;
