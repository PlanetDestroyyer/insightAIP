import { motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export function LayersVisual() {
  const [expandedLayer, setExpandedLayer] = useState<number | null>(null);

  const layers = [
    {
      number: 1,
      title: 'TRIAGE',
      color: '#2563eb',
      content: 'Category • Skip/Skim/Deep • Time estimate',
    },
    {
      number: 2,
      title: 'BLUF',
      color: '#06b6d4',
      content: 'One-sentence contribution • Significance',
    },
    {
      number: 3,
      title: 'DEEP DIVE',
      color: '#10b981',
      content: 'Methodology • Key findings',
    },
    {
      number: 4,
      title: 'CRITICAL',
      color: '#f97316',
      content: 'Limitations • Replicability',
    },
  ];

  return (
    <div className="space-y-2">
      {layers.map((layer) => {
        const isExpanded = expandedLayer === layer.number;
        
        return (
          <motion.div
            key={layer.number}
            className="rounded-lg overflow-hidden cursor-pointer"
            style={{
              background: 'rgba(255,255,255,0.04)',
              backdropFilter: 'blur(16px)',
              border: `1px solid ${layer.color}30`,
            }}
            onClick={() => setExpandedLayer(isExpanded ? null : layer.number)}
            whileHover={{
              boxShadow: `0 0 20px ${layer.color}40`,
              borderColor: `${layer.color}60`,
            }}
            animate={
              isExpanded
                ? {
                    boxShadow: `0 0 30px ${layer.color}50`,
                  }
                : {}
            }
          >
            {/* Header */}
            <div className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-6 h-6 rounded flex items-center justify-center text-white text-xs"
                  style={{ background: layer.color }}
                >
                  {layer.number}
                </div>
                <span className="text-sm text-white">{layer.title}</span>
              </div>
              
              {isExpanded ? (
                <ChevronUp size={16} className="text-[#94a3b8]" />
              ) : (
                <ChevronDown size={16} className="text-[#94a3b8]" />
              )}
            </div>

            {/* Expanded content */}
            <motion.div
              initial={false}
              animate={{
                height: isExpanded ? 'auto' : 0,
                opacity: isExpanded ? 1 : 0,
              }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-3 pb-3 text-xs text-[#94a3b8] border-t border-white/5 pt-2">
                {layer.content}
              </div>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
