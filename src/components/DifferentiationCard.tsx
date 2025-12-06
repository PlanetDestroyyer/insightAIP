import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';

interface DifferentiationCardProps {
  icon: ReactNode;
  badge: {
    emoji: string;
    text: string;
    color: 'blue' | 'cyan' | 'orange';
  };
  title: string;
  description: string;
  codeSnippet?: string;
  visual?: ReactNode;
  metric: string;
  link: {
    text: string;
    color: string;
  };
  index: number;
}

export function DifferentiationCard({
  icon,
  badge,
  title,
  description,
  codeSnippet,
  visual,
  metric,
  link,
  index,
}: DifferentiationCardProps) {
  const badgeColors = {
    blue: 'rgba(37,99,235,0.15)',
    cyan: 'rgba(6,182,212,0.15)',
    orange: 'rgba(249,115,22,0.15)',
  };

  const badgeBorderColors = {
    blue: '#2563eb',
    cyan: '#06b6d4',
    orange: '#f97316',
  };

  return (
    <motion.div
      className="group p-10 rounded-3xl space-y-6"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(32px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      initial={{ opacity: 0, x: -60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: index * 0.15 }}
      whileHover={{
        boxShadow: 'inset 0 0 60px rgba(37,99,235,0.15), 0 0 40px rgba(37,99,235,0.1)',
        borderColor: 'rgba(37,99,235,0.3)',
      }}
    >
      {/* Icon */}
      <div className="flex justify-center">
        {icon}
      </div>

      {/* Badge */}
      <div className="flex justify-center">
        <div
          className="px-4 py-2 rounded-full text-xs flex items-center gap-2"
          style={{
            background: badgeColors[badge.color],
            border: `1px solid ${badgeBorderColors[badge.color]}30`,
          }}
        >
          <span>{badge.emoji}</span>
          <span style={{ color: badgeBorderColors[badge.color] }}>
            {badge.text}
          </span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-2xl text-white text-center">
        {title}
      </h3>

      {/* Description */}
      <div className="text-[#94a3b8] leading-relaxed whitespace-pre-line">
        {description}
      </div>

      {/* Code snippet or visual */}
      {codeSnippet && (
        <div 
          className="p-5 rounded-xl"
          style={{
            background: 'rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <pre className="text-sm overflow-x-auto">
            <code style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              <span style={{ color: '#06b6d4' }}>if</span>{' '}
              <span style={{ color: '#ffffff' }}>(student.pattern_recognition {'>'} </span>
              <span style={{ color: '#f97316' }}>85</span>
              <span style={{ color: '#ffffff' }}>) {'{'}</span>
              {'\n  '}
              <span style={{ color: '#ffffff' }}>content.visual_aids = </span>
              <span style={{ color: '#10b981' }}>&quot;advanced&quot;</span>
              <span style={{ color: '#ffffff' }}>;</span>
              {'\n  '}
              <span style={{ color: '#ffffff' }}>content.pace = </span>
              <span style={{ color: '#10b981' }}>&quot;accelerated&quot;</span>
              <span style={{ color: '#ffffff' }}>;</span>
              {'\n'}
              <span style={{ color: '#ffffff' }}>{'}'}</span>
            </code>
          </pre>
        </div>
      )}

      {visual && (
        <div>
          {visual}
        </div>
      )}

      {/* Metric */}
      <div 
        className="text-lg text-center py-4"
        style={{
          background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {metric}
      </div>

      {/* Link */}
      <motion.a
        href="#"
        className="flex items-center justify-center gap-2 text-sm group/link"
        style={{ color: link.color }}
        whileHover={{ gap: '12px' }}
      >
        <span>{link.text}</span>
        <ArrowRight size={16} />
      </motion.a>
    </motion.div>
  );
}