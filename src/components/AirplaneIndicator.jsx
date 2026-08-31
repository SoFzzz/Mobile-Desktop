import { motion, AnimatePresence } from 'framer-motion';
import { getSectionForRow } from '../data/seats';

// Horizontal airplane silhouette with an animated marker showing
// which section (front / middle / back) the selected seat belongs to.

const SECTION_POSITIONS = {
  front: { x: '12%', label: 'Front' },
  middle: { x: '44%', label: 'Middle' },
  back: { x: '74%', label: 'Back' },
};

export default function AirplaneIndicator({ selectedSeat }) {
  const section = selectedSeat ? getSectionForRow(selectedSeat.row) : null;
  const pos = section ? SECTION_POSITIONS[section.id] : null;

  return (
    <div className="w-full px-2">
      {/* Airplane SVG */}
      <div className="relative mx-auto max-w-lg">
        <svg
          viewBox="0 0 600 120"
          className="w-full airplane-glow"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Fuselage */}
          <ellipse
            cx="300"
            cy="60"
            rx="270"
            ry="30"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Nose cone */}
          <path
            d="M30,60 Q10,60 30,45 Q50,30 80,50 L80,70 Q50,90 30,75 Q10,60 30,60Z"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Cockpit windows */}
          <ellipse cx="52" cy="52" rx="6" ry="4" fill="#60a5fa" opacity="0.6" />
          <ellipse cx="52" cy="68" rx="6" ry="4" fill="#60a5fa" opacity="0.6" />

          {/* Tail */}
          <path
            d="M560,60 L590,15 L595,15 L575,55 L575,65 L595,105 L590,105 Z"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1.5"
          />

          {/* Wings */}
          <path
            d="M220,60 L180,10 L320,10 L280,60"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1"
            opacity="0.5"
          />
          <path
            d="M220,60 L180,110 L320,110 L280,60"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="1"
            opacity="0.5"
          />

          {/* Engine left */}
          <rect x="200" y="5" width="50" height="12" rx="6" fill="#334155" stroke="#475569" strokeWidth="1" />
          <rect x="200" y="103" width="50" height="12" rx="6" fill="#334155" stroke="#475569" strokeWidth="1" />

          {/* Windows (tiny dots along fuselage) */}
          {Array.from({ length: 28 }).map((_, i) => (
            <circle
              key={i}
              cx={85 + i * 16}
              cy="42"
              r="2.5"
              fill="#94a3b8"
              opacity="0.3"
            />
          ))}
          {Array.from({ length: 28 }).map((_, i) => (
            <circle
              key={`b${i}`}
              cx={85 + i * 16}
              cy="78"
              r="2.5"
              fill="#94a3b8"
              opacity="0.3"
            />
          ))}

          {/* Section dividers */}
          <line x1="220" y1="35" x2="220" y2="85" stroke="#475569" strokeWidth="0.5" strokeDasharray="4 3" />
          <line x1="400" y1="35" x2="400" y2="85" stroke="#475569" strokeWidth="0.5" strokeDasharray="4 3" />

          {/* Section labels */}
          <text x="145" y="63" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="system-ui">Front</text>
          <text x="310" y="63" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="system-ui">Middle</text>
          <text x="480" y="63" textAnchor="middle" fill="#94a3b8" fontSize="10" fontFamily="system-ui">Back</text>
        </svg>

        {/* Animated position marker */}
        <AnimatePresence>
          {pos && (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, scale: 0.5, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className="absolute top-0 h-full pointer-events-none"
              style={{ left: pos.x, width: '22%' }}
            >
              {/* Highlight box */}
              <motion.div
                className="w-full h-full rounded-xl border-2"
                style={{
                  borderColor: section.color,
                  backgroundColor: `${section.color}15`,
                }}
                animate={{
                  boxShadow: [
                    `0 0 10px ${section.color}40`,
                    `0 0 25px ${section.color}60`,
                    `0 0 10px ${section.color}40`,
                  ],
                }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Arrow indicator below */}
        <AnimatePresence>
          {pos && (
            <motion.div
              key={`arrow-${section.id}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
              className="absolute -bottom-8 flex flex-col items-center"
              style={{ left: pos.x, width: '22%' }}
            >
              <svg width="12" height="8" viewBox="0 0 12 8" className="mb-0.5">
                <path d="M6 0L12 8H0Z" fill={section.color} />
              </svg>
              <span
                className="text-xs font-bold tracking-wider uppercase"
                style={{ color: section.color }}
              >
                {selectedSeat?.id}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
