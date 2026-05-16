import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface SectionDividerProps {
  variant?: 'line' | 'diamond' | 'dots';
}

export function SectionDivider({ variant = 'line' }: SectionDividerProps) {
  const { ref, isInView } = useScrollReveal();

  if (variant === 'diamond') {
    return (
      <div ref={ref} className="py-8 flex justify-center items-center gap-4">
        <motion.div
          className="h-[1px] w-16 bg-gradient-to-r from-transparent to-ferrari-red/30"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8 }}
          style={{ originX: 0 }}
        />
        <motion.div
          className="w-2 h-2 rotate-45 bg-ferrari-red/40"
          initial={{ scale: 0, rotate: 0 }}
          animate={isInView ? { scale: 1, rotate: 45 } : { scale: 0, rotate: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        />
        <motion.div
          className="h-[1px] w-16 bg-gradient-to-l from-transparent to-ferrari-red/30"
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.8 }}
          style={{ originX: 1 }}
        />
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div ref={ref} className="py-8 flex justify-center items-center gap-3">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-ferrari-gold/30"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.4, delay: i * 0.15 }}
          />
        ))}
      </div>
    );
  }

  return (
    <div ref={ref} className="py-4">
      <motion.div
        className="max-w-7xl mx-auto px-12 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      />
    </div>
  );
}
