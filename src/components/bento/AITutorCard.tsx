import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export function AITutorCard() {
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
        boxShadow: 'inset 0 0 60px rgba(139,92,246,0.1), 0 0 40px rgba(139,92,246,0.1)',
      }}
    >
      {/* Title */}
      <h3 className="text-xl text-white mb-4">
        Real-Time AI Tutor
      </h3>

      {/* Badge */}
      <div className="px-3 py-1.5 rounded-full text-xs inline-block mb-4"
        style={{
          background: 'rgba(139,92,246,0.15)',
          border: '1px solid rgba(139,92,246,0.3)',
          color: '#a78bfa',
        }}
      >
        Multi-LLM Powered
      </div>

      {/* Chat interface preview */}
      <div className="space-y-3">
        {/* Message 1 - User */}
        <div className="flex justify-end">
          <div className="px-3 py-2 rounded-lg text-xs max-w-[80%]"
            style={{
              background: 'rgba(37,99,235,0.2)',
              border: '1px solid rgba(37,99,235,0.3)',
            }}
          >
            <div className="text-white/90">Explain integration</div>
          </div>
        </div>

        {/* Message 2 - AI with LaTeX */}
        <div className="flex justify-start">
          <div className="px-3 py-2 rounded-lg text-xs max-w-[90%] space-y-2"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div className="text-white/70 text-[10px] leading-relaxed">
              Integration is the reverse of differentiation:
            </div>
            <div 
              className="text-sm font-mono"
              style={{ color: '#06b6d4' }}
            >
              ∫ f(x)dx = F(x) + C
            </div>
          </div>
        </div>

        {/* Message 3 - Code example */}
        <div className="flex justify-start">
          <div className="px-3 py-2 rounded-lg text-xs max-w-[90%]"
            style={{
              background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <pre className="text-[10px] overflow-x-auto">
              <code>
                <span style={{ color: '#06b6d4' }}>def</span>
                {' '}
                <span style={{ color: '#ffffff' }}>integrate</span>
                <span style={{ color: '#94a3b8' }}>(</span>
                <span style={{ color: '#f97316' }}>f</span>
                <span style={{ color: '#94a3b8' }}>):</span>
                {'\n  '}
                <span style={{ color: '#06b6d4' }}>return</span>
                {' '}
                <span style={{ color: '#ffffff' }}>F + C</span>
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* Feature pills */}
      <div className="absolute bottom-6 left-6 right-6 flex gap-2">
        {[
          { name: 'GPT-4', color: '#2563eb' },
          { name: 'Claude', color: '#8b5cf6' },
          { name: 'Llama', color: '#f97316' },
        ].map((model) => (
          <div
            key={model.name}
            className="px-2 py-1 rounded-full text-[10px] flex-1 text-center"
            style={{
              background: `${model.color}20`,
              border: `1px solid ${model.color}40`,
              color: model.color,
              boxShadow: `0 0 10px ${model.color}20`,
            }}
          >
            {model.name}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
