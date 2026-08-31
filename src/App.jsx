import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SEAT_DATA } from './data/seats';
import FlightHeader from './components/FlightHeader';
import AirplaneIndicator from './components/AirplaneIndicator';
import SeatLegend from './components/SeatLegend';
import SeatMap from './components/SeatMap';
import SelectionSummary from './components/SelectionSummary';

const MAX_SEATS = 4;

export default function App() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const seats = useMemo(() => SEAT_DATA, []);

  const handleSelectSeat = useCallback(
    (seat) => {
      setSelectedSeats((prev) => {
        const exists = prev.find((s) => s.id === seat.id);
        if (exists) {
          // Deselect
          return prev.filter((s) => s.id !== seat.id);
        }
        if (prev.length >= MAX_SEATS) {
          // Replace oldest
          return [...prev.slice(1), seat];
        }
        return [...prev, seat];
      });
    },
    []
  );

  const handleRemoveSeat = useCallback((seat) => {
    setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id));
  }, []);

  const handleClearAll = useCallback(() => {
    setSelectedSeats([]);
  }, []);

  // The last selected seat drives the airplane indicator
  const lastSelected =
    selectedSeats.length > 0 ? selectedSeats[selectedSeats.length - 1] : null;

  return (
    <div className="min-h-screen bg-slate-950">
      {/* ── MOBILE LAYOUT (single column, stacked) ── */}
      <div className="lg:hidden flex flex-col min-h-screen">
        {/* Fixed top section */}
        <div className="sticky top-0 z-30 bg-slate-950/95 backdrop-blur-lg border-b border-slate-800/50 px-4 pt-4 pb-3 space-y-4">
          <FlightHeader />
          <AirplaneIndicator selectedSeat={lastSelected} />
          <SeatLegend />
        </div>

        {/* Scrollable seat map */}
        <div className="flex-1 overflow-y-auto px-4 py-4 hide-scrollbar">
          <SeatMap
            seats={seats}
            selectedSeats={selectedSeats}
            onSelectSeat={handleSelectSeat}
          />
        </div>

        {/* Bottom summary panel (slides up when seats are selected) */}
        <AnimatePresence>
          {selectedSeats.length > 0 && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="sticky bottom-0 z-30 px-4 pb-4 pt-2 bg-slate-950/95 backdrop-blur-lg border-t border-slate-800/50"
            >
              <SelectionSummary
                selectedSeats={selectedSeats}
                onRemoveSeat={handleRemoveSeat}
                onClearAll={handleClearAll}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── DESKTOP LAYOUT (two columns, side by side) ── */}
      <div className="hidden lg:flex min-h-screen">
        {/* Left panel — Flight info + Airplane + Summary */}
        <div className="w-[420px] xl:w-[480px] flex-shrink-0 border-r border-slate-800/50 bg-slate-900/30 flex flex-col">
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            <FlightHeader />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <AirplaneIndicator selectedSeat={lastSelected} />
            </motion.div>

            <SeatLegend />

            <SelectionSummary
              selectedSeats={selectedSeats}
              onRemoveSeat={handleRemoveSeat}
              onClearAll={handleClearAll}
            />
          </div>

          {/* Confirm button pinned at bottom on desktop */}
          <AnimatePresence>
            {selectedSeats.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="px-6 py-4 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur"
              >
                <p className="text-center text-xs text-slate-500 mb-2">
                  {selectedSeats.length} seat{selectedSeats.length > 1 ? 's' : ''} selected
                  {' • '}
                  Max {MAX_SEATS} seats
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right panel — Seat map */}
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <div className="max-w-lg mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-lg font-bold text-white mb-6 text-center"
            >
              Choose your seats
            </motion.h2>
            <SeatMap
              seats={seats}
              selectedSeats={selectedSeats}
              onSelectSeat={handleSelectSeat}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
