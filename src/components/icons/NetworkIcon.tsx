import { motion } from 'motion/react';

export function NetworkIcon() {
  const nodes = [
    { id: 1, x: 64, y: 20, delay: 0 },
    { id: 2, x: 30, y: 64, delay: 0.3 },
    { id: 3, x: 98, y: 64, delay: 0.3 },
    { id: 4, x: 64, y: 108, delay: 0.6 },
  ];

  const connections = [
    { from: { x: 64, y: 20 }, to: { x: 30, y: 64 }, delay: 0 },
    { from: { x: 64, y: 20 }, to: { x: 98, y: 64 }, delay: 0.15 },
    { from: { x: 30, y: 64 }, to: { x: 64, y: 108 }, delay: 0.3 },
    { from: { x: 98, y: 64 }, to: { x: 64, y: 108 }, delay: 0.45 },
  ];

  return (
    <div className="relative w-32 h-32">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 128 128">
        <defs>
          <linearGradient id="network-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Animated connections */}
        {connections.map((conn, i) => (
          <motion.line
            key={i}
            x1={conn.from.x}
            y1={conn.from.y}
            x2={conn.from.x}
            y2={conn.from.y}
            stroke="url(#network-gradient)"
            strokeWidth="2"
            filter="url(#glow)"
            animate={{
              x2: conn.to.x,
              y2: conn.to.y,
            }}
            transition={{
              duration: 0.6,
              delay: conn.delay,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        ))}

        {/* Animated nodes */}
        {nodes.map((node) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r="0"
            fill="#06b6d4"
            filter="url(#glow)"
            animate={{
              r: [0, 8],
              opacity: [0, 1],
            }}
            transition={{
              duration: 0.4,
              delay: node.delay,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />
        ))}
      </svg>

      {/* Outer glow */}
      <div
        className="absolute inset-0 rounded-full blur-xl opacity-40"
        style={{
          background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
