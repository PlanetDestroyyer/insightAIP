import { motion } from 'motion/react';
import { LearningJourneyCard } from './bento/LearningJourneyCard';
import { AITutorCard } from './bento/AITutorCard';
import { ResearchLabCard } from './bento/ResearchLabCard';
import { SmartInsightsCard } from './bento/SmartInsightsCard';
import { ProgressCard } from './bento/ProgressCard';

export function BentoGrid() {
  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1400px, 100%)' }}>
        {/* Section title */}
        <motion.h2
          className="text-4xl text-center mb-12"
          style={{
            background: 'linear-gradient(180deg, #ffffff 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Built for Serious Learners
        </motion.h2>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {/* LARGE - Learning Journey (2x2) */}
          <motion.div
            className="md:col-span-2 md:row-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
          >
            <LearningJourneyCard />
          </motion.div>

          {/* MEDIUM 1 - AI Tutor (1x1) */}
          <motion.div
            className="md:col-span-1 md:row-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <AITutorCard />
          </motion.div>

          {/* MEDIUM 2 - Research Lab (1x1) */}
          <motion.div
            className="md:col-span-1 md:row-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <ResearchLabCard />
          </motion.div>

          {/* SMALL - Smart Insights (1x1) */}
          <motion.div
            className="md:col-span-1 md:row-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <SmartInsightsCard />
          </motion.div>

          {/* TALL - Progress (1x2) */}
          <motion.div
            className="md:col-span-2 md:row-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ProgressCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}