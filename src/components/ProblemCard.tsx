import { motion } from 'motion/react';
import { X, MessageSquare, Copy, BarChart3 } from 'lucide-react';

interface ProblemCardProps {
  title: string;
  icon: React.ReactNode;
  description: string;
  visual: 'chat' | 'users' | 'flatline';
  index: number;
}

export function ProblemCard({ title, icon, description, visual, index }: ProblemCardProps) {
  return (
    <motion.div
      className="group relative p-6 md:p-8 rounded-3xl"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(32px) saturate(110%)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ 
        duration: 0.8, 
        ease: [0.4, 0, 0.2, 1], 
        delay: index * 0.15 
      }}
      whileHover={{
        backgroundColor: 'rgba(37,99,235,0.02)',
        boxShadow: 'inset 0 0 60px rgba(37,99,235,0.1), 0 0 40px rgba(37,99,235,0.1)',
        scale: 1.01,
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }
      }}
    >
      <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-center">
        {/* Left - Content */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              {icon}
              <X 
                size={24} 
                className="absolute -top-1 -right-1 text-[#ef4444]" 
                strokeWidth={3}
              />
            </div>
            <h3 
              className="text-xl md:text-2xl"
              style={{ 
                color: '#ffffff',
                fontFamily: "'Outfit', system-ui, sans-serif",
                fontWeight: 700,
              }}
            >
              {title}
            </h3>
          </div>
          
          <p 
            className="leading-relaxed"
            style={{ 
              color: '#94a3b8',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: '16px',
              lineHeight: '1.6',
            }}
          >
            {description}
          </p>
        </div>

        {/* Right - Visual */}
        <div className="flex justify-center">
          {visual === 'chat' && <ChatVisual />}
          {visual === 'users' && <UsersVisual />}
          {visual === 'flatline' && <FlatlineVisual />}
        </div>
      </div>
    </motion.div>
  );
}

function ChatVisual() {
  return (
    <div className="w-full max-w-sm p-4 rounded-xl bg-black/20 border border-white/5 space-y-3">
      <div className="flex items-start gap-2">
        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
          <MessageSquare size={16} className="text-white/40" />
        </div>
        <div className="flex-1 space-y-2">
          <div className="text-xs text-white/30">What is calculus?</div>
          <div className="text-xs text-white/20 leading-relaxed opacity-50">
            Calculus is a branch of mathematics that studies continuous change...
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-white/20 italic">
        (Generic, boring response)
      </div>
    </div>
  );
}

function UsersVisual() {
  const users = [1, 2, 3];
  
  return (
    <div className="space-y-4">
      {users.map((user) => (
        <div key={user} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563eb]/20 to-[#06b6d4]/20 border border-white/10" />
          <div className="flex-1 space-y-1">
            <div className="h-2 w-32 bg-white/10 rounded" />
            <div className="h-2 w-24 bg-white/10 rounded" />
          </div>
          <Copy size={16} className="text-white/20" />
        </div>
      ))}
      <div className="text-center text-xs text-[#f97316]/60">
        Same content for everyone
      </div>
    </div>
  );
}

function FlatlineVisual() {
  return (
    <div className="w-full max-w-sm p-4 rounded-xl bg-black/20 border border-white/5">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-white/30">Progress</span>
        <BarChart3 size={16} className="text-white/20" />
      </div>
      
      <svg className="w-full h-20" viewBox="0 0 200 40">
        <path
          d="M 0 20 L 200 20"
          stroke="#64748b"
          strokeWidth="2"
          fill="none"
          opacity="0.3"
        />
        <circle cx="100" cy="20" r="4" fill="#64748b" opacity="0.4" />
      </svg>
      
      <div className="text-center text-xs text-white/20 mt-2">
        No meaningful tracking
      </div>
    </div>
  );
}