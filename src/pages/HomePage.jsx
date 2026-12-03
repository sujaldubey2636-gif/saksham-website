import React, { useState, useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import OnboardingJourneySection from '../components/OnboardingJourneySection';
import ServicesSection from '../components/ServicesSection';
import BeforeAfterSection from '../components/BeforeAfterSection';
import LiveFeedbackSection from '../components/LiveFeedbackSection';
import ProjectEstimator from '../components/ProjectEstimator';
import TrustMatrixSection from '../components/TrustMatrixSection';
import WhySakhamSection from '../components/WhySakhamSection';
import AboutSection from '../components/AboutSection';
import ProjectsSection from '../components/ProjectsSection';
import OnboardingFaqSection from '../components/OnboardingFaqSection';
import ContactSection from '../components/ContactSection';

export default function HomePage() {
  const [selectedScope, setSelectedScope] = useState('');
  const [preselectedServiceType, setPreselectedServiceType] = useState('');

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

  return (
    <div className="flex flex-col w-full bg-[#121316] text-[#F0F1F3]">
      <HeroSection />
      <OnboardingJourneySection />
      <ServicesSection onSelectService={setPreselectedServiceType} />
      <ProjectsSection />
      <BeforeAfterSection />
      <LiveFeedbackSection />
      <ProjectEstimator
        onSelectScope={setSelectedScope}
        preselectedType={preselectedServiceType}
      />
      <TrustMatrixSection />
      <WhySakhamSection />
      <AboutSection />
      <OnboardingFaqSection />
      <ContactSection selectedScope={selectedScope} />
    </div>
  );
}
