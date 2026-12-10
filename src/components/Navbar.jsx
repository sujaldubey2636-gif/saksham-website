import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from './Logo';

const TRACKED_SECTIONS = [
  'friction-lab',
  'onboarding-section',
  'services-section',
  'work-section',
  'estimator-section',
  'feedback-section',
  'contact-section',
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const progressBarRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let rafId = null;

    const updateNavbar = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      if (location.pathname === '/') {
        if (y < 280) {
          setActiveSection('home');
          return;
        }
        const offset = y + 160;
        let current = 'home';
        for (const id of TRACKED_SECTIONS) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= offset) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateNavbar);
      }
    };

    updateNavbar();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNav = (id) => {
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      const poll = setInterval(() => {
        const el = document.getElementById(id);
        if (el) {
          clearInterval(poll);
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
      setTimeout(() => clearInterval(poll), 5000);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const isPortfolio = location.pathname === '/portfolio';
  const navClass = (id) => {
    const isActive = !isPortfolio && activeSection === id;
    return isActive
      ? 'px-3 py-1.5 rounded-lg bg-white/10 text-[#ffcf70] font-semibold transition-all whitespace-nowrap cursor-pointer select-none shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
      : 'px-3 py-1.5 rounded-lg text-[#9BA3B0] hover:text-[#F0F1F3] hover:bg-white/5 transition-all whitespace-nowrap cursor-pointer select-none';
  };

  const navLinks = [
    {
      label: 'Home',
      id: 'home',
      action: () => {
        setMenuOpen(false);
        if (location.pathname === '/') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          navigate('/');
        }
      },
      isLink: false,
    },
    { label: 'Fix Lab', id: 'friction-lab', action: () => handleNav('friction-lab'), isLink: false },
    { label: 'Onboarding', id: 'onboarding-section', action: () => handleNav('onboarding-section'), isLink: false },
    { label: 'Services', id: 'services-section', action: () => handleNav('services-section'), isLink: false },
    { label: 'Work', id: 'work-section', action: () => handleNav('work-section'), isLink: false },
    { label: 'Client Ships', id: 'portfolio', to: '/portfolio', isLink: true },
    { label: 'Feedback', id: 'feedback-section', action: () => handleNav('feedback-section'), isLink: false },
    { label: 'Contact', id: 'contact-section', action: () => handleNav('contact-section'), isLink: false },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-10 pt-3 transition-all duration-300 pointer-events-none">
        <div
          className={`pointer-events-auto relative mx-auto transition-all duration-300 overflow-hidden ${
            scrolled || menuOpen
              ? 'max-w-6xl rounded-2xl bg-[#13161E]/[0.96] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.1)] px-5 sm:px-7'
              : 'max-w-7xl rounded-2xl bg-transparent border border-transparent px-2 sm:px-4'
          }`}
        >
          <div className="h-14 sm:h-16 flex items-center justify-between gap-4">
            {/* Left: Logo */}
            <div className="flex justify-start items-center shrink-0">
              <Link to="/" className="flex items-center gap-2 group" onClick={() => setMenuOpen(false)}>
                <Logo
                  size="custom"
                  className="h-6 md:h-7 w-auto max-w-full transition-[filter] duration-300 drop-shadow-none group-hover:drop-shadow-[0_0_8px_rgba(255,207,112,0.2)]"
                />
              </Link>
            </div>

            {/* Center: Floating Glass Navigation Links (Desktop Only) */}
            <div className="hidden lg:flex justify-center items-center">
              <nav className="flex items-center gap-1 text-[13px] font-mono">
                <Link
                  to="/"
                  onClick={(e) => {
                    if (location.pathname === '/') {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={navClass('home')}
                >
                  Home
                </Link>

                <a onClick={() => handleNav('friction-lab')} className={navClass('friction-lab')}>
                  Fix Lab
                </a>
                <a onClick={() => handleNav('onboarding-section')} className={navClass('onboarding-section')}>
                  Onboarding
                </a>
                <a onClick={() => handleNav('services-section')} className={navClass('services-section')}>
                  Services
                </a>
                <a onClick={() => handleNav('work-section')} className={navClass('work-section')}>
                  Work
                </a>
                <Link
                  to="/portfolio"
                  className={
                    isPortfolio
                      ? 'px-3 py-1.5 rounded-lg bg-[#4cd7f6]/15 text-[#4cd7f6] font-semibold transition-all whitespace-nowrap'
                      : 'px-3 py-1.5 rounded-lg text-[#9BA3B0] hover:text-[#F0F1F3] hover:bg-white/5 transition-all whitespace-nowrap'
                  }
                >
                  Client Ships
                </Link>
                <a onClick={() => handleNav('feedback-section')} className={navClass('feedback-section')}>
                  Feedback
                </a>
              </nav>
            </div>

            {/* Right: Desktop CTA + Mobile Hamburger */}
            <div className="flex justify-end items-center gap-3 shrink-0">
              <a
                onClick={() => handleNav('contact-section')}
                className="btn-primary text-xs sm:text-sm py-2.5 px-5 rounded-xl whitespace-nowrap cursor-pointer select-none hidden xl:inline-flex strict-hide-mobile shadow-[0_6px_20px_rgba(229,142,38,0.25)]"
              >
                Get in touch
              </a>

              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden flex flex-col items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-[#1A1C21]/90 hover:bg-[#24272e] transition-colors"
                aria-label="Toggle menu"
              >
                <span className={`block w-5 h-[2px] bg-[#F0F1F3] rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[4px]' : ''}`} />
                <span className={`block w-5 h-[2px] bg-[#F0F1F3] rounded-full my-[3px] transition-all duration-300 ${menuOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`block w-5 h-[2px] bg-[#F0F1F3] rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[4px]' : ''}`} />
              </button>
            </div>
          </div>

          {/* Smooth Scroll Progress Hairline inside floating bar */}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#ffcf70] via-[#E58E26] to-[#4cd7f6] pointer-events-none"
            style={{ transform: 'scaleX(0)', opacity: scrolled ? 0.9 : 0 }}
          />
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-[4.75rem] right-4 z-40 w-72 rounded-2xl bg-[#12151C]/98 border border-white/10 shadow-2xl transition-all duration-300 ease-out lg:hidden ${
          menuOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col p-5 gap-1.5">
          {navLinks.map((link) =>
            link.isLink ? (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all font-mono text-sm ${
                  isPortfolio ? 'text-[#4cd7f6] bg-white/10' : 'text-[#9BA3B0] hover:text-[#F0F1F3] hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                onClick={link.action}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all font-mono text-sm cursor-pointer select-none ${
                  !isPortfolio && activeSection === link.id
                    ? 'text-[#ffcf70] bg-white/10'
                    : 'text-[#9BA3B0] hover:text-[#F0F1F3] hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            )
          )}

          <div className="mt-4 pt-4 border-t border-white/10">
            <a
              onClick={() => handleNav('contact-section')}
              className="btn-primary w-full text-sm text-center rounded-xl cursor-pointer select-none"
            >
              Get in touch
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
