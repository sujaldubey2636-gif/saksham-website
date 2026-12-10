import React, { useState } from 'react';

const FounderVideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-[#050A18] border-b border-[#1B2D54]">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        <span className="text-xs font-mono text-[#F59E0B] uppercase tracking-widest mb-4">
          // WHY SAKSHAM
        </span>
        <h2 className="text-3xl md:text-5xl font-['Bricolage_Grotesque',sans-serif] font-bold tracking-tight text-[#F8FAFC] mb-6 max-w-3xl">
          We don't just build websites. <br className="hidden md:block"/>
          <span className="text-[#94A3B8]">We build digital engines.</span>
        </h2>
        <p className="text-base text-[#94A3B8] max-w-2xl mb-12">
          Watch this 60-second video to understand how we help small and medium businesses escape bloated agency retainers and ship faster.
        </p>

        {/* Video Player Wrapper */}
        <div className="w-full aspect-video bg-[#0B152B] border border-[#1B2D54] rounded-xl overflow-hidden relative group shadow-2xl">
          
          {!isPlaying ? (
            <div 
              className="absolute inset-0 w-full h-full cursor-pointer flex flex-col items-center justify-center"
              onClick={() => setIsPlaying(true)}
            >
              {/* Fake Thumbnail Background */}
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A18] via-transparent to-transparent"></div>

              {/* Play Button */}
              <div className="relative z-10 w-20 h-20 rounded-full bg-[#F59E0B] text-[#050A18] flex items-center justify-center pl-2 shadow-[0_0_30px_rgba(245,158,11,0.3)] group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="relative z-10 mt-6 text-sm font-mono text-[#F8FAFC] bg-[#050A18]/80 px-4 py-2 rounded border border-[#1B2D54]">
                Play Founder Message (1:00)
              </span>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#0B152B]">
              <span className="material-symbols-outlined text-4xl text-[#F59E0B] mb-4">video_camera_front</span>
              <p className="text-[#F8FAFC] font-mono text-sm">Video Coming Soon!</p>
              <p className="text-[#94A3B8] text-xs mt-2">Upload to YouTube/Vimeo and we will embed it here.</p>
              <button 
                onClick={() => setIsPlaying(false)}
                className="mt-6 text-xs text-[#94A3B8] hover:text-[#F8FAFC] underline"
              >
                Close player
              </button>
            </div>
          )}
          
        </div>
        
      </div>
    </section>
  );
};

export default FounderVideoSection;
