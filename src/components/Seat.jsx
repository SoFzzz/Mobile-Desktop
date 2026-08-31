import { motion } from 'framer-motion';

export default function Seat({ seat, isSelected, onSelect }) {
  const isSelectable = seat.status !== 'occupied';

  const getClassName = () => {
    const base =
      'relative rounded-md sm:rounded-lg text-xs font-semibold transition-colors duration-150 focus:outline-none aspect-[4/3] w-full';

    if (isSelected) {
      return `${base} seat-3d-selected seat-selected-pulse text-white cursor-pointer`;
    }

    if (seat.status === 'occupied') {
      return `${base} seat-3d-occupied text-gray-400 cursor-not-allowed opacity-70`;
    }

    return `${base} seat-3d text-gray-500 cursor-pointer hover:opacity-80 active:scale-95`;
  };

  return (
    <motion.button
      onClick={() => isSelectable && onSelect(seat)}
      disabled={!isSelectable}
      className={getClassName()}
      whileHover={isSelectable ? { scale: 1.1, y: -2 } : {}}
      whileTap={isSelectable ? { scale: 0.92 } : {}}
      initial={false}
      animate={
        isSelected
          ? { scale: [1, 1.15, 1], y: [0, -3, 0] }
          : { scale: 1, y: 0 }
      }
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      aria-label={`Seat ${seat.id} — ${isSelected ? 'selected' : seat.status}`}
    >
      {isSelected && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 text-[10px] sm:text-[11px] font-bold text-white"
        >
          {seat.row}
        </motion.span>
      )}
    </motion.button>
  );
}
