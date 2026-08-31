import { motion, AnimatePresence } from 'framer-motion';

export default function SelectionSummary({ selectedSeats, onRemoveSeat }) {
  const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);

  return (
    <AnimatePresence>
      {selectedSeats.length > 0 && (
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="fixed bottom-0 left-0 right-0 z-50"
        >
          <div className="bg-gray-900 lg:bg-white lg:border-t lg:border-gray-200 px-3 sm:px-6 lg:px-8 py-3 lg:py-3 safe-area-bottom">
            <div className="max-w-5xl mx-auto flex items-center gap-3">
              {/* Selected seat chips */}
              <div className="flex flex-wrap items-center gap-1.5 flex-1 min-w-0">
                <AnimatePresence mode="popLayout">
                  {selectedSeats.map((seat) => (
                    <motion.button
                      key={seat.id}
                      layout
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                      onClick={() => onRemoveSeat(seat)}
                      className="flex items-center gap-1 bg-gray-800 lg:bg-gray-200 hover:bg-gray-700 lg:hover:bg-gray-300 text-white lg:text-gray-800 text-xs sm:text-sm font-semibold pl-2 sm:pl-3 pr-1.5 sm:pr-2 py-1 sm:py-1.5 rounded-full transition-colors duration-150 shrink-0"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>{seat.id}</span>
                      <span className="text-gray-400 lg:text-gray-500 text-[10px] sm:text-xs font-bold">×</span>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>

              {/* Total + Confirm */}
              <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-400 lg:text-gray-500 font-medium">
                    Total
                  </p>
                  <motion.p
                    key={totalPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-lg sm:text-2xl font-black text-white lg:text-gray-900"
                  >
                    ${totalPrice.toLocaleString()}
                  </motion.p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#c8e64a] hover:bg-[#d4f050] text-gray-900 font-bold text-xs sm:text-sm px-4 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-lg shadow-[#c8e64a]/20 transition-all duration-200 whitespace-nowrap"
                >
                  Confirmar ({selectedSeats.length})
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
