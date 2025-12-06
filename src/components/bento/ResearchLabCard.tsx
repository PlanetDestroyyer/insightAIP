import { motion } from 'motion/react';
import { GraduationCap, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export function ResearchLabCard() {
  const [expandedLayer, setExpandedLayer] = useState<number | null>(1);

  const layers = [
    { number: 1, title: 'TRIAGE', color: '#2563eb' },
    { number: 2, title: 'BLUF', color: '#06b6d4' },
    { number: 3, title: 'DEEP DIVE', color: '#f97316' },
    { number: 4, title: 'CRITICAL', color: '#10b981' },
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
      <h3 className="text-xl text-white mb-1">
        Research Lab Mode
      </h3>

      {/* Icon */}
      <div className="mb-4">
        <GraduationCap size={20} className="text-[#f97316]" />
      </div>

      {/* Badge */}
      <div className="px-3 py-1.5 rounded-full text-xs inline-block mb-4"
        style={{
          background: 'rgba(249,115,22,0.15)',
          border: '1px solid rgba(249,115,22,0.3)',
          color: '#fb923c',
        }}
      >
        Academic Research
      </div>

      {/* 4 Layers accordion */}
      <div className="space-y-2">
        {layers.map((layer) => {
          const isExpanded = expandedLayer === layer.number;
          
          return (
            <motion.div
              key={layer.number}
              className="rounded-lg overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: isExpanded ? `1px solid ${layer.color}60` : `1px solid ${layer.color}20`,
              }}
              onClick={() => setExpandedLayer(isExpanded ? null : layer.number)}
              whileHover={{
                borderColor: `${layer.color}40`,
                boxShadow: `0 0 20px ${layer.color}20`,
              }}
              animate={
                isExpanded
                  ? {
                      boxShadow: `0 0 20px ${layer.color}30`,
                    }
                  : {}
              }
            >
              <div className="p-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center text-white text-[10px]"
                    style={{ background: layer.color }}
                  >
                    {layer.number}
                  </div>
                  <span className="text-xs text-white/80">{layer.title}</span>
                </div>
                
                <motion.div
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronRight size={14} className="text-[#94a3b8]" />
                </motion.div>
              </div>

              {isExpanded && (
                <motion.div
                  className="px-2 pb-2 text-[10px] text-[#94a3b8]"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  Analysis layer content
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
