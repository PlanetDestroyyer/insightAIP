import { motion } from 'motion/react';
import { MessageCircle, Users, Minus, X } from 'lucide-react';
import { ProblemCard } from './ProblemCard';

export function ProblemSection() {
  const problems = [
    {
      title: 'Just a Chat Interface',
      icon: <MessageCircle size={40} className="text-[#ef4444]" />,
      description: "Generic AI chatbots give you answers, not a learning system. There's no assessment, no structure, no progression.",
      visual: 'chat',
    },
    {
      title: 'One-Size-Fits-All Content',
      icon: <Users size={40} className="text-[#f97316]" />,
      description: "Everyone gets the same explanation regardless of their cognitive strengths, learning speed, or knowledge gaps.",
      visual: 'users',
    },
    {
      title: 'No Real Progress Tracking',
      icon: <Minus size={40} className="text-[#64748b]" />,
      description: "Chat history isn't learning progress. You have no idea what you've mastered vs. what you're still struggling with.",
      visual: 'flatline',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      {/* Left glow shift */}
      <div 
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(37,99,235,0.4) 0%, transparent 70%)',
        }}
      />

      <div className="w-full mx-auto relative z-10" style={{ maxWidth: 'min(1200px, 100%)' }}>
        {/* Section title */}
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl mb-12 md:mb-14 text-center max-w-4xl mx-auto leading-tight"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: '1.1',
          }}
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {"Here's The Problem With 'AI Learning Tools' Today"}
        </motion.h2>

        {/* Problem cards */}
        <div className="space-y-4 md:space-y-5 mb-10 md:mb-12">
          {problems.map((problem, index) => (
            <ProblemCard
              key={index}
              {...problem}
              index={index}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center text-lg md:text-xl"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 600,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          InsightAIP solves all three. {"Here's how ↓"}
        </motion.div>
      </div>
    </section>
  );
}