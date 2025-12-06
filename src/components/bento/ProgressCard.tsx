import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';

export function ProgressCard() {
  const weeklyGoals = [
    { name: 'Study Time', progress: 87, color: '#10b981' },
    { name: 'Topics Mastered', progress: 92, color: '#06b6d4' },
    { name: 'Practice Sets', progress: 65, color: '#2563eb' },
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
        boxShadow: 'inset 0 0 60px rgba(16,185,129,0.1), 0 0 40px rgba(16,185,129,0.1)',
      }}
    >
      <div className="flex items-start justify-between mb-6">
        {/* Title */}
        <div>
          <h3 className="text-xl text-white mb-1 flex items-center gap-2">
            Progress That Matters
            <TrendingUp size={20} className="text-[#10b981]" />
          </h3>
          <p className="text-xs text-[#64748b]">Not just chat history</p>
        </div>

        {/* Badge */}
        <div className="px-3 py-1.5 rounded-full text-xs"
          style={{
            background: 'rgba(16,185,129,0.15)',
            border: '1px solid rgba(16,185,129,0.3)',
            color: '#34d399',
          }}
        >
          Real Tracking
        </div>
      </div>

      {/* Dashboard content */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 items-center">
        {/* Concept mastery score */}
        <div className="flex flex-col items-center gap-2">
          <div className="relative w-20 h-20">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="6"
              />
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 35}
                initial={{ strokeDashoffset: 2 * Math.PI * 35 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 35 * (1 - 0.87) }}
                transition={{ duration: 1.5, ease: [0, 0, 0.2, 1] }}
                style={{
                  stroke: 'url(#progress-gradient)',
                }}
              />
              <defs>
                <linearGradient id="progress-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-sm text-white">87%</span>
            </div>
          </div>
          <span className="text-xs text-[#94a3b8] text-center">Mastery</span>
        </div>

        {/* Study streak heatmap */}
        <div className="flex flex-col items-center gap-2">
          <div className="grid grid-cols-7 gap-0.5">
            {Array.from({ length: 28 }).map((_, i) => {
              const intensity = Math.random();
              const isRecent = i >= 21;
              return (
                <motion.div
                  key={i}
                  className="w-2 h-2 rounded-sm"
                  style={{
                    background: intensity > 0.3 
                      ? `rgba(16,185,129,${intensity})` 
                      : 'rgba(255,255,255,0.05)',
                    boxShadow: isRecent && intensity > 0.3 ? '0 0 4px rgba(16,185,129,0.5)' : 'none',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.01 }}
                />
              );
            })}
          </div>
          <span className="text-xs text-[#94a3b8] text-center">28-day streak</span>
        </div>

        {/* Weekly goals */}
        <div className="md:col-span-2 space-y-3">
          <span className="text-xs text-[#94a3b8] block mb-2">Weekly Goals</span>
          {weeklyGoals.map((goal, i) => (
            <div key={i} className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-xs text-white/80">{goal.name}</span>
                <span className="text-xs" style={{ color: goal.color }}>{goal.progress}%</span>
              </div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${goal.color}, ${goal.color}dd)`,
                  }}
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 1, delay: i * 0.1, ease: [0, 0, 0.2, 1] }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}