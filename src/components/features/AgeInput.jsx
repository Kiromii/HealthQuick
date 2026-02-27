import { motion } from 'framer-motion';
import { ageGroups } from '../../data/symptoms';

export default function AgeInput({ age, ageGroup, onAgeChange, onAgeGroupChange }) {
  return (
    <div className="space-y-6">
      {/* Quick Age Group Selector */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-3">Pilih kelompok usia:</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ageGroups.map((group) => (
            <motion.button
              key={group.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                onAgeGroupChange(group.id);
                // Set midpoint age automatically
                const mid = Math.round((group.range[0] + group.range[1]) / 2);
                onAgeChange(String(mid));
              }}
              className={`
                px-4 py-3 rounded-2xl text-sm font-medium text-center
                transition-all duration-200 border-2
                ${ageGroup === group.id ? 'bg-primary-50 border-primary-400 text-primary-700 shadow-glow-blue' : 'bg-white border-surface-200 text-gray-600 hover:border-primary-300'}
              `}
            >
              {group.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Precise Age Input */}
      <div>
        <label htmlFor="age-input" className="block text-sm font-medium text-gray-600 mb-2">
          Atau masukkan usia tepat (opsional):
        </label>
        <div className="flex items-center gap-3 max-w-xs">
          <input
            id="age-input"
            type="number"
            min="0"
            max="120"
            value={age}
            onChange={(e) => {
              onAgeChange(e.target.value);
              // Auto-detect age group
              const num = parseInt(e.target.value);
              if (!isNaN(num)) {
                const match = ageGroups.find((g) => num >= g.range[0] && num <= g.range[1]);
                if (match) onAgeGroupChange(match.id);
              }
            }}
            placeholder="25"
            className="w-24 px-4 py-3 bg-white border-2 border-surface-200 rounded-2xl text-center text-lg font-semibold
              focus:border-primary-400 focus:ring-0 focus:outline-none focus:shadow-glow-blue
              transition-all duration-200"
          />
          <span className="text-gray-500 font-medium">tahun</span>
        </div>
      </div>
    </div>
  );
}
