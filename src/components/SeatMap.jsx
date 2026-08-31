import { motion } from 'framer-motion';
import Seat from './Seat';
import { COLUMNS, getSectionById, getAvailableCount } from '../data/seats';

const TOP_POSITIONS = ['A', 'B', 'C'];
const BOTTOM_POSITIONS = ['D', 'E', 'F'];

export default function SeatMap({ seats, selectedSeats, onSelectSeat, activeSection }) {
  const section = getSectionById(activeSection);
  const sectionSeats = seats.filter((s) => s.sectionId === activeSection);
  const availableCount = getAvailableCount(activeSection);

  const colNumbers = [];
  for (let r = section.rows[0]; r <= section.rows[1]; r++) {
    colNumbers.push(r);
  }

  const getSeat = (position, rowNum) =>
    sectionSeats.find((s) => s.col === position && s.row === rowNum);

  // Number of columns for grid template
  const numCols = colNumbers.length;

  return (
    <div className="w-full max-w-full">
      {/* Section info header */}
      <div className="flex items-baseline justify-between mb-4 gap-2 flex-wrap">
        <h3 className="text-sm sm:text-base font-bold text-gray-900 min-w-0 truncate">
          <span className="lg:hidden">
            {section.shortLabel} · Sec {section.id}
          </span>
          <span className="hidden lg:inline">
            Section {section.id} ({section.label})
          </span>
        </h3>
        <p className="text-[10px] sm:text-xs text-gray-400 italic">
          {availableCount} libres · ${section.pricePerSeat}
        </p>
      </div>

      {/* Seat grid — responsive CSS grid */}
      <div className="w-full">
        {/* Column numbers header */}
        <div
          className="grid gap-1 sm:gap-1.5 mb-1.5 sm:mb-2"
          style={{
            gridTemplateColumns: `28px repeat(${numCols}, 1fr)`,
          }}
        >
          {/* Empty cell for row label column */}
          <div />
          {colNumbers.map((num) => (
            <div
              key={num}
              className="text-center text-[10px] sm:text-xs font-medium text-gray-400"
            >
              {num}
            </div>
          ))}
        </div>

        {/* Top group: rows A, B, C */}
        {TOP_POSITIONS.map((pos, posIdx) => (
          <motion.div
            key={pos}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: posIdx * 0.05, duration: 0.25 }}
            className="grid gap-1 sm:gap-1.5 mb-1 sm:mb-1.5"
            style={{
              gridTemplateColumns: `28px repeat(${numCols}, 1fr)`,
            }}
          >
            {/* Row label */}
            <div className="flex items-center justify-end pr-1 text-[10px] sm:text-xs font-semibold text-gray-400">
              {pos}
            </div>

            {/* Seats */}
            {colNumbers.map((rowNum) => {
              const seat = getSeat(pos, rowNum);
              if (!seat) return <div key={rowNum} />;
              return (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={selectedSeats.some((s) => s.id === seat.id)}
                  onSelect={onSelectSeat}
                />
              );
            })}
          </motion.div>
        ))}

        {/* Aisle gap */}
        <div className="h-2 sm:h-3" />

        {/* Bottom group: rows D, E, F */}
        {BOTTOM_POSITIONS.map((pos, posIdx) => (
          <motion.div
            key={pos}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: (posIdx + 3) * 0.05, duration: 0.25 }}
            className="grid gap-1 sm:gap-1.5 mb-1 sm:mb-1.5"
            style={{
              gridTemplateColumns: `28px repeat(${numCols}, 1fr)`,
            }}
          >
            {/* Row label */}
            <div className="flex items-center justify-end pr-1 text-[10px] sm:text-xs font-semibold text-gray-400">
              {pos}
            </div>

            {/* Seats */}
            {colNumbers.map((rowNum) => {
              const seat = getSeat(pos, rowNum);
              if (!seat) return <div key={rowNum} />;
              return (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={selectedSeats.some((s) => s.id === seat.id)}
                  onSelect={onSelectSeat}
                />
              );
            })}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
