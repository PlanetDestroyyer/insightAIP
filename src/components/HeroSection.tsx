import { motion } from 'motion/react';
import { Sparkles, Play, Flame } from 'lucide-react';
import { FloatingCards } from './FloatingCards';
import { Logo } from './Logo';

export function HeroSection() {
  const avatars = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  ];

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1400px, 100%)' }}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE - 60% */}
          <motion.div
            className="lg:col-span-3 space-y-6 md:space-y-8"
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Logo className="w-12 h-12 md:w-16 md:h-16" fillColor="#2563eb" />
              <div
                className="text-2xl md:text-3xl"
                style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
              >
                <span
                  className="font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Insight
                </span>
                <span className="font-bold text-[#f97316]">AIP</span>
              </div>
            </div>

            {/* Badge */}
            <motion.div
              className="inline-block"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(37,99,235,0.3)',
                  '0 0 30px rgba(37,99,235,0.5)',
                  '0 0 20px rgba(37,99,235,0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div 
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider"
                style={{
                  border: '1px solid rgba(37,99,235,0.3)',
                  background: 'rgba(37,99,235,0.1)',
                  color: '#2563eb',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  letterSpacing: '0.5px',
                }}
              >
                NOT ANOTHER GPT WRAPPER
              </div>
            </motion.div>

            {/* H1 */}
            <h1 
              className="text-5xl md:text-7xl lg:text-8xl xl:text-[96px] leading-[1.1]"
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 800,
                fontFamily: "'Outfit', system-ui, sans-serif",
                letterSpacing: '-0.04em',
              }}
            >
              From Questions to Insights.
              <br />
              From Insights to Mastery.
            </h1>

            {/* Subhead */}
            <p 
              className="text-lg md:text-xl max-w-2xl leading-relaxed"
              style={{ 
                color: '#94a3b8',
                fontFamily: "'Inter', system-ui, sans-serif",
                lineHeight: '1.6',
              }}
            >
              Not another ChatGPT wrapper. InsightAIP uses cognitive science and
              multi-layered AI to understand HOW you think, not just WHAT you ask.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <motion.button
                className="px-8 py-4 rounded-2xl text-white flex items-center gap-2 touch-target"
                style={{
                  background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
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
                aria-label="Join waitlist"
              >
                <span>Join Waitlist</span>
                <Sparkles size={20} />
              </motion.button>

              <motion.button
                className="px-8 py-4 rounded-2xl flex items-center gap-2 touch-target"
                style={{
                  border: '2px solid rgba(37,99,235,0.4)',
                  color: '#06b6d4',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  fontWeight: 600,
                  minHeight: '48px',
                }}
                whileHover={{ 
                  backgroundColor: 'rgba(37,99,235,0.05)',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                aria-label="Watch demo video"
              >
                <span>Watch Demo</span>
                <Play size={20} fill="currentColor" />
              </motion.button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex -space-x-3">
                {avatars.map((avatar, i) => (
                  <motion.div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 overflow-hidden"
                    style={{
                      borderColor: '#2563eb',
                      boxShadow: '0 0 10px rgba(37,99,235,0.5)',
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    <img src={avatar} alt={`Student ${i + 1}`} className="w-full h-full object-cover" />
                  </motion.div>
                ))}
              </div>
              <div 
                className="text-sm flex items-center gap-2"
                style={{ 
                  color: '#64748b',
                  fontFamily: "'Inter', system-ui, sans-serif",
                }}
              >
                <Flame size={16} className="text-[#f97316]" />
                <span>587 students • 12 universities pilot testing</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT SIDE - 40% */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          >
            <FloatingCards />
          </motion.div>
        </div>
      </div>
    </section>
  );
}