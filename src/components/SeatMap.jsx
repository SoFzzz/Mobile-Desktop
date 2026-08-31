import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Seat from './Seat';
import { COLUMNS, getSectionById, getAvailableCount } from '../data/seats';

export default function SeatMap({ seats, selectedSeats, onSelectSeat, activeSection }) {
  const scrollRef = useRef(null);
  const rowRefs = useRef({});

  const section = getSectionById(activeSection);
  const sectionSeats = seats.filter((s) => s.sectionId === activeSection);
  const availableCount = getAvailableCount(activeSection);

  // Get unique row numbers for this section
  const rowNumbers = [];
  for (let r = section.rows[0]; r <= section.rows[1]; r++) {
    rowNumbers.push(r);
  }

  // Group seats by row
  const rowsData = rowNumbers.map((rowNum) =>
    sectionSeats.filter((s) => s.row === rowNum)
  );

  // Auto-scroll to last selected seat in this section
  useEffect(() => {
    if (selectedSeats.length > 0) {
      const lastSelected = selectedSeats[selectedSeats.length - 1];
      if (lastSelected.sectionId === activeSection) {
        const ref = rowRefs.current[lastSelected.row];
        if (ref) {
          ref.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
    }
  }, [selectedSeats, activeSection]);

  return (
    <div className="w-full">
      {/* Section info header */}
      <div className="flex items-baseline justify-between mb-4 px-1">
        <h3 className="text-sm sm:text-base font-bold text-gray-900">
          {/* Mobile: short format */}
          <span className="lg:hidden">
            {section.shortLabel} · Sec {section.id}
          </span>
          {/* Desktop: full format */}
          <span className="hidden lg:inline">
            Section {section.id} ({section.label})
          </span>
        </h3>
        <p className="text-xs text-gray-400 italic">
          {availableCount} libres · ${section.pricePerSeat} / asiento
        </p>
      </div>

      {/* Column headers */}
      <div className="flex items-center justify-center gap-[6px] sm:gap-2 mb-2">
        {COLUMNS.slice(0, 3).map((col) => (
          <div
            key={col}
            className="w-[38px] sm:w-[42px] text-center text-xs font-semibold text-gray-400"
          >
            {col}
          </div>
        ))}
        {/* Aisle spacer with row number header */}
        <div className="w-7 sm:w-9" />
        {COLUMNS.slice(3).map((col) => (
          <div
            key={col}
            className="w-[38px] sm:w-[42px] text-center text-xs font-semibold text-gray-400"
          >
            {col}
          </div>
        ))}
      </div>

      {/* Seat rows */}
      <div ref={scrollRef} className="space-y-[6px] sm:space-y-2">
        {rowsData.map((rowSeats, idx) => {
          const rowNum = rowNumbers[idx];
          const leftSeats = rowSeats.filter((s) =>
            ['A', 'B', 'C'].includes(s.col)
          );
          const rightSeats = rowSeats.filter((s) =>
            ['D', 'E', 'F'].includes(s.col)
          );

          return (
            <motion.div
              key={rowNum}
              ref={(el) => (rowRefs.current[rowNum] = el)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03, duration: 0.25 }}
              className="flex items-center justify-center gap-[6px] sm:gap-2"
            >
              {/* Left seats (A, B, C) */}
              {leftSeats.map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={selectedSeats.some((s) => s.id === seat.id)}
                  onSelect={onSelectSeat}
                  sectionColor={section.color}
                />
              ))}

              {/* Aisle with row number */}
              <div className="w-7 sm:w-9 flex items-center justify-center">
                <span className="text-[10px] sm:text-xs text-gray-400 font-mono">
                  {rowNum}
                </span>
              </div>

              {/* Right seats (D, E, F) */}
              {rightSeats.map((seat) => (
                <Seat
                  key={seat.id}
                  seat={seat}
                  isSelected={selectedSeats.some((s) => s.id === seat.id)}
                  onSelect={onSelectSeat}
                  sectionColor={section.color}
                />
              ))}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
