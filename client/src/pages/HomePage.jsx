import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import WhySection from '../components/home/WhySection';
import ChallengeSection from '../components/home/ChallengeSection';
import DomainsSection from '../components/home/DomainsSection';
import StructureAndEvalSection from '../components/home/StructureAndEvalSection';
import TimelineAndSubmissionSection from '../components/home/TimelineAndSubmissionSection';
import PrizesAndEligibilitySection from '../components/home/PrizesAndEligibilitySection';
import CtaAndFaqSection from '../components/home/CtaAndFaqSection';
import TeamAndContactSection from '../components/home/TeamAndContactSection';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const targetHash = location.state?.scrollTo || location.hash;
    if (targetHash && targetHash.startsWith('#')) {
      const el = document.querySelector(targetHash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 60);
      }
    }
  }, [location.hash, location.state]);

  return (
    <main>
      <HeroSection />
      <AboutSection />
      <WhySection />
      <ChallengeSection />
      <DomainsSection />
      <StructureAndEvalSection />
      <TimelineAndSubmissionSection />
      <PrizesAndEligibilitySection />
      <CtaAndFaqSection />
      <TeamAndContactSection />
    </main>
  );
}
