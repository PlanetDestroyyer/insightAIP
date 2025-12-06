import { motion } from 'motion/react';
import { Check, Lock, Circle } from 'lucide-react';
import { useState } from 'react';

export function LearningJourneyCard() {
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  const nodes = [
    { id: 1, x: 20, y: 20, status: 'completed', title: 'Fundamentals', hours: 5, topics: 8 },
    { id: 2, x: 50, y: 15, status: 'completed', title: 'Intermediate', hours: 7, topics: 12 },
    { id: 3, x: 75, y: 25, status: 'active', title: 'Advanced Topics', hours: 6, topics: 10 },
    { id: 4, x: 35, y: 50, status: 'completed', title: 'Practice Sets', hours: 4, topics: 15 },
    { id: 5, x: 65, y: 55, status: 'locked', title: 'Expert Level', hours: 8, topics: 14 },
    { id: 6, x: 50, y: 80, status: 'locked', title: 'Capstone', hours: 10, topics: 5 },
  ];

  const connections = [
    { from: 1, to: 2 },
    { from: 2, to: 3 },
    { from: 1, to: 4 },
    { from: 4, to: 5 },
    { from: 3, to: 5 },
    { from: 5, to: 6 },
  ];

  const getNodeColor = (status: string) => {
    switch (status) {
      case 'completed': return '#10b981';
      case 'active': return '#2563eb';
      case 'locked': return '#64748b';
      default: return '#64748b';
    }
  };

  const getNodeIcon = (status: string) => {
    switch (status) {
      case 'completed': return <Check size={20} className="text-white" />;
      case 'active': return <Circle size={20} className="text-white" />;
      case 'locked': return <Lock size={20} className="text-white/50" />;
      default: return null;
    }
  };

  return (
    <motion.div
      className="h-full p-8 rounded-2xl relative overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(32px)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      whileHover={{
        scale: 1.01,
        boxShadow: 'inset 0 0 60px rgba(37,99,235,0.1), 0 0 40px rgba(37,99,235,0.1)',
      }}
    >
      {/* Title */}
      <h3 className="text-2xl text-white mb-2">
        Visual Learning Journeys
      </h3>

      {/* Badge */}
      <div className="absolute top-8 right-8 px-3 py-1.5 rounded-full text-xs"
        style={{
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#94a3b8',
        }}
      >
        Interactive Mindmaps
      </div>

      {/* Mindmap visualization */}
      <div className="relative h-[calc(100%-60px)] mt-8">
        <svg className="absolute inset-0 w-full h-full">
          {/* Draw connections */}
          {connections.map((conn, i) => {
            const fromNode = nodes.find(n => n.id === conn.from);
            const toNode = nodes.find(n => n.id === conn.to);
            if (!fromNode || !toNode) return null;

            const isActive = fromNode.status !== 'locked' && toNode.status !== 'locked';

            return (
              <motion.line
                key={i}
                x1={`${fromNode.x}%`}
                y1={`${fromNode.y}%`}
                x2={`${toNode.x}%`}
                y2={`${toNode.y}%`}
                stroke={isActive ? '#06b6d4' : '#64748b'}
                strokeWidth="2"
                opacity={isActive ? 0.4 : 0.2}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.1 }}
              />
            );
          })}
        </svg>

        {/* Draw nodes */}
        {nodes.map((node, i) => (
          <motion.div
            key={node.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            onHoverStart={() => setHoveredNode(node.id)}
            onHoverEnd={() => setHoveredNode(null)}
          >
            {/* Node circle */}
            <motion.div
              className="w-16 h-16 rounded-full flex items-center justify-center relative"
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(16px)',
                border: `2px solid ${getNodeColor(node.status)}`,
                boxShadow: node.status !== 'locked' ? `0 0 20px ${getNodeColor(node.status)}40` : 'none',
              }}
              animate={
                node.status === 'active'
                  ? {
                      boxShadow: [
                        `0 0 20px ${getNodeColor(node.status)}40`,
                        `0 0 30px ${getNodeColor(node.status)}60`,
                        `0 0 20px ${getNodeColor(node.status)}40`,
                      ],
                    }
                  : {}
              }
              transition={
                node.status === 'active'
                  ? {
                      duration: 2,
                      repeat: Infinity,
                    }
                  : {}
              }
            >
              {getNodeIcon(node.status)}
            </motion.div>

            {/* Node label */}
            <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-center">
              <div className="text-white/80">{node.title}</div>
            </div>

            {/* Hover tooltip */}
            {hoveredNode === node.id && (
              <motion.div
                className="absolute -top-16 left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg whitespace-nowrap text-xs"
                style={{
                  background: 'rgba(0,0,0,0.9)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
              >
                <div className="text-white">
                  {node.hours} hours • {node.topics} topics
                </div>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
