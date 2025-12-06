import { motion } from 'motion/react';
import { Brain, GitBranch, MessageSquare } from 'lucide-react';

export function FloatingCards() {
  return (
    <div className="relative h-[600px]">
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Glowing nodes */}
          <circle cx="120" cy="150" r="3" fill="#2563eb" opacity="0.6">
            <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle cx="280" cy="300" r="3" fill="#06b6d4" opacity="0.6">
            <animate attributeName="opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle cx="200" cy="450" r="3" fill="#10b981" opacity="0.6">
            <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      {/* Card 1 - IQ Assessment */}
      <motion.div
        className="absolute top-12 left-0 w-80 p-6 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: 'inset 0 0 60px rgba(37,99,235,0.2), 0 20px 60px rgba(37,99,235,0.3)',
          transform: 'rotate(-5deg)',
        }}
        animate={{
          y: [0, -15, 0],
          rotate: [-5, -3, -5],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <Brain className="text-[#2563eb]" size={24} />
          <span className="text-white">IQ Assessment</span>
        </div>
        <div className="space-y-2">
          <div className="text-sm text-[#94a3b8]">Pattern Recognition</div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#2563eb] to-[#06b6d4]"
                initial={{ width: 0 }}
                animate={{ width: '87%' }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </div>
            <span className="text-white">87%</span>
          </div>
        </div>
      </motion.div>

      {/* Card 2 - Learning Flowchart */}
      <motion.div
        className="absolute top-48 right-0 w-72 p-6 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: 'inset 0 0 60px rgba(6,182,212,0.2), 0 20px 60px rgba(139,92,246,0.3)',
          transform: 'rotate(3deg)',
        }}
        animate={{
          y: [0, 15, 0],
          rotate: [3, 5, 3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <GitBranch className="text-[#06b6d4]" size={24} />
          <span className="text-white">Learning Path</span>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#10b981]" />
            <span className="text-sm text-[#94a3b8]">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#06b6d4] animate-pulse" />
            <span className="text-sm text-white">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <span className="text-sm text-[#64748b]">Locked</span>
          </div>
        </div>
      </motion.div>

      {/* Card 3 - AI Chat with LaTeX */}
      <motion.div
        className="absolute bottom-12 left-8 w-96 p-6 rounded-2xl"
        style={{
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: 'inset 0 0 60px rgba(249,115,22,0.2), 0 20px 60px rgba(249,115,22,0.3)',
          transform: 'rotate(-2deg)',
        }}
        animate={{
          y: [0, -10, 0],
          rotate: [-2, 0, -2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: [0.4, 0, 0.6, 1],
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <MessageSquare className="text-[#f97316]" size={24} />
          <span className="text-white">AI Insight</span>
        </div>
        <div className="space-y-2">
          <p className="text-sm text-[#94a3b8] italic">
            {"Here's the insight you're missing..."}
          </p>
          <div className="text-white text-sm font-mono bg-black/20 p-3 rounded-lg">
            ∫ f(x)dx = F(x) + C
          </div>
        </div>
      </motion.div>

      {/* Bottom-right badge */}
      <motion.div
        className="absolute bottom-0 right-0 px-4 py-2 rounded-full text-xs text-[#94a3b8]"
        style={{
          background: 'rgba(255,255,255,0.04)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Built by educators, powered by AI
      </motion.div>
    </div>
  );
}