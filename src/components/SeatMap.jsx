import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Seat from './Seat';
import { COLUMNS, SECTIONS, getSectionForRow } from '../data/seats';

export default function SeatMap({ seats, selectedSeats, onSelectSeat }) {
  const rowRefs = useRef({});

  // Group seats by row
  const rows = [];
  for (let r = 1; r <= 30; r++) {
    rows.push(seats.filter((s) => s.row === r));
  }

  // Auto-scroll to newly selected seat
  useEffect(() => {
    if (selectedSeats.length > 0) {
      const lastSelected = selectedSeats[selectedSeats.length - 1];
      const ref = rowRefs.current[lastSelected.row];
      if (ref) {
        ref.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedSeats]);

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Column headers */}
      <div className="flex items-center justify-center gap-1 mb-3 sticky top-0 z-10 bg-slate-950/90 backdrop-blur-sm py-2">
        <div className="w-9 sm:w-10" /> {/* spacer for row number */}
        {COLUMNS.slice(0, 3).map((col) => (
          <div
            key={col}
            className="w-9 sm:w-10 text-center text-xs font-bold text-slate-400"
          >
            {col}
          </div>
        ))}
        <div className="w-6 sm:w-8" /> {/* aisle */}
        {COLUMNS.slice(3).map((col) => (
          <div
            key={col}
            className="w-9 sm:w-10 text-center text-xs font-bold text-slate-400"
          >
            {col}
          </div>
        ))}
        <div className="w-9 sm:w-10" /> {/* spacer */}
      </div>

      {/* Seat rows */}
      <div className="space-y-1.5">
        {rows.map((rowSeats, idx) => {
          const rowNum = idx + 1;
          const section = getSectionForRow(rowNum);
          const isFirstOfSection = section.rows[0] === rowNum;
          const leftSeats = rowSeats.filter((s) => ['A', 'B', 'C'].includes(s.col));
          const rightSeats = rowSeats.filter((s) => ['D', 'E', 'F'].includes(s.col));

          return (
            <div key={rowNum}>
              {/* Section divider */}
              {isFirstOfSection && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 mb-3 mt-4 first:mt-0"
                >
                  <div
                    className="h-px flex-1"
                    style={{ backgroundColor: `${section.color}40` }}
                  />
                  <span
                    className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                    style={{
                      color: section.color,
                      backgroundColor: `${section.color}15`,
                    }}
                  >
                    {section.label}
                  </span>
                  <div
                    className="h-px flex-1"
                    style={{ backgroundColor: `${section.color}40` }}
                  />
                </motion.div>
              )}

              {/* Row */}
              <motion.div
                ref={(el) => (rowRefs.current[rowNum] = el)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.02, duration: 0.3 }}
                className="flex items-center justify-center gap-1"
              >
                {/* Row number left */}
                <div className="w-9 sm:w-10 text-right text-xs text-slate-500 font-mono pr-1">
                  {rowNum}
                </div>

                {/* Left seats (A, B, C) */}
                {leftSeats.map((seat) => (
                  <Seat
                    key={seat.id}
                    seat={seat}
                    isSelected={selectedSeats.some((s) => s.id === seat.id)}
                    onSelect={onSelectSeat}
                  />
                ))}

                {/* Aisle */}
                <div className="w-6 sm:w-8 flex items-center justify-center">
                  <div className="w-px h-6 bg-slate-700/50" />
                </div>

                {/* Right seats (D, E, F) */}
                {rightSeats.map((seat) => (
                  <Seat
                    key={seat.id}
                    seat={seat}
                    isSelected={selectedSeats.some((s) => s.id === seat.id)}
                    onSelect={onSelectSeat}
                  />
                ))}

                {/* Row number right */}
                <div className="w-9 sm:w-10 text-left text-xs text-slate-500 font-mono pl-1">
                  {rowNum}
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Fuselage end marker */}
      <div className="flex items-center justify-center mt-6 mb-2">
        <div className="h-px w-20 bg-slate-700" />
        <span className="text-xs text-slate-500 mx-3 uppercase tracking-wider">Tail</span>
        <div className="h-px w-20 bg-slate-700" />
      </div>
    </div>
  );
}
