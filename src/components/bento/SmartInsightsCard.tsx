import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function SmartInsightsCard() {
  const [counts, setCounts] = useState({ faster: 0, boost: 0, sessions: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts(prev => ({
        faster: Math.min(prev.faster + 1, 32),
        boost: Math.min(prev.boost + 0.1, 2.1),
        sessions: Math.min(prev.sessions + 1, 20),
      }));
    }, 30);

    return () => clearInterval(interval);
  }, []);

  const insights = [
    { 
      text: `You learn ${counts.faster}% faster on Tuesdays`,
      color: '#f97316',
      icon: '📊',
    },
    { 
      text: `Visual aids boost retention by ${counts.boost.toFixed(1)}x`,
      color: '#06b6d4',
      icon: '🎯',
    },
    { 
      text: `You prefer ${counts.sessions}-min study sessions`,
      color: '#2563eb',
      icon: '⏱️',
    },
  ];

  return (
    <motion.div
      className="h-full p-6 rounded-2xl relative overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(32px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      whileHover={{
        scale: 1.01,
        boxShadow: 'inset 0 0 60px rgba(249,115,22,0.1), 0 0 40px rgba(249,115,22,0.1)',
      }}
    >
      {/* Title */}
      <h3 className="text-xl text-white mb-4 flex items-center gap-2">
        Smart Insights
        <Sparkles size={16} className="text-[#f97316]" />
      </h3>

      {/* Badge */}
      <div className="px-3 py-1.5 rounded-full text-xs inline-block mb-6"
        style={{
          background: 'rgba(249,115,22,0.15)',
          border: '1px solid rgba(249,115,22,0.3)',
          color: '#fb923c',
        }}
      >
        Behavioral Analytics
      </div>

      {/* Insights */}
      <div className="space-y-4">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            className="p-3 rounded-lg"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: `1px solid ${insight.color}20`,
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{
              borderColor: `${insight.color}40`,
              boxShadow: `0 0 15px ${insight.color}20`,
            }}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">{insight.icon}</span>
              <span 
                className="text-sm"
                style={{ color: insight.color }}
              >
                {insight.text}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
