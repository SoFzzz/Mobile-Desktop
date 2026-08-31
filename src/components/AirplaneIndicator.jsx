import { motion, AnimatePresence } from 'framer-motion';
import { SECTIONS } from '../data/seats';

const SECTION_POSITIONS = {
  1: { x: '10%', w: '22%' },
  2: { x: '35%', w: '28%' },
  3: { x: '65%', w: '24%' },
};

export default function AirplaneIndicator({ activeSection }) {
  const section = SECTIONS.find((s) => s.id === activeSection);
  const pos = SECTION_POSITIONS[activeSection];

  return (
    <div className="w-full">
      <div className="relative bg-gray-100 rounded-2xl py-6 sm:py-8 lg:py-10 px-4 sm:px-6 overflow-hidden">
        {/* Left-side icon buttons */}
        <div className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-10">
          {/* Diamond / overview button */}
          <button className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-500 hover:text-gray-800 hover:shadow-md transition-all duration-200">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="8" y="1" width="9.9" height="9.9" rx="1" transform="rotate(45 8 1)" />
            </svg>
          </button>
          {/* Cabin / 3D view button */}
          <button className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-700 hover:text-gray-900 hover:shadow-md transition-all duration-200">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
              <path d="M3,12 C3,12 4,7 8,7 C12,7 13,12 13,12 Z" />
              <circle cx="8" cy="5" r="2.5" />
            </svg>
          </button>
        </div>

        {/* Airplane SVG */}
        <div className="relative mx-auto max-w-xs sm:max-w-md lg:max-w-2xl pl-8 sm:pl-10 airplane-float">
          <svg
            viewBox="0 0 820 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            <defs>
              {/* Fuselage gradient */}
              <linearGradient id="fuselageGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8E8ED" />
                <stop offset="35%" stopColor="#E0E0E6" />
                <stop offset="58%" stopColor="#D6D6DE" />
                <stop offset="100%" stopColor="#C8C8D2" />
              </linearGradient>

              {/* Wing gradient */}
              <linearGradient id="wingGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#E0E0E8" />
                <stop offset="50%" stopColor="#D0D0DA" />
                <stop offset="100%" stopColor="#BCBCC8" />
              </linearGradient>

              {/* Tail gradient */}
              <linearGradient id="tailGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DDDDE5" />
                <stop offset="100%" stopColor="#C0C0CC" />
              </linearGradient>

              {/* Body highlight gradient */}
              <linearGradient id="highlightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.48" />
                <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>

              {/* Shadow filter */}
              <filter id="softShadow" x="-20%" y="-100%" width="140%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feColorMatrix
                  in="blur"
                  type="matrix"
                  values="
                    0 0 0 0 0.65
                    0 0 0 0 0.65
                    0 0 0 0 0.72
                    0 0 0 0.16 0
                  "
                />
              </filter>

              {/* Fuselage clip path */}
              <clipPath id="fuselageClip">
                <path
                  d="
                    M 58 44
                    C 36 44 20 49 13 55
                    C 8 59 8 62 13 66
                    C 20 72 36 76 58 76
                    L 718 76
                    C 737 76 750 72 759 66
                    L 772 60
                    L 759 54
                    C 750 48 737 44 718 44
                    Z
                  "
                />
              </clipPath>
            </defs>

            {/* ═══ AIRPLANE SHADOW ═══ */}
            <ellipse
              cx="410"
              cy="82"
              rx="320"
              ry="3.5"
              fill="#B0B0BC"
              opacity="0.35"
              filter="url(#softShadow)"
            />

            {/* ═══ MAIN WINGS ═══ */}

            {/* Top wing */}
            <path
              className="wing wing-top"
              d="
                M 315 47
                C 280 40 230 28 177 10
                C 169 7 164 7 160 9
                C 157 11 159 14 164 17
                L 232 48
                C 251 49 282 49 315 47
                Z
              "
              fill="url(#wingGradient)"
              opacity="0.92"
            />

            {/* Bottom wing */}
            <path
              className="wing wing-bottom"
              d="
                M 315 73
                C 280 80 230 92 177 110
                C 169 113 164 113 160 111
                C 157 109 159 106 164 103
                L 232 72
                C 251 71 282 71 315 73
                Z
              "
              fill="url(#wingGradient)"
              opacity="0.82"
            />

            {/* ═══ SUBTLE WING REFLECTIONS ═══ */}

            <path
              d="
                M 300 46
                C 263 38 225 28 182 14
                C 176 12 171 11 168 12
                L 232 46
                C 251 47 275 48 300 46
                Z
              "
              fill="#FFFFFF"
              opacity="0.28"
            />

            <path
              d="
                M 300 74
                C 263 82 225 92 182 106
                C 176 108 171 109 168 108
                L 232 74
                C 251 73 275 72 300 74
                Z
              "
              fill="#FFFFFF"
              opacity="0.12"
            />

            {/* ═══ REAR STABILIZERS ═══ */}

            {/* Top stabilizer */}
            <path
              d="
                M 665 47
                C 684 40 704 30 721 21
                C 727 18 732 16 735 18
                C 737 19 735 23 732 26
                L 713 45
                C 700 49 683 50 665 50
                Z
              "
              fill="url(#tailGradient)"
              opacity="0.88"
            />

            {/* Bottom stabilizer */}
            <path
              d="
                M 665 73
                C 684 80 704 90 721 99
                C 727 102 732 104 735 102
                C 737 101 735 97 732 94
                L 713 75
                C 700 71 683 70 665 70
                Z
              "
              fill="url(#tailGradient)"
              opacity="0.78"
            />

            {/* ═══ VERTICAL TAIL FIN ═══ */}
            <path
              d="
                M 680 45
                L 704 19
                C 708 14 713 11 719 11
                C 723 11 726 13 728 14
                L 719 42
                C 708 47 695 49 682 49
                Z
              "
              fill="url(#tailGradient)"
              opacity="0.92"
            />

            {/* ═══ MAIN FUSELAGE ═══ */}
            <g filter="url(#softShadow)">
              <path
                d="
                  M 58 44
                  C 36 44 20 49 13 55
                  C 8 59 8 62 13 66
                  C 20 72 36 76 58 76
                  L 718 76
                  C 737 76 750 72 759 66
                  L 772 60
                  L 759 54
                  C 750 48 737 44 718 44
                  Z
                "
                fill="url(#fuselageGradient)"
                stroke="#B8B8C4"
                strokeWidth="1"
              />

              {/* Upper highlight */}
              <path
                d="
                  M 58 44
                  C 36 44 20 49 13 55
                  C 25 50 41 48 61 48
                  L 718 48
                  C 736 48 748 51 759 56
                  L 761 55
                  C 751 48 737 44 718 44
                  Z
                "
                fill="#FFFFFF"
                opacity="0.46"
              />

              {/* Center highlight */}
              <path
                d="
                  M 59 54
                  L 719 54
                  C 737 54 749 56 760 60
                  C 748 57 735 56 718 56
                  L 59 56
                  C 40 56 25 58 15 61
                  C 26 57 41 54 59 54
                  Z
                "
                fill="#FFFFFF"
                opacity="0.32"
              />

              {/* Lower area */}
              <path
                d="
                  M 14 65
                  C 25 70 41 72 61 72
                  L 718 72
                  C 735 72 748 69 758 65
                  C 749 72 737 76 718 76
                  L 58 76
                  C 36 76 20 72 13 66
                  Z
                "
                fill="#B5B5C0"
                opacity="0.5"
              />
            </g>

            {/* ═══ NOSE ═══ */}
            <path
              d="
                M 58 44
                C 36 44 20 49 13 55
                C 8 59 8 62 13 66
                C 20 72 36 76 58 76
                C 49 71 44 66 44 60
                C 44 54 49 49 58 44
                Z
              "
              fill="#C8C8D2"
              opacity="0.65"
            />

            {/* ═══ NOSE LIGHT LINE ═══ */}
            <path
              d="
                M 58 48
                C 39 48 24 52 16 57
              "
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.4"
            />

            {/* ═══ WINDOWS ═══ */}
            <g opacity="1">
              {Array.from({ length: 43 }).map((_, i) => (
                <circle
                  key={i}
                  cx={68 + i * 14.8}
                  cy={60}
                  r="1.6"
                  fill="#A0A0AE"
                />
              ))}
            </g>
          </svg>

          {/* ═══ ANIMATED SECTION MARKER ═══ */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              className="absolute pointer-events-none"
              style={{
                left: pos.x,
                width: pos.w,
                top: '5%',
                height: '90%',
              }}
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
                className="absolute -top-1 sm:top-0 left-1/2 -translate-x-1/2 z-10"
              >
                <span className="bg-gray-900 text-white text-[7px] sm:text-[9px] lg:text-[11px] font-bold uppercase tracking-[0.15em] px-2 sm:px-3 lg:px-4 py-0.5 sm:py-1 rounded-full whitespace-nowrap">
                  {section.shortLabel}
                </span>
              </motion.div>

              {/* Selection rectangle */}
              <div className="w-full h-full rounded-xl border-[1.5px] sm:border-2 border-gray-500/40" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
