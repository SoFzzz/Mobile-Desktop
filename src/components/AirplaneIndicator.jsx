import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS } from '../data/seats';

// Airplane silhouette position mapping (percentage from left)
const SECTION_POSITIONS = {
  1: { x: '10%', w: '22%' },  // Front / Business
  2: { x: '34%', w: '30%' },  // Middle / Premium
  3: { x: '66%', w: '24%' },  // Back / Economy
};

export default function AirplaneIndicator({ activeSection }) {
  const section = SECTIONS.find((s) => s.id === activeSection);
  const pos = SECTION_POSITIONS[activeSection];

  return (
    <div className="w-full">
      <div className="relative bg-gray-100 rounded-2xl py-6 sm:py-8 px-4 overflow-hidden">
        {/* Airplane SVG — realistic silver/gray 3D look */}
        <div className="relative mx-auto max-w-2xl airplane-float">
          <svg
            viewBox="0 0 800 80"
            className="w-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Fuselage gradient — silver 3D effect */}
              <linearGradient id="fuselageGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f0f0f5" />
                <stop offset="30%" stopColor="#e0e0e8" />
                <stop offset="50%" stopColor="#d0d0d8" />
                <stop offset="70%" stopColor="#b8b8c4" />
                <stop offset="100%" stopColor="#a0a0ad" />
              </linearGradient>

              {/* Highlight stripe */}
              <linearGradient id="highlightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>

              {/* Nose gradient */}
              <linearGradient id="noseGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c8c8d0" />
                <stop offset="100%" stopColor="#d8d8e0" />
              </linearGradient>

              {/* Tail gradient */}
              <linearGradient id="tailGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8e8ed" />
                <stop offset="50%" stopColor="#d0d0d8" />
                <stop offset="100%" stopColor="#b0b0bc" />
              </linearGradient>

              {/* Wing gradient */}
              <linearGradient id="wingGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d8d8e0" />
                <stop offset="100%" stopColor="#b8b8c4" />
              </linearGradient>
            </defs>

            {/* Shadow under airplane */}
            <ellipse cx="400" cy="72" rx="280" ry="6" fill="#00000008" />

            {/* Main fuselage */}
            <path
              d="M80,25 Q50,25 35,40 Q30,44 35,48 L80,55 L720,55 L720,25 Z"
              fill="url(#fuselageGrad)"
            />

            {/* Fuselage bottom edge (darker) */}
            <path
              d="M80,55 L720,55 Q740,55 738,52"
              fill="none"
              stroke="#a0a0ad"
              strokeWidth="0.5"
            />

            {/* Highlight stripe along top of fuselage */}
            <rect x="80" y="25" width="640" height="8" rx="4" fill="url(#highlightGrad)" />

            {/* Nose cone */}
            <path
              d="M80,25 Q50,25 35,40 Q50,40 80,38"
              fill="url(#noseGrad)"
            />

            {/* Cockpit windows */}
            <ellipse cx="52" cy="38" rx="5" ry="3" fill="#2a2a3a" opacity="0.6" />
            <ellipse cx="62" cy="35" rx="4" ry="2.5" fill="#2a2a3a" opacity="0.5" />

            {/* Tail fin */}
            <path
              d="M710,25 L730,2 Q735,0 738,2 L740,5 L725,25 Z"
              fill="url(#tailGrad)"
              stroke="#c0c0c8"
              strokeWidth="0.5"
            />

            {/* Tail fin stripe */}
            <path
              d="M720,15 L732,3"
              stroke="#d0d0d8"
              strokeWidth="2"
              opacity="0.5"
            />

            {/* Rear horizontal stabilizer */}
            <path
              d="M695,38 L740,28 L750,30 L740,42 L710,45 Z"
              fill="url(#tailGrad)"
              stroke="#c0c0c8"
              strokeWidth="0.3"
            />

            {/* Wings — left (top in this view) */}
            <path
              d="M280,28 L200,5 Q195,3 190,5 L185,8 L270,32"
              fill="url(#wingGrad)"
              stroke="#c0c0c8"
              strokeWidth="0.5"
            />
            {/* Wings — right (bottom in this view) */}
            <path
              d="M280,52 L200,72 Q195,74 190,72 L185,70 L270,50"
              fill="url(#wingGrad)"
              stroke="#c0c0c8"
              strokeWidth="0.5"
            />

            {/* Engine (top wing) */}
            <rect x="220" y="7" width="40" height="10" rx="5" fill="#c0c0cc" stroke="#b0b0bc" strokeWidth="0.5" />
            <rect x="218" y="10" width="4" height="4" rx="1" fill="#a0a0ac" />

            {/* Engine (bottom wing) */}
            <rect x="220" y="63" width="40" height="10" rx="5" fill="#c0c0cc" stroke="#b0b0bc" strokeWidth="0.5" />
            <rect x="218" y="66" width="4" height="4" rx="1" fill="#a0a0ac" />

            {/* Windows — row of tiny dots */}
            {Array.from({ length: 38 }).map((_, i) => (
              <rect
                key={i}
                x={90 + i * 16}
                y="32"
                width="5"
                height="4"
                rx="1.5"
                fill="#b8b8c4"
                opacity="0.5"
              />
            ))}
          </svg>

          {/* Section selection marker — animated rectangle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              className="absolute top-0 h-full pointer-events-none"
              style={{ left: pos.x, width: pos.w }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              {/* Label above */}
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="absolute -top-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-sm whitespace-nowrap"
              >
                {section.shortLabel}
              </motion.div>

              {/* Dashed selection rectangle */}
              <div className="w-full h-full rounded-lg border-[1.5px] border-dashed border-gray-800/60" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
