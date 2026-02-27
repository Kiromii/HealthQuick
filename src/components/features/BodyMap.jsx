import { useState } from 'react';
import { motion } from 'framer-motion';
import { bodyMapRegions, symptoms as allSymptoms } from '../../data/symptoms';

export default function BodyMap({ selectedSymptoms, onAdd, onRemove }) {
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [activeRegion, setActiveRegion] = useState(null);

  const selectedIds = new Set(selectedSymptoms.map((s) => s.id));

  const handleRegionClick = (region) => {
    setActiveRegion(activeRegion?.id === region.id ? null : region);
  };

  const regionSymptoms = activeRegion ? allSymptoms.filter((s) => activeRegion.categories.includes(s.category)) : [];

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Body silhouette */}
      <div className="relative w-full max-w-[200px] sm:max-w-[240px] lg:w-64 h-72 sm:h-80 lg:h-96 mx-auto flex-shrink-0">
        {/* Body outline SVG */}
        <svg viewBox="0 0 200 400" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Head */}
          <ellipse cx="100" cy="40" rx="28" ry="32" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Neck */}
          <rect x="90" y="68" width="20" height="16" rx="4" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Torso */}
          <path d="M60 84 Q60 80 68 80 L132 80 Q140 80 140 84 L148 200 Q148 220 130 220 L70 220 Q52 220 52 200 Z" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Left Arm */}
          <path d="M60 90 Q40 95 30 140 Q25 160 28 180 Q30 190 36 188 Q42 186 44 176 Q50 150 58 120" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Right Arm */}
          <path d="M140 90 Q160 95 170 140 Q175 160 172 180 Q170 190 164 188 Q158 186 156 176 Q150 150 142 120" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Left Leg */}
          <path d="M70 218 Q65 280 62 320 Q60 360 64 380 Q68 388 76 386 Q80 384 78 370 Q80 330 84 280 Q86 250 88 220" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
          {/* Right Leg */}
          <path d="M130 218 Q135 280 138 320 Q140 360 136 380 Q132 388 124 386 Q120 384 122 370 Q120 330 116 280 Q114 250 112 220" className="fill-surface-100 stroke-surface-200" strokeWidth="2" />
        </svg>

        {/* Interactive hotspots */}
        {bodyMapRegions.map((region) => {
          const isActive = activeRegion?.id === region.id;
          const isHovered = hoveredRegion === region.id;
          const hasSelectedSymptoms = allSymptoms.filter((s) => region.categories.includes(s.category)).some((s) => selectedIds.has(s.id));

          return (
            <motion.button
              key={region.id}
              onClick={() => handleRegionClick(region)}
              onMouseEnter={() => setHoveredRegion(region.id)}
              onMouseLeave={() => setHoveredRegion(null)}
              className={`
                absolute -translate-x-1/2 -translate-y-1/2
                w-8 h-8 sm:w-10 sm:h-10 rounded-full
                flex items-center justify-center
                text-xs font-bold
                transition-all duration-200
                ${
                  isActive
                    ? 'bg-primary-500 text-white shadow-glow-blue scale-125'
                    : hasSelectedSymptoms
                      ? 'bg-health-400 text-white shadow-glow-green'
                      : 'bg-white border-2 border-primary-200 text-primary-600 hover:border-primary-400 hover:bg-primary-50'
                }
              `}
              style={{ top: region.position.top, left: region.position.left }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              title={region.label}
            >
              {hasSelectedSymptoms ? '✓' : '•'}
            </motion.button>
          );
        })}

        {/* Tooltip */}
        {hoveredRegion && !activeRegion && (
          <div
            className="absolute bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg pointer-events-none shadow-lg"
            style={{
              top: bodyMapRegions.find((r) => r.id === hoveredRegion)?.position.top,
              left: '75%',
              transform: 'translateY(-50%)',
            }}
          >
            {bodyMapRegions.find((r) => r.id === hoveredRegion)?.label}
          </div>
        )}
      </div>

      {/* Region symptom picker */}
      {activeRegion && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex-1 bg-surface-50 rounded-2xl p-3 sm:p-4 mt-4 lg:mt-0">
          <h4 className="font-display font-semibold text-gray-800 mb-2 sm:mb-3 text-sm sm:text-base">{activeRegion.label}</h4>
          <div className="grid grid-cols-1 xs:grid-cols-2 gap-2">
            {regionSymptoms.map((symptom) => (
              <button
                key={symptom.id}
                onClick={() => (selectedIds.has(symptom.id) ? onRemove(symptom.id) : onAdd(symptom))}
                className={`
                  px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium text-left
                  transition-all duration-200
                  ${selectedIds.has(symptom.id) ? 'bg-primary-100 text-primary-700 border-2 border-primary-300' : 'bg-white border border-surface-200 text-gray-600 hover:border-primary-300'}
                `}
              >
                {selectedIds.has(symptom.id) ? '✓ ' : '+ '}
                {symptom.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
