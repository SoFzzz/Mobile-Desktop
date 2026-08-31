import { motion, AnimatePresence } from 'framer-motion';
import { getSectionForRow } from '../data/seats';

export default function SelectionSummary({ selectedSeats, onRemoveSeat, onClearAll }) {
  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  return (
    <motion.div
      layout
      className="w-full rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/50 p-4 sm:p-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <span className="text-lg">🎫</span>
          Your Selection
          {selectedSeats.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="ml-1 w-5 h-5 rounded-full bg-blue-500 text-[10px] flex items-center justify-center"
            >
              {selectedSeats.length}
            </motion.span>
          )}
        </h3>
        {selectedSeats.length > 0 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onClearAll}
            className="text-xs text-red-400 hover:text-red-300 transition-colors"
          >
            Clear all
          </motion.button>
        )}
      </div>

      {/* Empty state */}
      {selectedSeats.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-slate-500 text-center py-6"
        >
          Tap on a seat to select it
        </motion.p>
      )}

      {/* Selected seats list */}
      <AnimatePresence mode="popLayout">
        {selectedSeats.map((seat) => {
          const section = getSectionForRow(seat.row);
          return (
            <motion.div
              key={seat.id}
              layout
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, x: 20, height: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0"
            >
              <div className="flex items-center gap-3">
                {/* Seat badge */}
                <motion.div
                  whileHover={{ rotate: 10 }}
                  className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm"
                  style={{
                    backgroundColor: `${section.color}20`,
                    color: section.color,
                    border: `1px solid ${section.color}40`,
                  }}
                >
                  {seat.id}
                </motion.div>

                <div>
                  <p className="text-sm font-medium text-slate-200">
                    Row {seat.row}, Seat {seat.col}
                  </p>
                  <p className="text-xs text-slate-500">
                    {section.label} section •{' '}
                    {seat.status === 'premium' ? 'Premium' : 'Standard'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-emerald-400">
                  {`\$${seat.price}`}
                </span>
                <motion.button
                  whileHover={{ scale: 1.2, rotate: 90 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => onRemoveSeat(seat)}
                  className="w-6 h-6 rounded-full bg-slate-800 hover:bg-red-500/20 border border-slate-700 hover:border-red-500/40 flex items-center justify-center text-slate-400 hover:text-red-400 transition-all duration-200 text-xs"
                >
                  ✕
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Total and CTA */}
      <AnimatePresence>
        {selectedSeats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-4 pt-4 border-t border-slate-700/50"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-400">Total</span>
              <motion.span
                key={totalPrice}
                initial={{ scale: 1.3, color: '#34d399' }}
                animate={{ scale: 1, color: '#ffffff' }}
                className="text-xl font-bold"
              >
                {`\$${totalPrice}`}
              </motion.span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-blue-500/20 transition-all duration-300 uppercase tracking-wider"
            >
              Confirm Seats →
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
