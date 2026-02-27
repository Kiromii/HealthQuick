import { motion } from 'framer-motion';

const cardVariants = {
  default: 'bg-white border border-surface-200',
  gradient: 'bg-gradient-card border border-surface-200',
  elevated: 'bg-white shadow-card',
  outlined: 'bg-transparent border-2 border-surface-200',
  urgency: {
    safe: 'bg-emerald-50 border-2 border-emerald-200',
    monitor: 'bg-amber-50 border-2 border-amber-200',
    danger: 'bg-red-50 border-2 border-red-200',
  },
};

export default function Card({ children, variant = 'default', urgency, className = '', hover = false, onClick, padding = 'p-6', animate = true, ...props }) {
  const baseStyle = urgency ? cardVariants.urgency[urgency] || cardVariants.default : cardVariants[variant] || cardVariants.default;

  const Component = animate ? motion.div : 'div';
  const animateProps = animate
    ? {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, ease: 'easeOut' },
        whileHover: hover ? { y: -2, shadow: '0 8px 32px rgba(0,0,0,0.08)' } : {},
      }
    : {};

  return (
    <Component
      className={`
        rounded-2xl ${padding}
        ${baseStyle}
        ${hover ? 'cursor-pointer transition-shadow duration-200 hover:shadow-elevated' : ''}
        ${className}
      `}
      onClick={onClick}
      {...animateProps}
      {...props}
    >
      {children}
    </Component>
  );
}
