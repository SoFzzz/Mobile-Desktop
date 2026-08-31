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
          {/* Mobile: dark bg, Desktop: light bg */}
          <div className="bg-gray-900 lg:bg-white lg:border-t lg:border-gray-200 px-4 sm:px-6 lg:px-8 py-4 lg:py-3 safe-area-bottom">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              {/* Selected seat chips */}
              <div className="flex flex-wrap items-center gap-2 flex-1">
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
                      className="flex items-center gap-1.5 bg-[#c8e64a] hover:bg-[#d4f050] text-gray-900 text-sm font-semibold pl-3 pr-2 py-1.5 rounded-full transition-colors duration-150"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span>{seat.id}</span>
                      <span className="text-gray-700 text-xs font-bold">×</span>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>

              {/* Total + Confirm */}
              <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-between sm:justify-end">
                {/* Total price */}
                <div className="text-left sm:text-right">
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 lg:text-gray-500 font-medium">
                    Total
                  </p>
                  <motion.p
                    key={totalPrice}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    className="text-xl sm:text-2xl font-black text-white lg:text-gray-900"
                  >
                    ${totalPrice.toLocaleString()}
                  </motion.p>
                </div>

                {/* Confirm button */}
                <motion.button
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-[#c8e64a] hover:bg-[#d4f050] text-gray-900 font-bold text-sm px-6 py-3 rounded-full shadow-lg shadow-[#c8e64a]/20 transition-all duration-200 whitespace-nowrap"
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
