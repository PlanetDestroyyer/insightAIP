import { motion } from 'motion/react';
import { TimelineStep } from './TimelineStep';
import { Brain, Timer, Dna, GitBranch, TrendingUp } from 'lucide-react';

export function TimelineSection() {
  const steps = [
    {
      number: '01',
      icon: <Brain size={48} className="text-[#2563eb]" />,
      title: 'Take Your Cognitive Assessment',
      description: '15 minutes. Pattern recognition, logic, math, spatial, verbal. We build your Learning DNA profile.',
      time: '~15 min',
      timeColor: '#10b981',
      glowColor: '#06b6d4',
      iconAnimation: 'pulse',
    },
    {
      number: '02',
      icon: <Dna size={48} className="text-[#06b6d4]" />,
      title: 'Receive Your Learning DNA',
      description: 'Get detailed insights on your cognitive strengths, learning speed, and optimal content difficulty.',
      time: 'Instant results',
      timeColor: '#06b6d4',
      glowColor: '#2563eb',
      iconAnimation: 'rotate',
    },
    {
      number: '03',
      icon: <GitBranch size={48} className="text-[#f97316]" />,
      title: 'AI Builds Your Custom Learning Path',
      description: 'Based on your DNA, we generate personalized mindmaps, unlock sequences, and adaptive content difficulty.',
      time: '~30 seconds',
      timeColor: '#f97316',
      glowColor: '#f97316',
      iconAnimation: 'generate',
    },
    {
      number: '04',
      icon: <TrendingUp size={48} className="text-[#10b981]" />,
      title: 'Learn, Adapt, Master',
      description: 'As you engage, the system continuously adapts. Struggling? Content simplifies. Breezing through? Difficulty increases.',
      time: 'Ongoing',
      timeColor: '#10b981',
      glowColor: '#10b981',
      iconAnimation: 'trending',
    },
  ];

  return (
    <section className="relative min-h-screen px-4 sm:px-6 md:px-12 lg:px-20 py-24 md:py-32">
      <div className="w-full mx-auto" style={{ maxWidth: 'min(900px, 100%)' }}>
        {/* Section title */}
        <motion.h2
          className="text-4xl md:text-5xl text-center mb-16 md:mb-20"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 700,
            letterSpacing: '-0.01em',
            lineHeight: '1.15',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Your Journey with InsightAIP
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Dotted connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 hidden md:block">
            <svg className="w-full h-full">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="#10b981"
                strokeWidth="3"
                strokeDasharray="8,8"
                opacity="0.3"
              />
            </svg>
          </div>

          {/* Steps */}
          <div className="space-y-24 md:space-y-32">
            {steps.map((step, index) => (
              <TimelineStep
                key={index}
                {...step}
                index={index}
                isEven={index % 2 === 0}
              />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-20 md:mt-24 flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <motion.button
            className="px-10 md:px-12 py-4 md:py-5 rounded-2xl text-white text-lg md:text-xl touch-target"
            style={{
              background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #2563eb 100%)',
              boxShadow: '0 0 40px rgba(6,182,212,0.4)',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 600,
              minHeight: '48px',
            }}
            whileHover={{
              y: -3,
              boxShadow: '0 0 60px rgba(6,182,212,0.6)',
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            aria-label="Start your learning journey"
          >
            Start Your Journey
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}