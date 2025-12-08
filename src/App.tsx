import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { DifferentiationSection } from './components/DifferentiationSection';
import { TimelineSection } from './components/TimelineSection';
import { ComparisonTable } from './components/ComparisonTable';
import { WaitlistSection } from './components/WaitlistSection';
import { Footer } from './components/Footer';
import { Particles } from './components/Particles';
import { HorizontalScroll } from './components/HorizontalScroll';
import { ScrollSection } from './components/ScrollSection';
import { useState, useEffect } from 'react';
import { DynamicBackground } from './components/DynamicBackground';
import { LoadingScreen } from './components/LoadingScreen';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  const [showLoading, setShowLoading] = useState(true);

  // Section 3 (index 3) is the Timeline - it scrolls vertically
  const verticalScrollSections = [3];

  useEffect(() => {
    // Show loading screen for a brief moment to demonstrate the effect
    const timer = setTimeout(() => {
      setShowLoading(false);
    }, 2000); // Show loading screen for 2 seconds

    return () => clearTimeout(timer);
  }, []);

  const sections = [
    <ScrollSection key="hero">
      <HeroSection />
    </ScrollSection>,
    
    <ScrollSection key="problem">
      <ProblemSection />
    </ScrollSection>,
    
    <ScrollSection key="differentiation">
      <DifferentiationSection />
    </ScrollSection>,
    
    <ScrollSection key="timeline" fullHeight={false}>
      <TimelineSection />
    </ScrollSection>,
    
    <ScrollSection key="comparison">
      <ComparisonTable />
    </ScrollSection>,
    
    <ScrollSection key="waitlist">
      <WaitlistSection />
      <Footer />
    </ScrollSection>,
  ];

  if (showLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative bg-[#0a0a0f] min-h-screen overflow-hidden">
      {/* Dynamic background glows */}
      <DynamicBackground activeSection={activeSection} />

      {/* Floating particles */}
      <Particles />

      {/* Horizontal scroll navigation */}
      <HorizontalScroll
        verticalScrollSections={verticalScrollSections}
        onSectionChange={setActiveSection}
      >
        {sections}
      </HorizontalScroll>
    </div>
  );
}