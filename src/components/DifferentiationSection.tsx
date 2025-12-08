import { motion } from 'motion/react';
import { DifferentiationCard } from './DifferentiationCard';
import { CognitiveIcon } from './icons/CognitiveIcon';
import { NetworkIcon } from './icons/NetworkIcon';
import { AdaptiveIcon } from './icons/AdaptiveIcon';

export function DifferentiationSection() {
  const cards = [
    {
      icon: <CognitiveIcon />,
      badge: { emoji: '🎯', text: 'Cognitive Profiling', color: 'blue' },
      title: 'Cognitive Assessment Engine',
      description: `15-minute multi-domain assessment analyzes:
• Pattern recognition speed
• Logical reasoning depth
• Mathematical fluency
• Spatial intelligence
• Verbal processing

Your cognitive profile becomes your 'Learning DNA' that adapts every piece of content you see.`,
      metric: '87% more engagement than non-personalized content',
    },
    {
      icon: <NetworkIcon />,
      badge: { emoji: '🗺️', text: 'Smart Prerequisites', color: 'cyan' },
      title: 'Adaptive Curriculum Mapping',
      description: `Not a flat list of topics. InsightAIP builds:
• Visual mindmaps with prerequisite chains
• Learning journey flowcharts
• Intelligent unlock systems
• Real-time difficulty adjustment
• Cross-topic connection mapping

The system knows what you need to learn BEFORE tackling advanced concepts.`,
      metric: '3.2x faster concept mastery vs. linear learning',
    },
    {
      icon: <AdaptiveIcon />,
      badge: { emoji: '📄', text: 'Context-Aware Processing', color: 'orange' },
      title: 'Adaptive Content Intelligence',
      description: `Our AI adapts to different content types:

📚 Textbooks → Structured lessons & practice
📝 Research Papers → 4-layer analysis framework
✍️ Handwritten Notes → Enhanced comprehension
📊 Slides & Diagrams → Visual learning paths

Each PDF type gets specialized treatment. For academic papers, we apply our proprietary 4-layer framework (Triage, BLUF, Deep Dive, Critical Analysis) to maximize understanding.`,
      metric: 'Students process 5x more content with full comprehension',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      {/* Subtle grid background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full">
          <defs>
            <pattern id="diff-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#diff-grid)" />
        </svg>
      </div>

      {/* Center glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="w-full mx-auto relative z-10" style={{ maxWidth: 'min(1400px, 100%)' }}>
        {/* Section header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2 
            className="text-5xl lg:text-6xl leading-tight"
            style={{
              background: 'linear-gradient(180deg, #ffffff 0%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Why InsightAIP Isn&apos;t Just Another GPT Wrapper
          </h2>
          <p className="text-lg text-[#94a3b8] max-w-3xl mx-auto">
            We built proprietary systems on top of AI. Here&apos;s what makes us different:
          </p>
        </motion.div>

        {/* Three column grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          {cards.map((card, index) => (
            <DifferentiationCard
              key={index}
              {...card}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}