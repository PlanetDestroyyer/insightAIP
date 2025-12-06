import { useState, useEffect, useRef, ReactNode, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DynamicBackground } from './DynamicBackground';
import { NavigationHint } from './NavigationHint';

interface HorizontalScrollProps {
  children: ReactNode[];
  verticalScrollSections?: number[]; // Indices of sections that scroll vertically
  onSectionChange?: (index: number) => void;
}

export function HorizontalScroll({ children, verticalScrollSections = [], onSectionChange }: HorizontalScrollProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef(0);
  const lastScrollTime = useRef(0);
  const isTouchNavigating = useRef(false);

  // Check if mobile/tablet
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const navigateToSection = useCallback((index: number) => {
    if (isTransitioning) return;
    if (index < 0 || index >= children.length) return;
    
    setIsTransitioning(true);
    setActiveSection(index);
    
    // Reset scroll position when changing sections
    setTimeout(() => {
      const section = containerRef.current?.querySelector(`[data-section="${index}"]`) as HTMLElement;
      if (section) {
        section.scrollTop = 0;
      }
    }, 100);
    
    setTimeout(() => {
      setIsTransitioning(false);
      isTouchNavigating.current = false; // Reset touch navigation flag
    }, 1000); // Increased timeout to prevent rapid transitions

    if (onSectionChange) {
      onSectionChange(index);
    }
  }, [isTransitioning, children.length, onSectionChange]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isMobile) return;
      
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        navigateToSection(activeSection + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        navigateToSection(activeSection - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateToSection(children.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isMobile, children.length, navigateToSection]);

  // Wheel event for desktop horizontal navigation
  useEffect(() => {
    if (isMobile) return;

    const handleWheel = (e: WheelEvent) => {
      const section = containerRef.current?.querySelector(`[data-section="${activeSection}"]`) as HTMLElement;
      if (!section) return;

      const { scrollTop, scrollHeight, clientHeight } = section;
      const isAtTop = scrollTop === 0;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 5;
      const hasScroll = scrollHeight > clientHeight;

      // If section has scrollable content and we're not at boundaries, allow normal scroll
      if (hasScroll && !isAtTop && !isAtBottom) {
        return; // Allow natural scroll
      }

      // At boundaries or no scroll needed - enable section navigation
      const now = Date.now();
      if (now - lastScrollTime.current < 1000) {
        e.preventDefault();
        return; // Increased throttle time
      }
      
      if (Math.abs(e.deltaY) > 10) {
        // Scrolling down at bottom or no scroll -> next section
        if (e.deltaY > 0 && (isAtBottom || !hasScroll)) {
          e.preventDefault();
          navigateToSection(activeSection + 1);
          lastScrollTime.current = now;
        } 
        // Scrolling up at top or no scroll -> previous section
        else if (e.deltaY < 0 && (isAtTop || !hasScroll)) {
          e.preventDefault();
          navigateToSection(activeSection - 1);
          lastScrollTime.current = now;
        }
      }
    };

    const container = containerRef.current;
    container?.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      container?.removeEventListener('wheel', handleWheel);
    };
  }, [activeSection, isMobile, navigateToSection]);

  // Touch navigation for mobile - FIXED VERSION
  useEffect(() => {
    if (!isMobile) return;

    const handleTouchStart = (e: TouchEvent) => {
      if (isTransitioning || isTouchNavigating.current) return;
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning || isTouchNavigating.current) return;
      
      const touchEndY = e.changedTouches[0].clientY;
      const diff = touchStartY.current - touchEndY;
      
      // Require a larger swipe distance to prevent accidental navigation
      if (Math.abs(diff) > 80) {
        isTouchNavigating.current = true;
        
        if (diff > 0) {
          // Swiped up - go to next section
          navigateToSection(activeSection + 1);
        } else {
          // Swiped down - go to previous section
          navigateToSection(activeSection - 1);
        }
      }
    };

    const container = containerRef.current;
    container?.addEventListener('touchstart', handleTouchStart, { passive: true });
    container?.addEventListener('touchend', handleTouchEnd, { passive: true });
    
    return () => {
      container?.removeEventListener('touchstart', handleTouchStart);
      container?.removeEventListener('touchend', handleTouchEnd);
    };
  }, [activeSection, isMobile, isTransitioning, navigateToSection]);

  // Mobile: render as normal vertical scroll
  if (isMobile) {
    return (
      <div className="w-full" ref={containerRef}>
        {children}
      </div>
    );
  }

  // Desktop: horizontal slide navigation
  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 overflow-hidden"
      style={{ perspective: '1000px' }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSection}
          initial={{ x: '100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '-50%', opacity: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="absolute inset-0 overflow-y-auto overflow-x-hidden"
          data-section={activeSection}
          style={{
            scrollBehavior: 'smooth',
          }}
        >
          {children[activeSection]}
        </motion.div>
      </AnimatePresence>

      {/* Navigation hint (shows once on page load) */}
      {activeSection === 0 && <NavigationHint />}

      {/* Navigation dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {children.map((_, index) => (
          <button
            key={index}
            onClick={() => navigateToSection(index)}
            className="group relative"
            aria-label={`Go to section ${index + 1}`}
            disabled={isTransitioning}
          >
            <motion.div
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: index === activeSection 
                  ? '#2563eb' 
                  : 'rgba(255,255,255,0.2)',
                boxShadow: index === activeSection 
                  ? '0 0 12px rgba(37,99,235,0.6)' 
                  : 'none',
              }}
              whileHover={{ scale: 1.5 }}
            />
            {index === activeSection && (
              <motion.div
                className="absolute -inset-2 rounded-full border-2 border-[#2563eb]/30"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/5 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-[#2563eb] via-[#06b6d4] to-[#10b981]"
          initial={{ width: '0%' }}
          animate={{ 
            width: `${((activeSection + 1) / children.length) * 100}%` 
          }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      {/* Scroll indicator (show on first section) */}
      {activeSection === 0 && (
        <motion.div
          className="fixed bottom-12 right-8 z-50 flex items-center gap-3"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <span 
            className="text-sm"
            style={{
              color: '#94a3b8',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            Scroll to explore
          </span>
          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1] 
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path 
                d="M5 12h14m0 0l-7-7m7 7l-7 7" 
                stroke="#2563eb" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}

      {/* Section counter */}
      <motion.div
        className="fixed bottom-8 left-8 z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <div 
          className="text-sm tabular-nums"
          style={{
            color: '#64748b',
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: 500,
          }}
        >
          <span style={{ color: '#2563eb' }}>{String(activeSection + 1).padStart(2, '0')}</span>
          {' / '}
          <span>{String(children.length).padStart(2, '0')}</span>
        </div>
      </motion.div>
    </div>
  );
}