import { motion } from 'motion/react';
import { FileText } from 'lucide-react';

export function LayersIcon() {
  const layers = [0, 1, 2, 3];

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <div className="relative">
        {layers.map((layer, i) => (
          <motion.div
            key={layer}
            className="absolute inset-0 flex items-center justify-center"
            style={{
              background: 'rgba(249,115,22,0.1)',
              border: '2px solid rgba(249,115,22,0.3)',
              borderRadius: '12px',
              width: '80px',
              height: '100px',
            }}
            initial={{ 
              y: i * 8,
              x: i * 4,
              opacity: 0.4 + (i * 0.15),
            }}
            whileHover={{
              y: i * 20,
              x: i * 10,
              opacity: 1,
              transition: { duration: 0.3 },
            }}
            animate={{
              boxShadow: [
                '0 0 20px rgba(249,115,22,0.2)',
                '0 0 30px rgba(249,115,22,0.4)',
                '0 0 20px rgba(249,115,22,0.2)',
              ],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
              },
            }}
          >
            {i === 0 && (
              <FileText size={40} className="text-[#f97316]" />
            )}
          </motion.div>
        ))}
      </div>

      {/* Base glow */}
      <div
        className="absolute inset-0 blur-xl opacity-30"
        style={{
          background: 'radial-gradient(circle, #f97316 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
