import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import FrictionLabSection from '../components/FrictionLabSection';
import OnboardingJourneySection from '../components/OnboardingJourneySection';
import ServicesSection from '../components/ServicesSection';
import ProjectsSection from '../components/ProjectsSection';
import BeforeAfterSection from '../components/BeforeAfterSection';
import ProjectEstimator from '../components/ProjectEstimator';
import TrustMatrixSection from '../components/TrustMatrixSection';
import WhySakhamSection from '../components/WhySakhamSection';
import LiveFeedbackSection from '../components/LiveFeedbackSection';
import AboutSection from '../components/AboutSection';
import OnboardingFaqSection from '../components/OnboardingFaqSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  const [selectedScope, setSelectedScope] = useState('');
  const [preselectedServiceType, setPreselectedServiceType] = useState('');
  const [showMobileCta, setShowMobileCta] = useState(false);

  // Scroll animation engine
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.animate-on-scroll').forEach((el) => {
        observer.observe(el);
      });
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  // Show quick mobile onboarding shortcut pill after scrolling past hero (only updates state on threshold cross)
  useEffect(() => {
    let lastShown = false;
    const onScroll = () => {
      const next = window.scrollY > 450;
      if (next !== lastShown) {
        lastShown = next;
        setShowMobileCta(next);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScopeFromLab = (estimatorType, category) => {
    setPreselectedServiceType(estimatorType);
    setSelectedScope(`${estimatorType} — Resolving "${category}" bottleneck`);
    document.getElementById('estimator-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClaimAudit = () => {
    setSelectedScope('Complimentary 15-Min Founder Tech & Conversion Audit (Scratch Pass)');
    document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="flex flex-col w-full bg-[#121316] text-[#F0F1F3]">
      <HeroSection />
      <FrictionLabSection
        onScopeProblem={handleScopeFromLab}
        onClaimAudit={handleClaimAudit}
      />
      <OnboardingJourneySection />
      <ServicesSection onSelectService={setPreselectedServiceType} />
      <ProjectsSection />
      <BeforeAfterSection />
      <ProjectEstimator
        onSelectScope={setSelectedScope}
        preselectedType={preselectedServiceType}
      />
      <TrustMatrixSection />
      <WhySakhamSection />
      <LiveFeedbackSection />
      <AboutSection />
      <OnboardingFaqSection />
      <ContactSection selectedScope={selectedScope} />

      {/* Mobile Floating Quick-Onboarding Pill (Opposite FloatingWhatsApp) */}
      {showMobileCta && (
        <button
          type="button"
          onClick={() => document.getElementById('contact-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="md:hidden fixed bottom-6 left-4 z-40 inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#E58E26] text-[#121316] font-mono text-xs font-bold shadow-[0_8px_24px_rgba(229,142,38,0.35)] active:scale-95 transition-transform animate-fade-in"
        >
          <span>Start Project</span>
          <span>&rarr;</span>
        </button>
      )}
    </div>
  );
}
