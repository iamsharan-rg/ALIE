import { motion } from 'framer-motion';
import { HTMLAttributes, forwardRef } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glow' | 'alert' | 'danger';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = 'default', className = '', children, ...props }, ref) => {
    const baseStyles =
      'bg-navy-800 border rounded-xl p-6 backdrop-blur-sm transition-all duration-300';

    const variants = {
      default: 'border-navy-600 hover:border-glow-blue/30',
      glow: 'border-glow-blue/30 shadow-glow-blue',
      alert: 'border-orange-500/30 hover:shadow-glow-orange',
      danger: 'border-red-500/30 shadow-glow-red animate-pulse-slow',
    };

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...(props as any)}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
