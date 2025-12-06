import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

export function ComparisonTable() {
  const features = [
    {
      feature: 'Cognitive assessment',
      insightAIP: 'Proprietary IQ test',
      genericAI: 'No assessment',
    },
    {
      feature: 'Structured learning paths',
      insightAIP: 'Visual mindmaps',
      genericAI: 'Just conversations',
    },
    {
      feature: 'Prerequisite mapping',
      insightAIP: 'Intelligent unlock',
      genericAI: 'Linear or random',
    },
    {
      feature: 'Adaptive difficulty',
      insightAIP: 'Real-time adjustment',
      genericAI: 'One-size-fits-all',
    },
    {
      feature: 'Progress tracking',
      insightAIP: 'Mastery scores',
      genericAI: 'Chat history only',
    },
    {
      feature: 'Study insights',
      insightAIP: 'Behavioral analytics',
      genericAI: 'No analytics',
    },
  ];

  return (
    <section className="relative min-h-screen flex items-center px-4 sm:px-6 md:px-12 lg:px-20 py-20">
      <div className="w-full mx-auto" style={{ maxWidth: 'min(1000px, 100%)' }}>
        {/* Section header */}
        <motion.div
          className="text-center mb-12 md:mb-16 space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-4xl md:text-5xl"
            style={{
              background: 'linear-gradient(135deg, #ffffff 0%, #06b6d4 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: "'Outfit', system-ui, sans-serif",
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: '1.15',
            }}
          >
            InsightAIP vs. Generic AI Chatbots
          </h2>
          <p
            className="text-base md:text-lg"
            style={{
              color: '#94a3b8',
              fontFamily: "'Inter', system-ui, sans-serif",
            }}
          >
            {"Here's what you DON'T get with ChatGPT, Claude, or Gemini alone:"}
          </p>
        </motion.div>

        {/* Table container */}
        <motion.div
          className="p-6 md:p-10 rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(32px) saturate(110%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Header */}
              <thead>
                <tr
                  className="border-b border-white/10"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <th
                    className="text-left px-4 md:px-6 py-4"
                    style={{
                      color: '#ffffff',
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontWeight: 600,
                      fontSize: '16px',
                    }}
                  >
                    Feature
                  </th>
                  <th
                    className="text-left px-4 md:px-6 py-4"
                    style={{
                      background: 'rgba(6,182,212,0.03)',
                      color: '#ffffff',
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontWeight: 600,
                      fontSize: '16px',
                    }}
                  >
                    InsightAIP
                  </th>
                  <th
                    className="text-left px-4 md:px-6 py-4"
                    style={{
                      color: '#ffffff',
                      fontFamily: "'Outfit', system-ui, sans-serif",
                      fontWeight: 600,
                      fontSize: '16px',
                    }}
                  >
                    Generic AI
                  </th>
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {features.map((row, index) => (
                  <motion.tr
                    key={index}
                    className="border-b border-white/5 group"
                    style={{
                      background: index % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1], delay: index * 0.05 }}
                    whileHover={{
                      background: 'rgba(6,182,212,0.05)',
                      borderLeft: '2px solid #06b6d4',
                    }}
                  >
                    <td
                      className="px-4 md:px-6 py-4"
                      style={{
                        color: '#94a3b8',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontSize: '14px',
                      }}
                    >
                      {row.feature}
                    </td>
                    <td
                      className="px-4 md:px-6 py-4"
                      style={{
                        background: 'rgba(6,182,212,0.03)',
                        color: '#e2e8f0',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontSize: '14px',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <Check
                          size={20}
                          className="text-[#10b981] flex-shrink-0"
                          style={{
                            filter: 'drop-shadow(0 0 10px rgba(16,185,129,0.5))',
                          }}
                        />
                        <span>{row.insightAIP}</span>
                      </div>
                    </td>
                    <td
                      className="px-4 md:px-6 py-4"
                      style={{
                        color: '#e2e8f0',
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontSize: '14px',
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <X
                          size={20}
                          className="text-[#ef4444] flex-shrink-0"
                          style={{
                            filter: 'drop-shadow(0 0 10px rgba(239,68,68,0.3))',
                          }}
                        />
                        <span>{row.genericAI}</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Bottom callout */}
        <motion.div
          className="text-center mt-10 md:mt-12 text-2xl md:text-3xl px-4"
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Outfit', system-ui, sans-serif",
            fontWeight: 700,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          InsightAIP is a complete learning OS. ChatGPT is a chat interface.
        </motion.div>
      </div>
    </section>
  );
}