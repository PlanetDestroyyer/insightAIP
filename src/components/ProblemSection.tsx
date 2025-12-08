import { motion } from 'motion/react';
import { MessageCircle, Users, Minus } from 'lucide-react';
import { ProblemCard } from './ProblemCard';
import { useState } from 'react';
import { saveToStorage, STORAGE_KEYS } from '../utils/formStorage';

export function ProblemSection() {
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (feedback.trim() && !isSubmitting) {
      setIsSubmitting(true);
      
      try {
        // Save to localStorage only - don't submit to Google Sheets yet
        saveToStorage(STORAGE_KEYS.ISSUE, feedback.trim());
        
        console.log('Saved issue to localStorage:', feedback);
        setSubmitted(true);
        setTimeout(() => {
          setFeedback('');
          setSubmitted(false);
          setIsSubmitting(false);
        }, 3000);
      } catch (error) {
        console.error('Error saving to localStorage:', error);
        setIsSubmitting(false);
      }
    }
  };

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

        {/* Problem cards in grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 md:mb-12">
          {problems.map((problem, index) => (
            <ProblemCard
              key={index}
              {...problem}
              index={index}
            />
          ))}

          {/* Feedback Form Card */}
          <motion.div
            className="p-6 md:p-8 rounded-2xl space-y-4"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(32px)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: 0.45 }}
          >
            <div className="flex items-start gap-4">
              <div
                className="p-3 rounded-xl flex-shrink-0"
                style={{
                  background: 'rgba(16,185,129,0.1)',
                  border: '1px solid rgba(16,185,129,0.2)',
                }}
              >
                <MessageCircle size={32} className="text-[#10b981]" />
              </div>
              <div className="flex-1">
                <h3
                  className="text-xl md:text-2xl mb-2"
                  style={{
                    color: '#ffffff',
                    fontFamily: "'Outfit', system-ui, sans-serif",
                    fontWeight: 600,
                  }}
                >
                  What's Your Issue?
                </h3>
                <p
                  className="text-sm mb-4"
                  style={{
                    color: '#94a3b8',
                    fontFamily: "'Inter', system-ui, sans-serif",
                  }}
                >
                  Tell us what problems you face when using AI for learning
                </p>
                
                {submitted ? (
                  <motion.div
                    className="p-4 rounded-xl space-y-2"
                    style={{
                      background: 'rgba(16,185,129,0.1)',
                      border: '1px solid rgba(16,185,129,0.3)',
                      fontFamily: "'Inter', system-ui, sans-serif",
                    }}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <div className="text-center">
                      <div style={{ color: '#10b981', fontWeight: 600 }}>
                        ✅ Feedback Saved!
                      </div>
                      <div style={{ color: '#94a3b8', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                        👉 Continue scrolling to explore more
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Share your experience..."
                      className="w-full px-4 py-3 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#10b981]"
                      style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#ffffff',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        minHeight: '100px',
                      }}
                      rows={3}
                    />
                    <button
                      type="submit"
                      className="w-full px-6 py-3 rounded-xl transition-all"
                      style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                        color: '#ffffff',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontWeight: 600,
                      }}
                      disabled={!feedback.trim() || isSubmitting}
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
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