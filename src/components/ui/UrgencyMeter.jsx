import { motion } from 'framer-motion';

export default function UrgencyMeter({ level, label, animated = true }) {
  const config = {
    safe: {
      color: '#10B981',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      icon: 'safe',
      rotation: -60,
      label: label || 'Perawatan Mandiri',
      description: 'Kondisi Anda kemungkinan ringan',
    },
    monitor: {
      color: '#F59E0B',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      icon: 'monitor',
      rotation: 0,
      label: label || 'Perlu Dipantau',
      description: 'Pantau gejala Anda dengan cermat',
    },
    danger: {
      color: '#EF4444',
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: 'danger',
      rotation: 60,
      label: label || 'Segera ke Dokter',
      description: 'Disarankan segera berkonsultasi',
    },
  };

  const c = config[level] || config.safe;

  return (
    <div className={`rounded-2xl ${c.bg} border-2 ${c.border} p-6`}>
      {/* Gauge */}
      <div className="flex justify-center mb-4">
        <div className="relative w-48 h-28 overflow-hidden">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            {/* Background arc */}
            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#E2E8F0" strokeWidth="12" strokeLinecap="round" />
            {/* Colored segments */}
            <path d="M 20 100 A 80 80 0 0 1 73 32" fill="none" stroke="#10B981" strokeWidth="12" strokeLinecap="round" opacity={level === 'safe' ? 1 : 0.3} />
            <path d="M 73 32 A 80 80 0 0 1 127 32" fill="none" stroke="#F59E0B" strokeWidth="12" strokeLinecap="round" opacity={level === 'monitor' ? 1 : 0.3} />
            <path d="M 127 32 A 80 80 0 0 1 180 100" fill="none" stroke="#EF4444" strokeWidth="12" strokeLinecap="round" opacity={level === 'danger' ? 1 : 0.3} />
            {/* Needle */}
            <motion.g initial={animated ? { rotate: -60 } : { rotate: c.rotation }} animate={{ rotate: c.rotation }} transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.5 }} style={{ transformOrigin: '100px 100px' }}>
              <line x1="100" y1="100" x2="100" y2="35" stroke={c.color} strokeWidth="3" strokeLinecap="round" />
              <circle cx="100" cy="100" r="6" fill={c.color} />
            </motion.g>
          </svg>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <motion.div initial={animated ? { opacity: 0, scale: 0.8 } : {}} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }} className="flex justify-center mb-2">
          <svg width="32" height="32" viewBox="0 0 32 32">
            <circle cx="16" cy="16" r="14" fill={c.color} opacity="0.2" />
            <circle cx="16" cy="16" r="8" fill={c.color} />
          </svg>
        </motion.div>
        <motion.h3 initial={animated ? { opacity: 0, y: 10 } : {}} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="text-xl font-bold font-display" style={{ color: c.color }}>
          {c.label}
        </motion.h3>
        <motion.p initial={animated ? { opacity: 0 } : {}} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="text-sm text-gray-500 mt-1">
          {c.description}
        </motion.p>
      </div>
    </div>
  );
}
