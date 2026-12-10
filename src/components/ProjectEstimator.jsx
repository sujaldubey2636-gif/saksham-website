import React, { useState } from 'react';
import Card3D from './Card3D';
import HoloStack3D from './HoloStack3D';

const ARCHITECTURE_STACKS = {
  'High-Converting Website': [
    { layer: 'UI & 3D Experience', detail: 'React + Tailwind v4 + Interactive Depth', color: '#F59E0B' },
    { layer: 'Lead Capture', detail: 'Web3Forms + Instant WhatsApp Context Routing', color: '#38BDF8' },
    { layer: 'Global Delivery', detail: 'Edge CDN + 95+ Speed & SEO Meta Structure', color: '#10b981' },
  ],
  'Custom Web App & Portal': [
    { layer: 'Interactive Client App', detail: 'Role-Based Dashboards, Auth & Booking Flows', color: '#F59E0B' },
    { layer: 'Realtime Data & APIs', detail: 'PostgreSQL / REST Webhooks + Validation', color: '#38BDF8' },
    { layer: 'Security & Monitoring', detail: 'Access Rules, GitHub Handoff & 30-Day Care', color: '#10b981' },
  ],
  'Workflow & API Automation': [
    { layer: 'Trigger Ingestion', detail: 'Forms, Payments & CRM Events Captured Live', color: '#F59E0B' },
    { layer: 'Orchestration Engine', detail: 'Zero-Manual Sync, PDF Docs & Routing Rules', color: '#38BDF8' },
    { layer: 'Instant Alerts', detail: 'Automated WhatsApp, Email & Sheet Logging', color: '#10b981' },
  ],
  'Full Digital Overhaul': [
    { layer: 'Brand & UI Rebuild', detail: 'Modern 3D Visuals + Conversion Copywriting', color: '#F59E0B' },
    { layer: 'Full Stack & Automations', detail: 'Database, Analytics & Booking Integrations', color: '#38BDF8' },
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
    <section id="estimator-section" className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#050A18] border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        <span className="pill-eyebrow mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
          Instant Scope Clarity
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F8FAFC] font-['Bricolage_Grotesque',sans-serif]">
          Estimate your scope and live system stack.
        </h2>
        <p className="text-base text-[#94A3B8] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
          Select your project below to watch your 3D architecture stack assemble and lock in clear onboarding terms.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-12 items-start animate-on-scroll delay-100">
          {/* Left Controls (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-8 font-['IBM_Plex_Sans',sans-serif]">
            <div>
              <label className="text-xs font-mono text-[#F8FAFC] mb-3 block">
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
                        ? 'border-[#F59E0B] bg-[#0B152B] shadow-[0_0_20px_rgba(245,158,11,0.12)]'
                        : 'border-[#1B2D54] bg-[#0B152B] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F8FAFC]">{type.title}</div>
                    <div className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{type.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#F8FAFC] mb-3 block">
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
                        ? 'border-[#F59E0B] bg-[#0B152B] shadow-[0_0_20px_rgba(245,158,11,0.12)]'
                        : 'border-[#1B2D54] bg-[#0B152B] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F8FAFC]">{t.title}</div>
                    <div className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{t.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-[#F8FAFC] mb-3 block">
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
                        ? 'border-[#F59E0B] bg-[#0B152B] shadow-[0_0_20px_rgba(245,158,11,0.12)]'
                        : 'border-[#1B2D54] bg-[#0B152B] hover:border-[#94A3B8]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F8FAFC]">{p.title}</div>
                    <div className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{p.desc}</div>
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
              glowColor="rgba(245,158,11,0.55)"
              className="rounded-2xl"
            >
              <div className="glass-3d-panel rounded-2xl p-6 sm:p-7 border border-white/10 shadow-2xl font-mono preserve-3d">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div>
                    <span className="text-xs text-[#94A3B8]">ESTIMATED SPRINT</span>
                    <div className="text-3xl font-bold text-[#F8FAFC] mt-1">
                      {timeline === 'Standard (14 days)' ? '~14 Days' : '~7 Days'}
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-[#1E3A8A]/20 text-[#38BDF8] border border-[#1E3A8A]/40 text-xs">
                    Milestone Locked
                  </div>
                </div>

                {/* Interactive Draggable 3D Exploded System Blueprint */}
                <HoloStack3D
                  layers={activeStack}
                  projectType={projectType}
                  isFastTrack={timeline === 'Fast-track (7 days)'}
                />

                {/* Deliverables & Safeguards */}
                <div className="py-4 border-b border-[#1B2D54] space-y-2 font-['IBM_Plex_Sans',sans-serif] text-xs">
                  <div className="flex items-start gap-2 text-[#F8FAFC]">
                    <span className="text-emerald-400 font-bold">&#10003;</span>
                    <span>
                      {startingPoint === 'Content ready'
                        ? 'Full implementation of your existing assets'
                        : 'Copywriting & conversion layout direction included'}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[#F8FAFC]">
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
