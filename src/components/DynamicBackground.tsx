import { motion } from 'motion/react';

interface DynamicBackgroundProps {
  activeSection: number;
}

export function DynamicBackground({ activeSection }: DynamicBackgroundProps) {
  // Define background states for each section
  const backgroundConfigs = [
    { // Hero
      glow: { x: '50%', y: '20%', color: 'rgba(30,60,114,0.5)', size: 800 },
    },
    { // Problem
      glow: { x: '30%', y: '40%', color: 'rgba(239,68,68,0.3)', size: 600 },
    },
    { // Differentiation
      glow: { x: '70%', y: '50%', color: 'rgba(37,99,235,0.4)', size: 700 },
    },
    { // Timeline
      glow: { x: '50%', y: '30%', color: 'rgba(6,182,212,0.35)', size: 650 },
    },
    { // Bento
      glow: { x: '60%', y: '60%', color: 'rgba(16,185,129,0.3)', size: 750 },
    },
    { // Comparison
      glow: { x: '40%', y: '45%', color: 'rgba(249,115,22,0.35)', size: 700 },
    },
    { // Waitlist
      glow: { x: '50%', y: '50%', color: 'rgba(37,99,235,0.5)', size: 900 },
    },
    { // Final CTA
      glow: { x: '50%', y: '40%', color: 'rgba(139,92,246,0.4)', size: 800 },
    },
  ];

  const config = backgroundConfigs[activeSection] || backgroundConfigs[0];

  return (
    <>
      {/* Main animated glow */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{
          left: config.glow.x,
          top: config.glow.y,
          width: config.glow.size,
          height: config.glow.size,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          left: config.glow.x,
          top: config.glow.y,
          width: config.glow.size,
          height: config.glow.size,
        }}
        transition={{
          duration: 1.2,
          ease: [0.4, 0, 0.2, 1],
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, ${config.glow.color} 0%, transparent 60%)`,
          }}
          animate={{
            opacity: [0.4, 0.6, 0.4],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
          }}
        />
      </motion.div>

      {/* Secondary ambient glow */}
      <motion.div
        className="fixed pointer-events-none z-0"
        style={{
          left: '50%',
          top: '50%',
          width: 1200,
          height: 1200,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at center, rgba(37,99,235,0.08) 0%, transparent 70%)',
          }}
          animate={{
            opacity: [0.2, 0.3, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
          }}
        />
      </motion.div>
    </>
  );
}