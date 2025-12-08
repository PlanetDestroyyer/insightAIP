import { motion } from 'motion/react';
import svgPaths from '../imports/svg-zf2kvorkrc';

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-[#0a0a0f] flex items-center justify-center z-50">
      {/* Glowing logo container */}
      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Main logo */}
        <motion.div
          className="w-20 h-24 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.8,
            ease: "easeOut"
          }}
        >
          <svg 
            className="block size-full" 
            fill="none" 
            preserveAspectRatio="xMidYMid meet" 
            viewBox="0 0 225 277"
          >
            <g>
              <path d={svgPaths.p29f3ea00} fill="#FDFDFD" />
              <path d={svgPaths.p208087c0} fill="#FDFDFD" />
              <path d={svgPaths.p16602d00} fill="#FDFDFD" />
              <path d={svgPaths.p1dbcba70} fill="#FDFDFD" />
            </g>
          </svg>
        </motion.div>

        {/* Bottom-to-top glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(37,99,235,0.8) 0%, transparent 70%)',
          }}
          initial={{ 
            opacity: 0,
            scale: 0.5,
          }}
          animate={{ 
            opacity: [0, 0.6, 0],
            scale: [0.5, 2, 2.5],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
        
        {/* Additional glow effect from bottom */}
        <motion.div
          className="absolute -inset-4"
          style={{
            background: 'radial-gradient(circle at center, rgba(6,182,212,0.4) 0%, transparent 70%)',
          }}
          initial={{ 
            opacity: 0,
          }}
          animate={{ 
            opacity: [0, 0.5, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            delay: 0.5
          }}
        />
      </motion.div>
    </div>
  );
}