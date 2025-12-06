import { motion } from 'motion/react';

export function FinalCTA() {
  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20" style={{ background: '#000000' }}>
      <div className="w-full mx-auto text-center space-y-6" style={{ maxWidth: 'min(800px, 100%)' }}>
        {/* Badge */}
        <motion.div
          className="inline-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="px-5 py-2 rounded-full text-sm uppercase tracking-wider"
            style={{
              color: '#10b981',
              border: '1px solid rgba(16,185,129,0.3)',
              boxShadow: '0 0 20px rgba(16,185,129,0.3)',
              letterSpacing: '2px',
            }}
          >
            NOT JUST ANOTHER GPT WRAPPER
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h2
          className="text-5xl text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Built Different. Learn Different.
        </motion.h2>

        {/* Description */}
        <motion.p
          className="text-lg text-[#94a3b8]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Cognitive science + AI + structured learning = actual mastery
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.button
            className="px-10 py-4 rounded-2xl text-white text-lg"
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
              boxShadow: '0 0 40px rgba(6,182,212,0.4)',
            }}
            whileHover={{
              y: -4,
              boxShadow: '0 0 60px rgba(6,182,212,0.6)',
            }}
            transition={{ duration: 0.2 }}
          >
            Get Early Access
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}