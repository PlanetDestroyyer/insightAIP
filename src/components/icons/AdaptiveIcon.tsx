import { motion } from 'motion/react';
import { FileText, Book, PenTool, FileSpreadsheet } from 'lucide-react';

export function AdaptiveIcon() {
  const icons = [
    { Icon: FileText, color: '#f97316', rotation: -15, x: -20, y: -10 },
    { Icon: Book, color: '#06b6d4', rotation: 0, x: 0, y: 0 },
    { Icon: PenTool, color: '#10b981', rotation: 12, x: 20, y: -8 },
    { Icon: FileSpreadsheet, color: '#2563eb', rotation: -8, x: 10, y: 15 },
  ];

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      {icons.map(({ Icon, color, rotation, x, y }, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{
            rotate: rotation,
            x,
            y,
            opacity: 0.7,
          }}
          whileHover={{
            rotate: rotation * 1.5,
            scale: 1.1,
            opacity: 1,
            transition: { duration: 0.3 },
          }}
          animate={{
            y: [y, y - 3, y],
          }}
          transition={{
            y: {
              duration: 2 + i * 0.2,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Icon size={32} style={{ color }} />
        </motion.div>
      ))}

      {/* Center glow */}
      <div
        className="absolute inset-0 blur-2xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #f97316 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
