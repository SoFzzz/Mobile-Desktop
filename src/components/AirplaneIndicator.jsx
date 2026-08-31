import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS } from '../data/seats';

const SECTION_POSITIONS = {
  1: { x: '6%',  w: '26%' },
  2: { x: '34%', w: '30%' },
  3: { x: '66%', w: '26%' },
};

export default function AirplaneIndicator({ activeSection }) {
  const section = SECTIONS.find((s) => s.id === activeSection);
  const pos = SECTION_POSITIONS[activeSection];

  return (
    <div className="w-full">
      <div className="relative bg-gray-100 rounded-2xl py-6 sm:py-8 lg:py-10 px-6 overflow-hidden">
        <div className="relative mx-auto max-w-md sm:max-w-lg lg:max-w-2xl airplane-float">
          <svg
            viewBox="0 0 480 120"
            className="w-full"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id="fuse" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d4d4dc" />
                <stop offset="40%" stopColor="#c0c0ca" />
                <stop offset="100%" stopColor="#a8a8b5" />
              </linearGradient>
              <linearGradient id="fuseTop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8e8ee" />
                <stop offset="100%" stopColor="#d4d4dc" />
              </linearGradient>
              <linearGradient id="wingFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c8c8d2" />
                <stop offset="100%" stopColor="#a8a8b5" />
              </linearGradient>
              <linearGradient id="tailFill" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#c0c0ca" />
                <stop offset="100%" stopColor="#d8d8e0" />
              </linearGradient>
            </defs>

            {/* ── Ground shadow ── */}
            <ellipse cx="235" cy="112" rx="180" ry="5" fill="#c0c0c8" opacity="0.25" />

            {/* ══════════════════════════════════════ */}
            {/* ── TAIL FIN (vertical) ──             */}
            {/* ══════════════════════════════════════ */}
            <path
              d="M408,55 L425,12 C427,8 432,8 433,12 L430,20 L418,52"
              fill="url(#tailFill)"
              stroke="#a0a0ad"
              strokeWidth="0.8"
            />

            {/* ── HORIZONTAL STABILIZERS ── */}
            {/* Top stabilizer */}
            <path
              d="M400,50 L438,40 L440,43 L410,52"
              fill="url(#wingFill)"
              stroke="#a8a8b5"
              strokeWidth="0.5"
            />
            {/* Bottom stabilizer */}
            <path
              d="M400,68 L438,78 L440,75 L410,66"
              fill="url(#wingFill)"
              stroke="#a8a8b5"
              strokeWidth="0.5"
            />

            {/* ══════════════════════════════════════ */}
            {/* ── WINGS ──                           */}
            {/* ══════════════════════════════════════ */}
            {/* Top wing */}
            <path
              d="M155,48 L115,10 L108,10 L106,14 L145,50"
              fill="url(#wingFill)"
              stroke="#a0a0ad"
              strokeWidth="0.7"
            />
            {/* Bottom wing */}
            <path
              d="M155,70 L115,108 L108,108 L106,104 L145,68"
              fill="url(#wingFill)"
              stroke="#a0a0ad"
              strokeWidth="0.7"
            />

            {/* ── ENGINE NACELLES ── */}
            {/* Top engine */}
            <rect x="118" y="18" width="28" height="11" rx="5.5" fill="#b0b0bc" stroke="#9898a5" strokeWidth="0.6" />
            <rect x="115" y="21" width="5" height="5" rx="2.5" fill="#9898a5" />
            {/* Bottom engine */}
            <rect x="118" y="89" width="28" height="11" rx="5.5" fill="#b0b0bc" stroke="#9898a5" strokeWidth="0.6" />
            <rect x="115" y="92" width="5" height="5" rx="2.5" fill="#9898a5" />

            {/* ══════════════════════════════════════ */}
            {/* ── FUSELAGE (main body) ──            */}
            {/* ══════════════════════════════════════ */}
            {/* Upper half of fuselage */}
            <path
              d="M42,48 C32,48 24,52 22,58 L420,58 C425,58 428,55 428,52 L428,48 Z"
              fill="url(#fuseTop)"
              stroke="#b8b8c5"
              strokeWidth="0.5"
            />
            {/* Lower half of fuselage */}
            <path
              d="M22,58 C20,60 20,62 22,64 C28,70 36,70 42,70 L420,70 C425,70 428,67 428,64 L428,58 Z"
              fill="url(#fuse)"
              stroke="#a8a8b5"
              strokeWidth="0.5"
            />

            {/* Fuselage highlight stripe */}
            <rect x="42" y="48" width="386" height="3" rx="1.5" fill="white" opacity="0.35" />
            
            {/* Color stripe along middle */}
            <line x1="42" y1="58" x2="420" y2="58" stroke="#e0e0e6" strokeWidth="0.8" />

            {/* ── NOSE / COCKPIT ── */}
            <path
              d="M42,48 C32,48 24,52 22,58 C20,60 20,62 22,64 C28,70 36,70 42,70"
              fill="#c8c8d2"
              stroke="#a8a8b5"
              strokeWidth="0.6"
            />
            {/* Cockpit windshield */}
            <path
              d="M30,53 C28,54 26,56 25,58"
              stroke="#505068"
              strokeWidth="1.8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M34,52 C31,53 28,55 27,57"
              stroke="#505068"
              strokeWidth="1.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />

            {/* ── TAIL CONE ── */}
            <path
              d="M420,48 L435,55 C437,57 437,61 435,63 L420,70"
              fill="#c0c0ca"
              stroke="#a8a8b5"
              strokeWidth="0.4"
            />

            {/* ── PASSENGER WINDOWS ── */}
            {Array.from({ length: 32 }).map((_, i) => (
              <circle
                key={i}
                cx={50 + i * 11.5}
                cy={53}
                r="1.5"
                fill="#9898a8"
                opacity="0.5"
              />
            ))}

            {/* ── DOOR MARKS ── */}
            <line x1="70"  y1="49" x2="70"  y2="69" stroke="#b0b0bc" strokeWidth="0.4" opacity="0.4" />
            <line x1="200" y1="49" x2="200" y2="69" stroke="#b0b0bc" strokeWidth="0.4" opacity="0.4" />
            <line x1="330" y1="49" x2="330" y2="69" stroke="#b0b0bc" strokeWidth="0.4" opacity="0.4" />
          </svg>

          {/* ═══ ANIMATED SECTION MARKER ═══ */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              className="absolute top-0 h-full pointer-events-none"
              style={{ left: pos.x, width: pos.w }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              {/* Section label */}
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="absolute top-0 sm:top-1 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-3 py-0.5 rounded-sm whitespace-nowrap z-10"
              >
                {section.shortLabel}
              </motion.div>

              {/* Selection rectangle */}
              <div className="w-full h-full rounded-lg border-[1.5px] border-dashed border-gray-600/50" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
