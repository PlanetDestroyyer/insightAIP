import { motion } from 'motion/react';
import { Brain } from 'lucide-react';

export function CognitiveIcon() {
  return (
    <div className="relative w-32 h-32">
      {/* Pulsing gradient brain */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.8, 1, 0.8],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <div
          className="w-full h-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
            WebkitMaskImage: 'radial-gradient(circle, black 50%, transparent 70%)',
            maskImage: 'radial-gradient(circle, black 50%, transparent 70%)',
          }}
        >
          <Brain size={80} className="text-white" />
        </div>
      </motion.div>

      {/* Scan lines */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 128">
        <defs>
          <linearGradient id="scan-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        <motion.rect
          x="0"
          width="128"
          height="4"
          fill="url(#scan-gradient)"
          animate={{
            y: [0, 124, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </svg>

      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-50"
        style={{
          background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
        }}
      />
    </div>
  );
}