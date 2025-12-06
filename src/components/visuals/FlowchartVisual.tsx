import { motion } from 'motion/react';
import { Check, Lock } from 'lucide-react';

export function FlowchartVisual() {
  const stages = [
    { name: 'Algebra', status: 'complete', color: '#10b981' },
    { name: 'Trig', status: 'active', color: '#06b6d4' },
    { name: 'Calc I', status: 'locked', color: '#64748b' },
    { name: 'Calc II', status: 'locked', color: '#64748b' },
  ];

  return (
    <div className="space-y-4 py-4">
      <div className="flex items-center justify-between gap-2">
        {stages.map((stage, i) => (
          <div key={i} className="flex items-center gap-2 flex-1">
            {/* Stage box */}
            <motion.div
              className="relative flex-1 p-3 rounded-lg flex flex-col items-center gap-2"
              style={{
                background: 'rgba(255,255,255,0.06)',
                backdropFilter: 'blur(16px)',
                border: `1px solid ${stage.color}40`,
              }}
              animate={
                stage.status === 'active'
                  ? {
                      boxShadow: [
                        `0 0 20px ${stage.color}40`,
                        `0 0 30px ${stage.color}60`,
                        `0 0 20px ${stage.color}40`,
                      ],
                    }
                  : {}
              }
              transition={
                stage.status === 'active'
                  ? {
                      duration: 2,
                      repeat: Infinity,
                    }
                  : {}
              }
            >
              {/* Icon */}
              <div className="flex items-center justify-center">
                {stage.status === 'complete' && (
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ background: stage.color }}
                  >
                    <Check size={14} className="text-white" />
                  </div>
                )}
                {stage.status === 'active' && (
                  <motion.div
                    className="w-6 h-6 rounded-full"
                    style={{ background: stage.color }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                )}
                {stage.status === 'locked' && (
                  <Lock size={16} style={{ color: stage.color }} />
                )}
              </div>

              {/* Name */}
              <span 
                className="text-xs text-center"
                style={{ 
                  color: stage.status === 'locked' ? '#64748b' : '#ffffff',
                  opacity: stage.status === 'locked' ? 0.5 : 1,
                }}
              >
                {stage.name}
              </span>
            </motion.div>

            {/* Arrow connector */}
            {i < stages.length - 1 && (
              <svg width="20" height="20" viewBox="0 0 20 20">
                <path
                  d="M 0 10 L 15 10 M 10 5 L 15 10 L 10 15"
                  stroke={stages[i + 1].status === 'locked' ? '#64748b' : '#06b6d4'}
                  strokeWidth="2"
                  fill="none"
                  opacity={stages[i + 1].status === 'locked' ? 0.3 : 0.6}
                />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 text-xs text-[#94a3b8]">
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#10b981]" />
          <span>Complete</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#06b6d4]" />
          <span>Active</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#64748b]" />
          <span>Locked</span>
        </div>
      </div>
    </div>
  );
}
