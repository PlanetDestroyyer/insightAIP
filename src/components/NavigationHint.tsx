import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';

export function NavigationHint() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show hint after 1.5 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 1500);

    // Hide after 8 seconds total
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 9500);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[60] pointer-events-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="relative px-8 py-6 rounded-2xl"
            style={{
              background: 'rgba(10, 10, 15, 0.95)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(37, 99, 235, 0.3)',
              boxShadow: '0 0 40px rgba(37, 99, 235, 0.2), inset 0 0 30px rgba(37, 99, 235, 0.05)',
            }}
          >
            <motion.div
              className="absolute inset-0 rounded-2xl"
              style={{
                background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(6, 182, 212, 0.1))',
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: [0.4, 0, 0.6, 1],
              }}
            />

            <div className="relative space-y-4">
              <h3
                className="text-center"
                style={{
                  color: '#ffffff',
                  fontFamily: "'Outfit', system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: '24px',
                  marginBottom: '12px',
                }}
              >
                Navigate with Ease
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3 justify-center">
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: 'rgba(37, 99, 235, 0.2)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                    }}
                  >
                    <ArrowUp size={20} style={{ color: '#2563eb' }} />
                  </div>
                  <span
                    style={{
                      color: '#94a3b8',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: '14px',
                    }}
                  >
                    Previous
                  </span>
                </div>

                <div className="flex items-center gap-3 justify-center">
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: 'rgba(37, 99, 235, 0.2)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                    }}
                  >
                    <ArrowDown size={20} style={{ color: '#2563eb' }} />
                  </div>
                  <span
                    style={{
                      color: '#94a3b8',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: '14px',
                    }}
                  >
                    Next
                  </span>
                </div>

                <div className="flex items-center gap-3 justify-center">
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: 'rgba(37, 99, 235, 0.2)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                    }}
                  >
                    <ArrowLeft size={20} style={{ color: '#2563eb' }} />
                  </div>
                  <span
                    style={{
                      color: '#94a3b8',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: '14px',
                    }}
                  >
                    Previous
                  </span>
                </div>

                <div className="flex items-center gap-3 justify-center">
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: 'rgba(37, 99, 235, 0.2)',
                      border: '1px solid rgba(37, 99, 235, 0.3)',
                    }}
                  >
                    <ArrowRight size={20} style={{ color: '#2563eb' }} />
                  </div>
                  <span
                    style={{
                      color: '#94a3b8',
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: '14px',
                    }}
                  >
                    Next
                  </span>
                </div>
              </div>

              <p
                className="text-center pt-2"
                style={{
                  color: '#64748b',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontSize: '12px',
                }}
              >
                Use arrow keys or navigation to move between pages
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}