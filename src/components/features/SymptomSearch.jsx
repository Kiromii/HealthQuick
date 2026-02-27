import { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { searchSymptoms, symptomCategories, symptoms as allSymptoms } from '../../data/symptoms';
import Tag from '../ui/Tag';
import Icon from '../ui/Icon';

export default function SymptomSearch({ selectedSymptoms, onAdd, onRemove }) {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const inputRef = useRef(null);

  const searchResults = useMemo(() => searchSymptoms(query), [query]);

  const filteredByCategory = useMemo(() => {
    if (!activeCategory) return [];
    return allSymptoms.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectedIds = new Set(selectedSymptoms.map((s) => s.id));

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <div
          className={`
            flex items-center gap-3 px-4 py-3.5 bg-white rounded-2xl border-2 transition-all duration-200
            ${focused ? 'border-primary-400 shadow-glow-blue' : 'border-surface-200'}
          `}
        >
          <Search size={20} className="text-gray-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 200)}
            placeholder="Ketik gejala... (contoh: sakit kepala, demam)"
            className="flex-1 outline-none text-gray-800 placeholder:text-gray-400 bg-transparent"
            aria-label="Cari gejala"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Search Dropdown */}
        <AnimatePresence>
          {focused && query.length >= 2 && searchResults.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-elevated border border-surface-200 overflow-hidden z-20"
            >
              {searchResults.map((symptom) => (
                <button
                  key={symptom.id}
                  onClick={() => {
                    onAdd(symptom);
                    setQuery('');
                  }}
                  disabled={selectedIds.has(symptom.id)}
                  className={`
                    w-full text-left px-4 py-3 flex items-center justify-between
                    transition-colors
                    ${selectedIds.has(symptom.id) ? 'bg-primary-50 text-primary-400' : 'hover:bg-surface-50 text-gray-700'}
                  `}
                >
                  <span className="font-medium">{symptom.label}</span>
                  {selectedIds.has(symptom.id) ? <span className="text-xs text-primary-400">✓ Sudah dipilih</span> : <span className="text-xs text-gray-400">+ Tambah</span>}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Category Quick Filters */}
      <div>
        <p className="text-sm font-medium text-gray-500 mb-2">Atau pilih berdasarkan area tubuh:</p>
        <div className="flex flex-wrap gap-2">
          {symptomCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              className={`
                inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium
                transition-all duration-200
                ${activeCategory === cat.id ? 'bg-gradient-primary text-white shadow-glow-blue' : 'bg-white border border-surface-200 text-gray-600 hover:border-primary-300'}
              `}
            >
              <Icon name={cat.icon} size={16} />
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Category Symptom List */}
      <AnimatePresence>
        {activeCategory && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 p-3 sm:p-4 bg-surface-50 rounded-2xl">
              {filteredByCategory.map((symptom) => (
                <button
                  key={symptom.id}
                  onClick={() => (selectedIds.has(symptom.id) ? onRemove(symptom.id) : onAdd(symptom))}
                  className={`
                    px-3 py-2.5 rounded-xl text-sm font-medium text-left
                    transition-all duration-200
                    ${selectedIds.has(symptom.id) ? 'bg-primary-100 text-primary-700 border-2 border-primary-300' : 'bg-white border border-surface-200 text-gray-600 hover:border-primary-300'}
                  `}
                >
                  {selectedIds.has(symptom.id) && '✓ '}
                  {symptom.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected Symptoms */}
      {selectedSymptoms.length > 0 && (
        <div>
          <p className="text-sm font-medium text-gray-500 mb-2">Gejala dipilih ({selectedSymptoms.length}):</p>
          <div className="flex flex-wrap gap-2">
            <AnimatePresence>
              {selectedSymptoms.map((symptom) => (
                <Tag key={symptom.id} variant="symptom" onRemove={() => onRemove(symptom.id)}>
                  {symptom.label}
                </Tag>
              ))}
            </AnimatePresence>
          </div>
        </div>
      )}
    </div>
  );
}
