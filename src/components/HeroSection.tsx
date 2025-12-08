import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { saveToStorage, STORAGE_KEYS } from '../utils/formStorage';
import svgPaths from '../imports/svg-zf2kvorkrc';

export function HeroSection() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && !isSubmitting) {
      setIsSubmitting(true);
      
      try {
        // Save to localStorage only - don't submit to Google Sheets yet
        saveToStorage(STORAGE_KEYS.NAME, name.trim());
        saveToStorage(STORAGE_KEYS.EMAIL, email.trim());
        
        console.log('Saved to localStorage:', { email, name });
        setSubmitted(true);
        setTimeout(() => {
          setEmail('');
          setName('');
          setSubmitted(false);
          setIsSubmitting(false);
        }, 3000);
      } catch (error) {
        console.error('Error saving to localStorage:', error);
        setIsSubmitting(false);
      }
    }
  };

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
            {/* Logo with icon */}
            <div 
              className="flex items-center gap-3"
              style={{ fontFamily: "'Outfit', system-ui, sans-serif" }}
            >
              <div className="w-10 h-12 relative flex-shrink-0">
                <svg className="block size-full" fill="none" preserveAspectRatio="xMidYMid meet" viewBox="0 0 225 277">
                  <g>
                    <path d={svgPaths.p29f3ea00} fill="#FDFDFD" />
                    <path d={svgPaths.p208087c0} fill="#FDFDFD" />
                    <path d={svgPaths.p16602d00} fill="#FDFDFD" />
                    <path d={svgPaths.p1dbcba70} fill="#FDFDFD" />
                  </g>
                </svg>
              </div>
              <span className="text-2xl md:text-3xl font-bold text-white">
                InsightAIP
              </span>
            </div>

            {/* Badge */}
            <motion.div
              className="inline-block rounded-full"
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
                  backdropFilter: 'blur(12px)',
                  color: '#2563eb',
                  fontFamily: "'Inter', system-ui, sans-serif",
                  letterSpacing: '0.5px',
                }}
              >
                Built by Students, Powered by AI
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
              Process your PDFs into personalized learning activities and get deep insights about your learning progress with AI-powered analytics while engaging with adaptive exercises.
            </p>
          </motion.div>

          {/* RIGHT SIDE - 40% - Email Form Card */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          >
            {/* Email Form Card */}
            <motion.div
              className="p-8 rounded-3xl relative overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(32px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 0 60px rgba(37,99,235,0.3)',
              }}
              whileHover={{
                boxShadow: '0 0 80px rgba(37,99,235,0.4)',
              }}
            >
              {/* Glow effect */}
              <div 
                className="absolute -top-20 -right-20 w-40 h-40 rounded-full pointer-events-none opacity-50"
                style={{
                  background: 'radial-gradient(circle, rgba(37,99,235,0.6) 0%, transparent 70%)',
                  filter: 'blur(40px)',
                }}
              />
              
              <div className="relative z-10 space-y-6">
                <div>
                  <h3
                    className="text-2xl md:text-3xl mb-2"
                    style={{
                      color: '#ffffff',
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    Get Early Access
                  </h3>
                  <p
                    className="text-sm md:text-base"
                    style={{
                      color: '#94a3b8',
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                  >
                    Be the first to experience AI-powered personalized learning
                  </p>
                </div>

                {submitted ? (
                  <motion.div
                    className="p-6 rounded-2xl space-y-3"
                    style={{
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.3)',
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="text-center">
                      <div 
                        className="text-lg mb-2"
                        style={{
                          color: '#10b981',
                          fontWeight: 600,
                        }}
                      >
                        ✅ Information Saved!
                      </div>
                      <div 
                        className="text-sm"
                        style={{
                          color: '#94a3b8',
                        }}
                      >
                        👉 Scroll right to continue and complete your profile
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block mb-2 text-xs"
                        style={{
                          color: '#94a3b8',
                          fontFamily: "'Inter', system-ui, sans-serif",
                        }}
                      >
                        Name <span style={{ color: '#64748b' }}>(optional)</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          color: '#ffffff',
                          fontFamily: "'Inter', system-ui, sans-serif",
                        }}
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                        required
                        className="w-full px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                        style={{
                          background: 'rgba(255,255,255,0.08)',
                          border: '1px solid rgba(255,255,255,0.12)',
                          color: '#ffffff',
                          fontFamily: "'Inter', system-ui, sans-serif",
                        }}
                      />
                    </div>
                    <motion.button
                      type="submit"
                      className="w-full px-6 py-4 rounded-xl flex items-center justify-center gap-2"
                      style={{
                        background: 'linear-gradient(135deg, #2563eb 0%, #06b6d4 100%)',
                        color: '#ffffff',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontWeight: 600,
                        boxShadow: '0 0 30px rgba(37,99,235,0.5)',
                      }}
                      whileHover={{
                        boxShadow: '0 0 50px rgba(37,99,235,0.7)',
                        y: -2,
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>Join the Waitlist</span>
                      <ArrowRight size={18} />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}