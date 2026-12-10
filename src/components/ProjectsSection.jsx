import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Card3D from './Card3D';
import lifeFirstPreview from '../assets/life-first-healthcare.jpg';

const PROJECTS = [
  {
    title: 'Life First Healthcare',
    badge: 'VERIFIED LIVE CLIENT',
    isLiveVerified: true,
    category: 'Healthcare Web Platform',
    description:
      'Quality Home Healthcare, Delivered to Your Doorstep. A complete responsive platform built for Life First Healthcare (Navi Mumbai) featuring service booking, Pay Online flow, verified Google reviews, and 24/7 WhatsApp/call triage.',
    metric: { icon: 'verified', label: '2000+ Families · 4.9★ Google Rated' },
    imageSrc: lifeFirstPreview,
    imageAlt: 'Life First Healthcare live website homepage showcasing home healthcare services',
    domainLabel: 'life-first-healthcare.netlify.app',
    url: 'https://life-first-healthcare.netlify.app/',
    architectureHighlights: [
      { label: 'Frontend', value: 'Mobile-first responsive layout' },
      { label: 'Conversion', value: 'One-tap Call, WhatsApp & Callback modal' },
      { label: 'Trust Proof', value: 'Integrated verified Google reviews & Pay Online' },
    ],
    caseStudy: {
      problem:
        'Life First Healthcare relied primarily on phone inquiries and word-of-mouth across Navi Mumbai, making it harder for families facing urgent elder-care or ICU-at-home needs to discover verified services online 24/7.',
      solution:
        'Engineered a fast, mobile-first healthcare website featuring clear service breakdowns (elder care, nursing, physiotherapy, ICU at home), callback booking modal, Pay Online flow, and direct one-tap WhatsApp & phone CTAs.',
      outcome:
        'Live in production on Netlify serving patients 24/7 with clear service discovery, integrated customer reviews, and instant callback requests from mobile and desktop devices.',
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Netlify Edge'],
    },
  },
  {
    title: 'Aura Studio',
    badge: 'ARCHITECTURE SHOWCASE',
    isLiveVerified: false,
    category: 'Web Application & Booking Engine',
    description:
      'Boutique dental & wellness booking engine featuring unified calendar sync, instant SMS reminders, and zero checkout friction.',
    metric: { icon: 'speed', label: '99/100 PageSpeed Architecture' },
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC9G-TwQ1GEcGHRP8HHQPO9L0XjBmhhFQKaaCQdemTy5Skq_D1nX1m3BC5Nhsd4a2mYHuwOYnmnxknMP_gFRRq_vQFab0VxUmp2Yk3wOc5HG43BMY4BUImTJhA0VnavOIWwKmmdSNPbSh4Tds8rxQUgG4qphSVNL3E9m5Vy09lNd0KXfXWF1MCT3d9BV8FqoRaCEyUMBE2SIXTY8oazKR_lJHB2ueXIyQ1VeCmC44angNiO2llUiLAi',
    imageAlt: 'Aura Studio dental booking app dark mode UI showcase',
    domainLabel: 'aura-booking.showcase',
    architectureHighlights: [
      { label: 'Frontend', value: 'Next.js 14 + Instant Hero Slot Booking' },
      { label: 'Automation', value: 'Cal.com + Twilio SMS Confirmation Sync' },
      { label: 'Performance', value: 'Edge-cached sub-second load speed' },
    ],
    caseStudy: {
      problem:
        'Legacy WordPress booking sites often take 4+ seconds to load on mobile and force patients into manual back-and-forth WhatsApp coordination.',
      solution:
        'Architected a Next.js + Cal.com API webhook blueprint with automated SMS confirmations and instant slot reservation directly in the first fold.',
      outcome:
        'Demonstrates sub-second first contentful paint (0.38s target) and frictionless direct mobile appointment scheduling.',
      stack: ['Next.js 14', 'Tailwind CSS', 'Cal.com API', 'Twilio Webhooks', 'Edge CDN'],
    },
  },
  {
    title: 'Apex Logistics',
    badge: 'ARCHITECTURE SHOWCASE',
    isLiveVerified: false,
    category: 'Workflow & Dispatch Automation',
    description:
      'Automated dispatch and invoice pipeline routing regional shipments daily, generating PDF bill-of-lading and instant customer notifications.',
    metric: { icon: 'schedule', label: '14 hrs/wk Manual Work Saved' },
    imageSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB-jbbPrfdESCP2GDAgwHSnUU2IWrJYWzdyeNOZJzZRTSh6OkzFriuO4L8P-HpIGtPzu5gJ4xAEtSJu74oSD_QwdI_SIAFRWMVHhMGGuwHePXP4xU0gBxYbbrQEIxl7aJOhf2Skz90CFBA84U_YPp5SLYY53UjrywmOE1IAiJ6vzUdvlD8JxQE9HF8fvwm-Y29Wk20DtN-vrjjvESFZ6lppXjN1Et8N9Xii2uVn1TdF30SuEQ5-yteE',
    imageAlt: 'Apex Logistics dark automation dashboard showcase',
    domainLabel: 'apex-dispatch.showcase',
    architectureHighlights: [
      { label: 'Pipeline', value: 'Automated Make + Airtable Route Engine' },
      { label: 'Documents', value: 'Auto-generated branded PDF receipts' },
      { label: 'Notifications', value: 'Instant Webhook Tracking Emails' },
    ],
    caseStudy: {
      problem:
        'Manual re-keying of driver manifests into spreadsheets, creating Word invoices, and emailing PDFs one by one wastes hours every morning.',
      solution:
        'Designed an automated Make + Airtable pipeline that ingests route requests, assigns drivers, generates branded PDF bills of lading, and dispatches live status updates.',
      outcome:
        'Turns a repetitive 45-minute clerical dispatch workflow into an automated sub-minute pipeline.',
      stack: ['Make (Integromat)', 'Airtable Schema', 'REST Webhooks', 'PDF API', 'SendGrid'],
    },
  },
];

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(null);
  const [cardModes, setCardModes] = useState({});

  const toggleCardMode = (title, mode) => {
    setCardModes((prev) => ({ ...prev, [title]: mode }));
  };

  return (
    <section
      id="work-section"
      className="scroll-mt-24 py-20 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#070E0D] border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-14 md:mb-16 animate-on-scroll flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="pill-eyebrow mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              Recent Ships &amp; Capabilities
            </span>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F5F6F2] font-['Bricolage_Grotesque',sans-serif]">
              Real systems in production.
            </h2>
            <p className="text-base text-[#9CA8A3] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
              Switch between visual previews and live system architecture, inspect any case study, or open verified client launches directly.
            </p>
          </div>

          <Link to="/portfolio" className="btn-secondary rounded-xl text-xs border-white/10 shrink-0 self-start lg:self-auto flex items-center gap-2">
            <span>Full Client Archive</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </header>

        <div className="flex flex-col gap-14">
          {PROJECTS.map((project) => {
            const mode = cardModes[project.title] || 'preview';
            return (
              <article
                key={project.title}
                className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center group"
              >
                {/* 3D Browser Showcase Frame with Visual / Architecture Switcher */}
                <div className="w-full lg:w-3/5 shrink-0 perspective-1200">
                  <Card3D
                    maxTilt={7}
                    glare={true}
                    scale={1.015}
                    borderGlow={true}
                    glowColor={project.isLiveVerified ? 'rgba(16,185,129,0.55)' : 'rgba(212,168,83,0.55)'}
                    className="rounded-2xl"
                  >
                    <div className="w-full rounded-2xl glass-3d-panel border border-white/10 overflow-hidden shadow-2xl group-hover:border-[#34D399]/45 transition-colors preserve-3d">
                      {/* Sleek Modern Stage Top Bar */}
                      <div className="w-full h-10 bg-[#081210]/90 flex items-center justify-between px-4 border-b border-white/[0.08] gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              project.isLiveVerified ? 'bg-emerald-400 shadow-[0_0_8px_#10b981]' : 'bg-[#D4A853]'
                            }`}
                          />
                          <span className="text-[11px] font-mono text-[#9CA8A3] truncate">
                            {project.domainLabel}
                          </span>
                        </div>

                        <div className="flex items-center gap-1 bg-[#0d0f14] p-0.5 rounded-lg border border-white/10 font-mono text-[10px]">
                          <button
                            type="button"
                            onClick={() => toggleCardMode(project.title, 'preview')}
                            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                              mode === 'preview'
                                ? 'bg-[#D4A853] text-[#070E0D] font-semibold'
                                : 'text-[#9CA8A3] hover:text-[#F5F6F2]'
                            }`}
                          >
                            Preview
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleCardMode(project.title, 'specs')}
                            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                              mode === 'specs'
                                ? 'bg-[#34D399] text-[#070E0D] font-semibold'
                                : 'text-[#9CA8A3] hover:text-[#F5F6F2]'
                            }`}
                          >
                            Architecture
                          </button>
                        </div>
                      </div>

                      {mode === 'preview' ? (
                        <div
                          onClick={() => setActiveProject(project)}
                          className="relative aspect-video overflow-hidden bg-[#070E0D] cursor-pointer preserve-3d"
                        >
                          <img
                            src={project.imageSrc}
                            alt={project.imageAlt}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-700"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#081210]/80 via-transparent to-transparent opacity-60 group-hover:opacity-35 transition-opacity duration-500" />

                          {/* Subtle Glass Reflection Sheen on Hover */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.06] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          />

                          {/* Floating 3D Companion Mobile Viewport (Parallax Depth Layer) */}
                          <div
                            className="hidden sm:block absolute bottom-3 right-3 w-24 md:w-28 aspect-[9/14] rounded-xl overflow-hidden border border-white/25 bg-[#0e1118] shadow-[0_18px_36px_rgba(0,0,0,0.85)] transition-transform duration-500 group-hover:-translate-y-1.5"
                            style={{ transform: 'translateZ(34px)' }}
                          >
                            <div className="h-3.5 bg-[#161922] border-b border-white/10 flex items-center justify-center">
                              <span className="w-5 h-1 rounded-full bg-white/25" />
                            </div>
                            <img
                              src={project.imageSrc}
                              alt=""
                              className="w-full h-full object-cover object-top"
                              loading="lazy"
                            />
                            <div className="absolute inset-x-0 bottom-0 py-0.5 bg-[#081210]/90 text-center text-[8px] font-mono text-[#EBD29B]">
                              LIVE MOBILE
                            </div>
                          </div>

                          {/* Floating 3D Metric HUD Badge */}
                          <div
                            className="absolute bottom-3 left-3 px-2.5 py-1.5 rounded-lg bg-[#0d1017]/90 border border-white/15 text-[10px] font-mono text-[#F5F6F2] backdrop-blur-md shadow-xl flex items-center gap-1.5"
                            style={{ transform: 'translateZ(26px)' }}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                project.isLiveVerified ? 'bg-emerald-400 animate-pulse' : 'bg-[#EBD29B]'
                              }`}
                            />
                            <span>{project.metric.label}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="aspect-video p-5 sm:p-7 bg-[#0D1917] flex flex-col justify-between animate-fade-in preserve-3d">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-mono text-[#EBD29B] uppercase tracking-wider">
                              EXECUTIVE SYSTEM ARCHITECTURE
                            </span>
                            <span className="text-[10px] font-mono text-emerald-400">
                              {project.metric.label}
                            </span>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto py-3 preserve-3d">
                            {project.architectureHighlights.map((item, hIdx) => (
                              <div
                                key={item.label}
                                className="relative p-3.5 rounded-xl bg-[#0D1917]/95 border border-white/10 flex flex-col justify-between gap-1.5 shadow-xl overflow-hidden"
                                style={{ transform: `translateZ(${(hIdx + 1) * 10}px)` }}
                              >
                                <div className="pointer-events-none absolute top-0 inset-x-0 h-[1.5px] overflow-hidden opacity-75">
                                  <div
                                    className="w-10 h-full bg-gradient-to-r from-transparent via-[#34D399] to-transparent animate-packet-travel"
                                    style={{ animationDelay: `${hIdx * 0.6}s` }}
                                  />
                                </div>
                                <span className="text-[10px] font-mono text-[#D4A853] uppercase tracking-wider">
                                  0{hIdx + 1} // {item.label}
                                </span>
                                <span className="text-xs text-[#F5F6F2] font-['IBM_Plex_Sans',sans-serif] leading-snug">
                                  {item.value}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1B332D]/70">
                            {project.caseStudy.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded bg-[#0D1917] border border-[#1B332D] text-[10px] font-mono text-[#9CA8A3]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Card3D>
                </div>

                {/* Project Narrative & Actions */}
                <div className="w-full lg:w-2/5 flex flex-col items-start font-['IBM_Plex_Sans',sans-serif]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono text-[#34D399] bg-[#134E3F]/20 px-2.5 py-1 rounded border border-[#134E3F]/40 uppercase tracking-wide">
                      {project.category}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-1 rounded border uppercase tracking-wider ${
                        project.isLiveVerified
                          ? 'text-emerald-300 bg-emerald-950/60 border-emerald-500/40'
                          : 'text-[#9CA8A3] bg-[#0D1917] border-[#1B332D]'
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F6F2] mt-3 font-['Bricolage_Grotesque',sans-serif]">
                    {project.title}
                  </h3>

                  <p className="text-sm text-[#9CA8A3] mt-3 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm font-mono text-emerald-400">
                    <span className="material-symbols-outlined text-[18px]">
                      {project.metric.icon}
                    </span>
                    <span>{project.metric.label}</span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-[#D4A853] hover:text-[#C19440] font-semibold tracking-tight border-b border-[#D4A853]/40 pb-0.5 cursor-pointer"
                    >
                      <span>Inspect Full Case Study &rarr;</span>
                    </button>
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#34D399]/10 border border-[#34D399]/30 text-xs font-mono text-[#34D399] hover:bg-[#34D399]/20 transition-colors"
                      >
                        <span>Visit Live Site</span>
                        <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 md:mt-16 flex justify-center">
          <Link to="/portfolio" className="btn-primary flex items-center gap-2">
            View All Client Websites &amp; Ships <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </Link>
        </div>
      </div>

      {/* Case Study Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-fade-in"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#0D1917] border border-[#1B332D] rounded-xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-[#9CA8A3] hover:text-[#F5F6F2] p-1 rounded font-mono text-xs cursor-pointer"
            >
              &#10005; [close]
            </button>

            <div className="flex flex-col gap-1 pr-8">
              <span className="text-xs font-mono text-[#D4A853]">{activeProject.badge}</span>
              <h3 className="text-2xl font-bold text-[#F5F6F2] font-['Bricolage_Grotesque',sans-serif]">
                {activeProject.title}
              </h3>
              <span className="text-xs font-mono text-[#9CA8A3]">{activeProject.category}</span>
            </div>

            <div className="mt-6 space-y-6 font-['IBM_Plex_Sans',sans-serif] text-sm">
              <div className="p-4 rounded bg-[#0D1917] border border-[#1B332D]">
                <div className="text-xs font-mono text-rose-400 font-semibold mb-1">THE BOTTLENECK</div>
                <p className="text-[#9CA8A3] leading-relaxed">
                  {activeProject.caseStudy.problem}
                </p>
              </div>

              <div className="p-4 rounded bg-[#0D1917] border border-[#1B332D]">
                <div className="text-xs font-mono text-[#34D399] font-semibold mb-1">THE ENGINEERING SOLUTION</div>
                <p className="text-[#9CA8A3] leading-relaxed">
                  {activeProject.caseStudy.solution}
                </p>
              </div>

              <div className="p-4 rounded bg-[#0D1917] border border-emerald-900/40">
                <div className="text-xs font-mono text-emerald-400 font-semibold mb-1">MEASURABLE OUTCOME</div>
                <p className="text-[#F5F6F2] leading-relaxed font-medium">
                  {activeProject.caseStudy.outcome}
                </p>
              </div>

              <div>
                <div className="text-xs font-mono text-[#9CA8A3] mb-2">DEPLOYED STACK</div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.caseStudy.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded bg-[#0D1917] border border-[#1B332D] text-xs font-mono text-[#F5F6F2]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1B332D] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProject(null);
                      document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="btn-primary text-xs cursor-pointer"
                  >
                    Discuss a similar build &rarr;
                  </button>
                  {activeProject.url && (
                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs flex items-center gap-1.5"
                    >
                      <span>Open Live Site</span>
                      <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  className="text-xs font-mono text-[#9CA8A3] hover:text-[#F5F6F2] cursor-pointer"
                >
                  Back to projects
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
