import { useState, useCallback, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SEAT_DATA } from './data/seats';
import FlightHeader from './components/FlightHeader';
import AirplaneIndicator from './components/AirplaneIndicator';
import SectionTabs from './components/SectionTabs';
import SeatLegend from './components/SeatLegend';
import SeatMap from './components/SeatMap';
import SelectionSummary from './components/SelectionSummary';
import PromoCard from './components/PromoCard';

const MAX_SEATS = 4;

export default function App() {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [activeSection, setActiveSection] = useState(1);
  const seats = useMemo(() => SEAT_DATA, []);

  const handleSelectSeat = useCallback((seat) => {
    setSelectedSeats((prev) => {
      const exists = prev.find((s) => s.id === seat.id);
      if (exists) {
        return prev.filter((s) => s.id !== seat.id);
      }
      if (prev.length >= MAX_SEATS) {
        return [...prev.slice(1), seat];
      }
      return [...prev, seat];
    });
  }, []);

  const handleRemoveSeat = useCallback((seat) => {
    setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id));
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* ═══════════════════════════════════════════ */}
      {/* ── MOBILE LAYOUT (< lg) ── */}
      {/* ═══════════════════════════════════════════ */}
      <div className="lg:hidden flex flex-col min-h-screen pb-28">
        {/* Header */}
        <div className="px-4 pt-4 pb-3">
          <FlightHeader />
        </div>

        {/* Airplane indicator */}
        <div className="px-4 mb-3">
          <AirplaneIndicator activeSection={activeSection} />
        </div>

        {/* Section tabs (centered) */}
        <div className="px-4 mb-4 flex justify-center">
          <SectionTabs
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />
        </div>

        {/* Seat map (scrollable) */}
        <div className="flex-1 px-4 overflow-y-auto hide-scrollbar">
          <AnimatePresence mode="wait">
            <SeatMap
              key={activeSection}
              seats={seats}
              selectedSeats={selectedSeats}
              onSelectSeat={handleSelectSeat}
              activeSection={activeSection}
            />
          </AnimatePresence>
        </div>

        {/* Bottom bar */}
        <SelectionSummary
          selectedSeats={selectedSeats}
          onRemoveSeat={handleRemoveSeat}
        />
      </div>

      {/* ═══════════════════════════════════════════ */}
      {/* ── DESKTOP LAYOUT (≥ lg) ── */}
      {/* ═══════════════════════════════════════════ */}
      <div className="hidden lg:block min-h-screen pb-24">
        <div className="max-w-6xl mx-auto px-8 py-6">
          {/* Header */}
          <FlightHeader />

          {/* Airplane indicator — full width */}
          <div className="mt-6">
            <AirplaneIndicator activeSection={activeSection} />
          </div>

          {/* Section tabs + Legend row */}
          <div className="mt-5 flex items-center justify-between">
            <SectionTabs
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
            <SeatLegend />
          </div>

          {/* Two-column: Promo card + Seat map */}
          <div className="mt-6 flex gap-6">
            {/* Left: Promo card */}
            <div className="w-52 flex-shrink-0">
              <PromoCard />
            </div>

            {/* Right: Seat grid */}
            <div className="flex-1 bg-gray-50/50 rounded-2xl p-6">
              <AnimatePresence mode="wait">
                <SeatMap
                  key={activeSection}
                  seats={seats}
                  selectedSeats={selectedSeats}
                  onSelectSeat={handleSelectSeat}
                  activeSection={activeSection}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <SelectionSummary
          selectedSeats={selectedSeats}
          onRemoveSeat={handleRemoveSeat}
        />
      </div>
    </div>
  );
}
