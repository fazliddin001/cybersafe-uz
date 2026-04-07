import React from 'react';
import LandingNav from './components/LandingNav';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import ThreatVisualization from './components/ThreatVisualization';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';
import StatsSection from './components/StatsSection';
import BankReadinessSection from './components/BankReadinessSection';
import TrustSection from './components/TrustSection';
import FAQSection from './components/FAQSection';
import FinalCTA from './components/FinalCTA';
import PremiumFooter from './components/PremiumFooter';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNav />
      <HeroSection />
      <ProblemSection />
      <ThreatVisualization />
      <FeaturesSection />
      <HowItWorks />
      <StatsSection />
      <BankReadinessSection />
      <TrustSection />
      <FAQSection />
      <FinalCTA />
      <PremiumFooter />
    </div>
  );
}