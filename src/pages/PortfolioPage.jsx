import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card3D from '../components/Card3D';
import lifeFirstPreview from '../assets/life-first-healthcare.jpg';

const ALL_PROJECTS = [
  {
    title: 'Life First Healthcare',
    category: 'Healthcare Web Platform',
    description:
      'Quality Home Healthcare, Delivered to Your Doorstep. A complete responsive platform for elder care, nursing, physiotherapy, and ICU at home across Navi Mumbai with Pay Online and 24/7 booking flows.',
    tags: ['Responsive UI', 'Online Payments', '24/7 Callback Flow'],
    imageSrc: lifeFirstPreview,
    domainLabel: 'life-first-healthcare.netlify.app',
    url: 'https://life-first-healthcare.netlify.app/',
  },
];

export default function PortfolioPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#050A18] text-[#F8FAFC] pt-28 pb-20 lg:pt-36 lg:pb-32 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 md:mb-24 text-center sm:text-left flex flex-col sm:flex-row justify-between items-end gap-6">
          <div className="max-w-2xl text-left">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-mono text-[#94A3B8] hover:text-[#38BDF8] mb-8 transition-colors"
            >
              &larr; BACK TO HOME
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#F8FAFC] font-['Bricolage_Grotesque',sans-serif]">
              Client Websites <span className="text-[#38BDF8]">&amp; Ships</span>
            </h1>
            <p className="text-lg text-[#94A3B8] mt-4 font-['IBM_Plex_Sans',sans-serif]">
              A verified archive of live client production builds. Zero bloat, maximum performance.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 perspective-1200">
          {ALL_PROJECTS.map((project, idx) => (
            <Card3D
              key={idx}
              maxTilt={8}
              glare={true}
              scale={1.02}
              borderGlow={true}
              glowColor="rgba(56,189,248,0.52)"
              className="rounded-xl h-full"
            >
              <div className="group h-full flex flex-col bg-[#0B152B] border border-[#1B2D54] rounded-xl overflow-hidden hover:border-[#38BDF8]/50 transition-colors duration-300 shadow-2xl">
                <div className="relative aspect-video bg-[#050A18] flex flex-col">
                  {/* MacOS Browser Chrome */}
                  <div className="w-full h-8 bg-[#0F1D3A] flex items-center justify-between px-3 shrink-0 border-b border-[#1B2D54] relative z-10">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                    </div>
                    <span className="text-[10px] font-mono text-[#94A3B8] truncate max-w-[160px]">
                      {project.domainLabel}
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      LIVE
                    </span>
                  </div>
                  <div className="relative flex-grow overflow-hidden">
                    <img
                      src={project.imageSrc}
                      alt={project.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B152B] to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-500" />
                  </div>
                  <div className="absolute top-11 left-4 z-20">
                    <span className="text-[10px] font-mono bg-[#050A18]/90 text-[#F8FAFC] px-2 py-1 rounded border border-[#1B2D54] uppercase tracking-widest shadow-lg">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 sm:p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold font-['Bricolage_Grotesque',sans-serif] text-[#F8FAFC]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-3 font-['IBM_Plex_Sans',sans-serif] flex-grow">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono text-[#94A3B8] bg-[#050A18] border border-[#1B2D54] px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center justify-center w-full bg-[#142342] hover:bg-[#F59E0B] hover:text-[#050A18] text-[#F8FAFC] font-mono text-xs uppercase tracking-wider py-3 rounded transition-colors duration-300"
                  >
                    Visit Live Site &rarr;
                  </a>
                </div>
              </div>
            </Card3D>
          ))}
        </div>
      </div>
    </div>
  );
}
