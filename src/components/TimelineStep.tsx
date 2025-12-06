import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { Clock } from 'lucide-react';

interface TimelineStepProps {
  number: string;
  icon: ReactNode;
  title: string;
  description: string;
  time: string;
  timeColor: string;
  glowColor: string;
  iconAnimation: 'pulse' | 'rotate' | 'generate' | 'trending';
  index: number;
  isEven: boolean;
}

export function TimelineStep({
  number,
  icon,
  title,
  description,
  time,
  timeColor,
  glowColor,
  iconAnimation,
  index,
  isEven,
}: TimelineStepProps) {
  const getIconAnimation = () => {
    switch (iconAnimation) {
      case 'pulse':
        return {
          scale: [1, 1.1, 1],
          opacity: [0.7, 1, 0.7],
        };
      case 'rotate':
        return {
          rotate: [0, 360],
        };
      case 'generate':
        return {
          scale: [1, 1.05, 1],
          rotate: [0, 5, -5, 0],
        };
      case 'trending':
        return {
          y: [0, -5, 0],
          scale: [1, 1.05, 1],
        };
    }
  };

  const transitionConfig = iconAnimation === 'rotate' 
    ? { duration: 6, repeat: Infinity, ease: 'linear' as const }
    : { duration: 2, repeat: Infinity, ease: [0.4, 0, 0.6, 1] };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, x: isEven ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: index * 0.1 }}
    >
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Content - Left side on even, Right side on odd */}
        <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left md:order-2'}`}>
          {/* Number badge */}
          <div className={`inline-block mb-4 ${isEven ? 'md:ml-auto' : ''}`}>
            <div
              className="text-3xl px-4 py-2 rounded-lg"
              style={{
                background: `linear-gradient(135deg, #10b981 0%, #06b6d4 100%)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {number}
            </div>
          </div>

          {/* Title */}
          <h3 className="text-2xl text-white mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="text-[#94a3b8] leading-relaxed mb-4 max-w-md">
            {description}
          </p>

          {/* Time badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${timeColor}30`,
            }}
          >
            <Clock size={14} style={{ color: timeColor }} />
            <span className="text-sm" style={{ color: timeColor }}>
              {time}
            </span>
          </div>
        </div>

        {/* Central node */}
        <div className="relative flex-shrink-0">
          <motion.div
            className="relative w-48 h-48 rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.05)',
              backdropFilter: 'blur(24px)',
              border: '2px solid rgba(255,255,255,0.1)',
            }}
            whileHover={{
              scale: 1.05,
            }}
          >
            {/* Rotating border gradient */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(from 0deg, ${glowColor}, transparent, ${glowColor})`,
                opacity: 0.3,
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Inner glow */}
            <div
              className="absolute inset-4 rounded-full blur-xl opacity-40"
              style={{
                background: glowColor,
              }}
            />

            {/* Icon */}
            <motion.div
              className="relative z-10"
              animate={getIconAnimation()}
              transition={transitionConfig}
            >
              {icon}
            </motion.div>
          </motion.div>

          {/* Stopwatch icon for step 1 */}
          {index === 0 && (
            <motion.div
              className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-[#2563eb] flex items-center justify-center"
              style={{
                boxShadow: '0 0 20px rgba(37,99,235,0.6)',
              }}
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
              }}
            >
              <Clock size={20} className="text-white" />
            </motion.div>
          )}
        </div>

        {/* Placeholder for alignment */}
        <div className={`flex-1 hidden md:block ${!isEven ? 'order-1' : ''}`} />
      </div>
    </motion.div>
  );
}