import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function Tag({ children, onRemove, variant = 'default', size = 'md', className = '' }) {
  const variants = {
    default: 'bg-primary-50 text-primary-700 border border-primary-200',
    active: 'bg-gradient-primary text-white',
    symptom: 'bg-blue-50 text-blue-700 border border-blue-200',
    history: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.span
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`
        inline-flex items-center gap-1.5 rounded-xl font-medium
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
    >
      {children}
      {onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="ml-0.5 p-0.5 rounded-full hover:bg-black/10 transition-colors"
          aria-label="Hapus"
        >
          <X size={14} />
        </button>
      )}
    </motion.span>
  );
}
