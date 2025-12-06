import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { DifferentiationSection } from './components/DifferentiationSection';
import { TimelineSection } from './components/TimelineSection';
import { BentoGrid } from './components/BentoGrid';
import { ComparisonTable } from './components/ComparisonTable';
import { WaitlistSection } from './components/WaitlistSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Particles } from './components/Particles';
import { HorizontalScroll } from './components/HorizontalScroll';
import { ScrollSection } from './components/ScrollSection';
import { useState } from 'react';
import { DynamicBackground } from './components/DynamicBackground';

export default function App() {
  const [activeSection, setActiveSection] = useState(0);
  
  // Section 3 (index 3) is the Timeline - it scrolls vertically
  const verticalScrollSections = [3];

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
    
    <ScrollSection key="bento">
      <BentoGrid />
    </ScrollSection>,
    
    <ScrollSection key="comparison">
      <ComparisonTable />
    </ScrollSection>,
    
    <ScrollSection key="waitlist">
      <WaitlistSection />
    </ScrollSection>,
    
    <ScrollSection key="final-cta">
      <FinalCTA />
      <Footer />
    </ScrollSection>,
  ];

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