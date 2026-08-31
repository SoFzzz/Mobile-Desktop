import { motion } from 'framer-motion';

export default function FlightHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-full"
    >
      {/* ── Mobile Layout (< lg) ── */}
      <div className="flex lg:hidden items-center justify-between w-full">
        {/* Back button */}
        <button
          type="button"
          aria-label="Volver"
          className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-gray-50 transition-colors flex-shrink-0"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
        </button>

        {/* Centered Title & Subtitle */}
        <div className="text-center px-2">
          <h1 className="text-lg font-bold text-gray-900 leading-tight">
            Choose Seats
          </h1>
          <p className="text-xs text-gray-400 font-medium mt-0.5">
            BOG → MDE · 12 SEP
          </p>
        </div>

        {/* User Avatar */}
        <div className="w-10 h-10 rounded-full bg-amber-200 text-amber-800 font-semibold text-sm flex items-center justify-center flex-shrink-0">
          JR
        </div>
      </div>

      {/* ── Desktop Layout (lg+) ── */}
      <div className="hidden lg:flex items-center justify-between w-full">
        {/* Title & Subtitle */}
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">
            Choose Seats
          </h1>
          <p className="text-sm text-gray-400 font-medium mt-1">
            BOG → MDE · A320NEO · 12 SEP
          </p>
        </div>

        {/* Status Badge + Avatar */}
        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Check-in abierto</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-amber-200 text-amber-800 font-semibold text-sm flex items-center justify-center">
            JR
          </div>
        </div>
      </div>
    </motion.div>
  );
}
