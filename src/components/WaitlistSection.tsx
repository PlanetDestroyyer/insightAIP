import { motion } from 'motion/react';
import { WaitlistForm } from './WaitlistForm';

export function WaitlistSection() {
  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20 overflow-hidden">
      {/* Intense top glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.6) 0%, transparent 70%)',
        }}
      />

      <div className="w-full mx-auto relative z-10" style={{ maxWidth: 'min(700px, 100%)' }}>
        {/* Section header */}
        <motion.div
          className="text-center mb-12 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl md:text-5xl text-white"
            style={{
              textShadow: '0 0 30px rgba(255,255,255,0.3)',
            }}
          >
            Ready to Learn Smarter?
          </h2>
          <p className="text-lg md:text-xl text-[#94a3b8]">
            Join 587 students who are ditching generic AI for personalized learning.
          </p>
        </motion.div>

        {/* Form */}
        <WaitlistForm />
      </div>
    </section>
  );
}