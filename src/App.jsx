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
        // Deselect — toggle off
        return prev.filter((s) => s.id !== seat.id);
      }
      if (prev.length >= MAX_SEATS) {
        // Replace oldest
        return [...prev.slice(1), seat];
      }
      return [...prev, seat];
    });
  }, []);

  const handleRemoveSeat = useCallback((seat) => {
    setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id));
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* ═══════════════════════════════════════════ */}
      {/* ── MOBILE LAYOUT (< lg) ──                 */}
      {/* ═══════════════════════════════════════════ */}
      <div className="lg:hidden flex flex-col min-h-screen pb-24">
        {/* Header */}
        <div className="px-4 pt-4 pb-3">
          <FlightHeader />
        </div>

        {/* Airplane indicator */}
        <div className="px-4 mb-4">
          <AirplaneIndicator activeSection={activeSection} />
        </div>

        {/* Section tabs (centered) */}
        <div className="px-4 mb-5 flex justify-center">
          <SectionTabs
            activeSection={activeSection}
            onSectionChange={setActiveSection}
          />
        </div>

        {/* Seat map (scrollable, left-aligned) */}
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
      {/* ── DESKTOP LAYOUT (≥ lg) ──                */}
      {/* ═══════════════════════════════════════════ */}
      <div className="hidden lg:block min-h-screen pb-28">
        <div className="max-w-6xl mx-auto px-8 py-6">
          {/* Header */}
          <FlightHeader />

          {/* Airplane indicator — full width */}
          <div className="mt-6">
            <AirplaneIndicator activeSection={activeSection} />
          </div>

          {/* Section tabs (LEFT) + Legend (RIGHT) — with spacing */}
          <div className="mt-6 flex items-center justify-between">
            <SectionTabs
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
            <SeatLegend />
          </div>

          {/* Two-column layout: PromoCard (left) + Seat grid (right) */}
          <div className="mt-6 flex gap-6 items-start">
            {/* Left: Promo card — wider and taller */}
            <div className="w-56 xl:w-60 flex-shrink-0">
              <PromoCard />
            </div>

            {/* Right: Seat grid — LEFT aligned, in a light container */}
            <div className="flex-1 bg-gray-50/80 rounded-2xl p-6">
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
