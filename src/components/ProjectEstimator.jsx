import React, { useState } from 'react';
import Card3D from './Card3D';

const ARCHITECTURE_STACKS = {
  'High-Converting Website': [
    { layer: 'UI & 3D Experience', detail: 'React + Tailwind v4 + Interactive Depth', color: '#E58E26' },
    { layer: 'Lead Capture', detail: 'Web3Forms + Instant WhatsApp Context Routing', color: '#4cd7f6' },
    { layer: 'Global Delivery', detail: 'Edge CDN + 95+ Speed & SEO Meta Structure', color: '#10b981' },
  ],
  'Custom Web App & Portal': [
    { layer: 'Interactive Client App', detail: 'Role-Based Dashboards, Auth & Booking Flows', color: '#E58E26' },
    { layer: 'Realtime Data & APIs', detail: 'PostgreSQL / REST Webhooks + Validation', color: '#4cd7f6' },
    { layer: 'Security & Monitoring', detail: 'Access Rules, GitHub Handoff & 30-Day Care', color: '#10b981' },
  ],
  'Workflow & API Automation': [
    { layer: 'Trigger Ingestion', detail: 'Forms, Payments & CRM Events Captured Live', color: '#E58E26' },
    { layer: 'Orchestration Engine', detail: 'Zero-Manual Sync, PDF Docs & Routing Rules', color: '#4cd7f6' },
    { layer: 'Instant Alerts', detail: 'Automated WhatsApp, Email & Sheet Logging', color: '#10b981' },
  ],
  'Full Digital Overhaul': [
    { layer: 'Brand & UI Rebuild', detail: 'Modern 3D Visuals + Conversion Copywriting', color: '#E58E26' },
    { layer: 'Full Stack & Automations', detail: 'Database, Analytics & Booking Integrations', color: '#4cd7f6' },
    { layer: 'Ownership & Growth', detail: 'GitHub Repo Transfer + Search Foundations', color: '#10b981' },
  ],
};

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
  const activeStack = ARCHITECTURE_STACKS[projectType] || ARCHITECTURE_STACKS['High-Converting Website'];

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
    <section id="estimator-section" className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <span className="pill-eyebrow mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E58E26]" />
          Instant Scope Clarity
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] font-['Bricolage_Grotesque',sans-serif]">
          Estimate your scope and live system stack.
        </h2>
        <p className="text-base text-[#8A919E] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
          Select your project below to watch your 3D architecture stack assemble and lock in clear onboarding terms.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 items-start animate-on-scroll delay-100">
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

          {/* Right 3D Summary + Live Architecture Stack Card (5 cols) */}
          <div className="lg:col-span-5 sticky top-24 perspective-1200">
            <Card3D
              maxTilt={5}
              glare={true}
              scale={1.01}
              borderGlow={true}
              glowColor="rgba(229,142,38,0.55)"
              className="rounded-2xl"
            >
              <div className="glass-3d-panel rounded-2xl p-6 sm:p-7 border border-white/10 shadow-2xl font-mono preserve-3d">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <span className="text-xs text-[#8A919E]">ESTIMATED SPRINT</span>
                    <div className="text-3xl font-bold text-[#F0F1F3] mt-1">
                      {timeline === 'Standard (14 days)' ? '~14 Days' : '~7 Days'}
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-[#276375]/20 text-[#4cd7f6] border border-[#276375]/40 text-xs">
                    Milestone Locked
                  </div>
                </div>

                {/* Live 3D Layered System Stack Visualizer */}
                <div className="py-5 border-b border-white/[0.08]">
                  <div className="text-[11px] font-mono text-[#8A919E] mb-3 flex items-center justify-between">
                    <span>3D ARCHITECTURE BLUEPRINT</span>
                    <span className="text-[#4cd7f6]">3 LAYERS ACTIVE</span>
                  </div>
                  <div className="space-y-2.5 isometric-stack">
                    {activeStack.map((item, idx) => (
                      <div
                        key={`${projectType}-${item.layer}`}
                        className="p-3 rounded-lg bg-[#121316]/90 border border-[#2A2D35] transition-all duration-300 animate-fade-in flex items-start gap-3"
                        style={{
                          borderLeftWidth: '3px',
                          borderLeftColor: item.color,
                          transform: `translateZ(${(3 - idx) * 8}px)`,
                        }}
                      >
                        <span
                          className="text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5"
                          style={{ backgroundColor: `${item.color}20`, color: item.color }}
                        >
                          L{idx + 1}
                        </span>
                        <div className="min-w-0 font-['IBM_Plex_Sans',sans-serif]">
                          <div className="text-xs font-semibold text-[#F0F1F3]">{item.layer}</div>
                          <div className="text-[11px] text-[#8A919E] mt-0.5">{item.detail}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Deliverables & Safeguards */}
                <div className="py-4 border-b border-[#2A2D35] space-y-2 font-['IBM_Plex_Sans',sans-serif] text-xs">
                  <div className="flex items-start gap-2 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>
                      {startingPoint === 'Content ready'
                        ? 'Full implementation of your existing assets'
                        : 'Copywriting & conversion layout direction included'}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#F0F1F3]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>Day-1 GitHub repo + 30-day post-launch care</span>
                  </div>
                </div>

                <div className="pt-5 space-y-2.5">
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
              </div>
            </Card3D>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectEstimator;
