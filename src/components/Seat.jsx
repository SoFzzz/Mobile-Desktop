import { motion } from 'framer-motion';

const statusConfig = {
  available: {
    bg: 'bg-slate-700/60',
    hoverBg: 'hover:bg-blue-500/30',
    border: 'border-slate-600',
    cursor: 'cursor-pointer',
    text: 'text-slate-300',
  },
  premium: {
    bg: 'bg-amber-500/15',
    hoverBg: 'hover:bg-amber-500/30',
    border: 'border-amber-500/40',
    cursor: 'cursor-pointer',
    text: 'text-amber-300',
  },
  occupied: {
    bg: 'bg-slate-800/40',
    hoverBg: '',
    border: 'border-slate-700/40',
    cursor: 'cursor-not-allowed',
    text: 'text-slate-600',
  },
  selected: {
    bg: 'bg-blue-500',
    hoverBg: 'hover:bg-blue-400',
    border: 'border-blue-400',
    cursor: 'cursor-pointer',
    text: 'text-white',
  },
};

export default function Seat({ seat, isSelected, onSelect }) {
  const isSelectable = seat.status !== 'occupied';
  const config = isSelected ? statusConfig.selected : statusConfig[seat.status];

  return (
    <motion.button
      onClick={() => isSelectable && onSelect(seat)}
      disabled={!isSelectable}
      className={`
        relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg border text-xs font-semibold
        transition-colors duration-200
        ${config.bg} ${config.hoverBg} ${config.border} ${config.cursor} ${config.text}
        ${isSelected ? 'seat-selected' : ''}
        focus:outline-none focus:ring-2 focus:ring-blue-400/50
      `}
      whileHover={isSelectable ? { scale: 1.15 } : {}}
      whileTap={isSelectable ? { scale: 0.9 } : {}}
      layout
      initial={false}
      animate={
        isSelected
          ? { scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] }
          : { scale: 1, rotate: 0 }
      }
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      aria-label={`Seat ${seat.id} — ${seat.status}${isSelected ? ' (selected)' : ''}`}
    >
      {/* Seat label */}
      <span className="relative z-10">{seat.col}</span>

      {/* Occupied X indicator */}
      {seat.status === 'occupied' && (
        <span className="absolute inset-0 flex items-center justify-center text-slate-600/60 text-lg font-bold">
          ×
        </span>
      )}

      {/* Selected checkmark */}
      {isSelected && (
        <motion.span
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-[8px] text-white z-20 shadow-lg"
        >
          ✓
        </motion.span>
      )}

      {/* Premium star */}
      {seat.status === 'premium' && !isSelected && (
        <span className="absolute -top-1 -right-1 text-[8px]">⭐</span>
      )}
    </motion.button>
  );
}
