import { motion } from 'framer-motion';
import { useState, type ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
  onClick?: () => void;
}

export function GlowButton({ children, variant = 'primary', className = '', onClick }: GlowButtonProps) {
  const [ripple, setRipple] = useState<{ x: number; y: number } | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRipple({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setTimeout(() => setRipple(null), 600);
    onClick?.();
  };

  const isPrimary = variant === 'primary';

  return (
    <motion.button
      className={`relative overflow-hidden px-8 py-4 rounded-full font-medium text-sm tracking-widest uppercase cursor-pointer
        ${isPrimary
          ? 'bg-gradient-to-r from-ferrari-red to-ferrari-dark-red text-white'
          : 'bg-transparent border border-white/20 text-white hover:border-ferrari-gold/50'
        } ${className}`}
      whileHover={{
        scale: 1.05,
        boxShadow: isPrimary
          ? '0 0 30px rgba(220, 20, 60, 0.4), 0 0 60px rgba(220, 20, 60, 0.2)'
          : '0 0 20px rgba(197, 163, 85, 0.2)',
      }}
      whileTap={{ scale: 0.97 }}
      onClick={handleClick}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {/* Light sweep effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        initial={{ x: '-200%' }}
        whileHover={{ x: '200%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />
      
      {/* Ripple effect */}
      {ripple && (
        <motion.span
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{ left: ripple.x, top: ripple.y }}
          initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.5 }}
          animate={{ width: 300, height: 300, x: -150, y: -150, opacity: 0 }}
          transition={{ duration: 0.6 }}
        />
      )}
      
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
