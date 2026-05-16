import { motion } from 'framer-motion';
import { useTilt } from '../hooks/useTilt';
import type { ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export function TiltCard({ children, className = '', glowColor = 'rgba(220, 20, 60, 0.15)' }: TiltCardProps) {
  const { tilt, handleMouseMove, handleMouseLeave } = useTilt(12);

  return (
    <motion.div
      className={`relative ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        scale: tilt.scale,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
    >
      {/* Glow border */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 pointer-events-none"
        style={{
          boxShadow: `0 0 30px ${glowColor}, inset 0 0 30px ${glowColor}`,
        }}
        animate={{ opacity: tilt.scale > 1 ? 0.6 : 0 }}
      />
      {children}
    </motion.div>
  );
}
