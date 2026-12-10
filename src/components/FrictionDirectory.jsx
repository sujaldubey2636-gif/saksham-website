import React, { useState } from 'react';
import { DIRECTORY_CATEGORIES, PROBLEM_DIRECTORY } from '../data/frictionLabData';

export default function FrictionDirectory({ onSolveBottleneck }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(PROBLEM_DIRECTORY[0].id);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = PROBLEM_DIRECTORY.filter((item) => {
    const categoryMatch = selectedCategory === 'All' || item.category === selectedCategory;
    if (!categoryMatch) return false;
    if (!normalizedQuery) return true;
    return (
      item.question.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.fix.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="w-full">
      {/* Header + Live Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <span className="pill-eyebrow mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E58E26]" />
            Full Diagnostic Directory
          </span>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-['Bricolage_Grotesque',sans-serif] font-extrabold tracking-tight text-[#F8FAFC] uppercase">
            Every Problem &amp; How We Fix It
          </h3>
        </div>

        {/* Minimal Keyword Search Input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <span className="material-symbols-outlined text-[18px] text-[#8A919E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter bottlenecks (e.g. speed, WhatsApp)..."
            aria-label="Search bottlenecks directory"
            className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-[#1A1C21] border border-[#2A2D35] focus:border-[#E58E26] text-xs sm:text-sm text-[#F0F1F3] placeholder:text-[#8A919E] outline-none font-['IBM_Plex_Sans',sans-serif] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search filter"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8A919E] hover:text-white cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills Row */}
      <div className="mb-8">
        <div className="font-mono text-[11px] uppercase tracking-widest text-[#8A919E] mb-3">
          Filter by Business Impact ({visibleItems.length} matched)
        </div>
        <div className="flex flex-wrap gap-2">
          {DIRECTORY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-mono text-xs transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-[#F8FAFC] text-[#121316] border-[#F8FAFC] font-bold shadow-sm'
                    : 'bg-[#1A1C21] text-[#cbd5e1] border-[#2A2D35] hover:border-[#E58E26]/60 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hairline Divided Table Header */}
      <div className="hidden sm:flex items-center justify-between py-2.5 border-b border-white/15 font-mono text-[11px] uppercase tracking-widest text-[#8A919E]">
        <span>Business Friction</span>
        <span>Category &bull; Inspect Fix</span>
      </div>

      {/* Expandable Rows */}
      <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
        {visibleItems.length === 0 ? (
          <div className="py-10 text-center font-mono text-xs text-[#8A919E]">
            No bottlenecks matched "{query}".{' '}
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
              }}
              className="text-[#E58E26] underline cursor-pointer ml-1"
            >
              Reset filters
            </button>
          </div>
        ) : (
          visibleItems.map((item) => {
            const isOpen = expandedId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer hover:bg-white/[0.02] px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-lg transition-colors"
                >
                  <span
                    className={`font-['IBM_Plex_Sans',sans-serif] text-sm sm:text-base md:text-[17px] leading-snug transition-colors ${
                      isOpen ? 'text-[#ffcf70] font-semibold' : 'text-[#F0F1F3] group-hover:text-white'
                    }`}
                  >
                    {item.question}
                  </span>

                  <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                    <span
                      className={`hidden md:inline-block font-mono text-xs px-2.5 py-1 rounded-full border transition-colors ${
                        isOpen
                          ? 'border-[#E58E26]/45 text-[#ffcf70] bg-[#E58E26]/10'
                          : 'border-white/[0.08] text-[#8A919E]'
                      }`}
                    >
                      {item.category}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        isOpen
                          ? 'rotate-45 bg-[#E58E26] text-[#121316] border-[#E58E26]'
                          : 'border-white/15 text-[#9BA3B0] group-hover:border-[#E58E26]/60 group-hover:text-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[18px]">add</span>
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="pb-6 pt-1 px-2 sm:px-3 -mx-2 sm:-mx-3 animate-fade-in">
                    <div className="spatial-card rounded-xl p-5 sm:p-6 border border-[#E58E26]/25 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                      <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/[0.08] pb-4 md:pb-0 md:pr-5">
                        <div className="font-mono text-[10px] uppercase tracking-widest text-rose-400 font-semibold mb-1.5">
                          Why It Costs You Revenue
                        </div>
                        <p className="text-xs sm:text-sm text-[#cbd5e1] leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                          {item.cost}
                        </p>
                      </div>

                      <div className="md:col-span-5">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-emerald-400 font-semibold mb-1.5">
                          <span>How Team SAKSHAM Solves It</span>
                          <span className="text-[#8A919E]">&bull; {item.timeline}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#F8FAFC] leading-relaxed font-['IBM_Plex_Sans',sans-serif]">
                          {item.fix}
                        </p>
                      </div>

                      <div className="md:col-span-3 flex md:justify-end">
                        <button
                          type="button"
                          onClick={() => onSolveBottleneck(item.estimatorType, item.category)}
                          className="w-full md:w-auto btn-primary rounded-xl text-xs px-4 py-2.5 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <span>Scope This Fix</span>
                          <span>&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
