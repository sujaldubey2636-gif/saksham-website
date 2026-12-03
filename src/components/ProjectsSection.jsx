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

  return (
    <section
      id="work-section"
      className="scroll-mt-24 py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#121316] border-b border-[#2A2D35]"
    >
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 md:mb-20 animate-on-scroll flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#E58E26] mb-3">
              <span>// RECENT SHIPS &amp; CAPABILITIES</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F0F1F3] font-['Bricolage_Grotesque',sans-serif]">
              Real systems in production.
            </h2>
            <p className="text-base text-[#8A919E] max-w-2xl mt-3 font-['IBM_Plex_Sans',sans-serif]">
              Explore our verified client launches and production blueprints. Click any 3D preview to inspect the technical solution or visit the live site.
            </p>
          </div>

          <Link to="/portfolio" className="btn-secondary text-xs shrink-0 self-start lg:self-auto flex items-center gap-2">
            <span>Full Client Archive</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </header>

        <div className="flex flex-col gap-16">
          {PROJECTS.map((project) => (
            <article
              key={project.title}
              className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center group"
            >
              {/* 3D Browser Showcase Frame */}
              <div className="w-full lg:w-3/5 shrink-0 perspective-1200">
                <Card3D
                  maxTilt={8}
                  glare={true}
                  scale={1.02}
                  borderGlow={true}
                  glowColor={project.isLiveVerified ? 'rgba(16,185,129,0.55)' : 'rgba(229,142,38,0.55)'}
                  className="rounded-xl"
                >
                  <div
                    onClick={() => setActiveProject(project)}
                    className="w-full rounded-xl bg-[#1A1C21] border border-[#2A2D35] overflow-hidden cursor-pointer shadow-2xl group-hover:border-[#4cd7f6]/50 transition-colors preserve-3d"
                  >
                    {/* MacOS Browser Chrome */}
                    <div className="w-full h-8 bg-[#22252C] flex items-center justify-between px-3.5 border-b border-[#2A2D35]">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                      </div>
                      <div className="px-3 py-0.5 rounded bg-[#121316]/90 border border-[#2A2D35] text-[10px] font-mono text-[#8A919E] truncate max-w-[210px] sm:max-w-xs">
                        {project.domainLabel}
                      </div>
                      <span
                        className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase tracking-wider ${
                          project.isLiveVerified
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-[#2A2D35] text-[#8A919E]'
                        }`}
                      >
                        {project.isLiveVerified ? 'Live' : 'Demo'}
                      </span>
                    </div>

                    <div className="relative aspect-video overflow-hidden bg-[#121316]">
                      <img
                        src={project.imageSrc}
                        alt={project.imageAlt}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#121316]/70 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity duration-500" />
                    </div>
                  </div>
                </Card3D>
              </div>

              {/* Project Narrative & Actions */}
              <div className="w-full lg:w-2/5 flex flex-col items-start font-['IBM_Plex_Sans',sans-serif]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-[#4cd7f6] bg-[#276375]/20 px-2.5 py-1 rounded border border-[#276375]/40 uppercase tracking-wide">
                    {project.category}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-2 py-1 rounded border uppercase tracking-wider ${
                      project.isLiveVerified
                        ? 'text-emerald-300 bg-emerald-950/60 border-emerald-500/40'
                        : 'text-[#8A919E] bg-[#1A1C21] border-[#2A2D35]'
                    }`}
                  >
                    {project.badge}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#F0F1F3] mt-3 font-['Bricolage_Grotesque',sans-serif]">
                  {project.title}
                </h3>

                <p className="text-sm text-[#8A919E] mt-3 leading-relaxed">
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
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E58E26] hover:text-[#d07e1e] font-semibold tracking-tight border-b border-[#E58E26]/40 pb-0.5 cursor-pointer"
                  >
                    <span>Inspect Case Study &amp; Architecture &rarr;</span>
                  </button>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#4cd7f6]/10 border border-[#4cd7f6]/30 text-xs font-mono text-[#4cd7f6] hover:bg-[#4cd7f6]/20 transition-colors"
                    >
                      <span>Visit Live Site</span>
                      <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 md:mt-20 flex justify-center">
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
            className="w-full max-w-2xl bg-[#1A1C21] border border-[#2A2D35] rounded-xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 text-[#8A919E] hover:text-[#F0F1F3] p-1 rounded font-mono text-xs cursor-pointer"
            >
              &#10005; [close]
            </button>

            <div className="flex flex-col gap-1 pr-8">
              <span className="text-xs font-mono text-[#E58E26]">{activeProject.badge}</span>
              <h3 className="text-2xl font-bold text-[#F0F1F3] font-['Bricolage_Grotesque',sans-serif]">
                {activeProject.title}
              </h3>
              <span className="text-xs font-mono text-[#8A919E]">{activeProject.category}</span>
            </div>

            <div className="mt-6 space-y-6 font-['IBM_Plex_Sans',sans-serif] text-sm">
              <div className="p-4 rounded bg-[#141619] border border-[#2A2D35]">
                <div className="text-xs font-mono text-rose-400 font-semibold mb-1">THE BOTTLENECK</div>
                <p className="text-[#8A919E] leading-relaxed">
                  {activeProject.caseStudy.problem}
                </p>
              </div>

              <div className="p-4 rounded bg-[#141619] border border-[#2A2D35]">
                <div className="text-xs font-mono text-[#4cd7f6] font-semibold mb-1">THE ENGINEERING SOLUTION</div>
                <p className="text-[#8A919E] leading-relaxed">
                  {activeProject.caseStudy.solution}
                </p>
              </div>

              <div className="p-4 rounded bg-[#141619] border border-emerald-900/40">
                <div className="text-xs font-mono text-emerald-400 font-semibold mb-1">MEASURABLE OUTCOME</div>
                <p className="text-[#F0F1F3] leading-relaxed font-medium">
                  {activeProject.caseStudy.outcome}
                </p>
              </div>

              <div>
                <div className="text-xs font-mono text-[#8A919E] mb-2">DEPLOYED STACK</div>
                <div className="flex flex-wrap gap-2">
                  {activeProject.caseStudy.stack.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 rounded bg-[#141619] border border-[#2A2D35] text-xs font-mono text-[#F0F1F3]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#2A2D35] flex flex-wrap items-center justify-between gap-3">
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
                  className="text-xs font-mono text-[#8A919E] hover:text-[#F0F1F3] cursor-pointer"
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
