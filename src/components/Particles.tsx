import { Brain } from 'lucide-react';
import { motion } from 'motion/react';

export function Particles() {
  const particles = [
    { id: 1, type: 'brain', x: '10%', y: '20%', delay: 0, duration: 8 },
    { id: 2, type: 'sigma', x: '80%', y: '30%', delay: 1, duration: 10 },
    { id: 3, type: 'integral', x: '15%', y: '70%', delay: 2, duration: 9 },
    { id: 4, type: 'brain', x: '90%', y: '60%', delay: 1.5, duration: 11 },
    { id: 5, type: 'sigma', x: '50%', y: '85%', delay: 0.5, duration: 7 },
    { id: 6, type: 'integral', x: '70%', y: '15%', delay: 2.5, duration: 8.5 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-white/10"
          style={{ left: particle.x, top: particle.y }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: [0.4, 0, 0.6, 1],
          }}
        >
          {particle.type === 'brain' && <Brain size={32} />}
          {particle.type === 'sigma' && <span className="text-4xl">σ</span>}
          {particle.type === 'integral' && <span className="text-4xl">∫</span>}
        </motion.div>
      ))}
    </div>
  );
}