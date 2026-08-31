import { motion } from 'framer-motion';

export default function FlightHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <button className="w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-700 transition-all duration-200">
          ←
        </button>
        <h1 className="text-sm font-bold uppercase tracking-widest text-slate-300">
          Select Your Seat
        </h1>
        <div className="w-9" /> {/* Spacer for centering */}
      </div>

      {/* Flight info card */}
      <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-700/40 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          {/* Departure */}
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-white">BOG</p>
            <p className="text-xs text-slate-500 mt-0.5">Bogotá</p>
            <p className="text-xs text-slate-400 font-medium mt-1">06:30</p>
          </div>

          {/* Flight line */}
          <div className="flex-1 mx-4 flex flex-col items-center">
            <p className="text-[10px] text-slate-500 mb-1.5">3h 45m</p>
            <div className="w-full flex items-center gap-1">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-600 to-slate-600" />
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="text-blue-400 text-base"
              >
                ✈
              </motion.div>
              <div className="h-px flex-1 bg-gradient-to-r from-slate-600 via-slate-600 to-transparent" />
            </div>
            <p className="text-[10px] text-blue-400 mt-1.5 font-semibold">AV 204 • Direct</p>
          </div>

          {/* Arrival */}
          <div className="text-center">
            <p className="text-2xl sm:text-3xl font-black text-white">MDE</p>
            <p className="text-xs text-slate-500 mt-0.5">Medellín</p>
            <p className="text-xs text-slate-400 font-medium mt-1">10:15</p>
          </div>
        </div>

        {/* Flight details */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-3 border-t border-slate-800">
          <span className="text-[10px] text-slate-500 bg-slate-800/80 px-2.5 py-1 rounded-full">
            Boeing 737-800
          </span>
          <span className="text-[10px] text-slate-500 bg-slate-800/80 px-2.5 py-1 rounded-full">
            Sep 15, 2026
          </span>
          <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full font-medium">
            On Time
          </span>
        </div>
      </div>
    </motion.div>
  );
}
