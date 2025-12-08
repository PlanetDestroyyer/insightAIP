import { motion } from 'motion/react';

export function Footer() {

  return (
    <footer
      className="relative px-4 sm:px-6 md:px-12 lg:px-20 py-16"
      style={{
        background: '#0a0a0f',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1200px, 100%)' }}>
        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-12 mb-12">
          {/* Column 1 - Logo */}
          <div className="space-y-6">
            {/* Logo */}
            <div className="text-3xl">
              <span
                style={{
                  background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Insight
              </span>
              <span className="text-[#f97316]">AIP</span>
            </div>

            {/* Tagline */}
            <p className="text-sm text-[#64748b]">
              From insights to mastery
            </p>
          </div>


        </div>

        {/* Bottom row */}
        <div
          className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          {/* Copyright */}
          <p className="text-sm text-[#64748b]">
            © 2025 InsightAIP. Built with 🧠 for serious learners.
          </p>
        </div>
      </div>
    </footer>
  );
}