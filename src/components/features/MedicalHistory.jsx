import { motion } from 'framer-motion';
import { medicalHistoryOptions } from '../../data/symptoms';
import Tag from '../ui/Tag';

export default function MedicalHistory({ selected, onChange }) {
  const toggleOption = (id) => {
    if (id === 'none') {
      onChange(['none']);
      return;
    }
    const filtered = selected.filter((s) => s !== 'none');
    if (filtered.includes(id)) {
      onChange(filtered.filter((s) => s !== id));
    } else {
      onChange([...filtered, id]);
    }
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-600">Pilih riwayat medis yang relevan (boleh lebih dari satu):</label>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {medicalHistoryOptions.map((option) => (
          <motion.button
            key={option.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => toggleOption(option.id)}
            className={`
              flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-medium text-left
              transition-all duration-200 border-2
              ${
                selected.includes(option.id)
                  ? option.id === 'none'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-primary-50 border-primary-300 text-primary-700'
                  : 'bg-white border-surface-200 text-gray-600 hover:border-primary-200'
              }
            `}
          >
            <span
              className={`
              w-5 h-5 rounded-lg border-2 flex items-center justify-center flex-shrink-0
              transition-colors
              ${selected.includes(option.id) ? 'bg-primary-500 border-primary-500 text-white' : 'border-gray-300'}
            `}
            >
              {selected.includes(option.id) && (
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            {option.label}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
