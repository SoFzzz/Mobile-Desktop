// Seat map data — a typical narrow-body aircraft (e.g. Boeing 737)
// Sections: FRONT (rows 1-10), MIDDLE (rows 11-20), BACK (rows 21-30)

export const SECTIONS = [
  { id: 'front', label: 'Front', rows: [1, 10], color: '#f59e0b' },
  { id: 'middle', label: 'Middle', rows: [11, 20], color: '#3b82f6' },
  { id: 'back', label: 'Back', rows: [21, 30], color: '#8b5cf6' },
];

export const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F'];

// Status: 'available' | 'occupied' | 'premium'
const generateSeats = () => {
  const seats = [];
  const occupiedSet = new Set();

  // Pre-generate ~30% random occupied seats
  for (let r = 1; r <= 30; r++) {
    for (const col of COLUMNS) {
      if (Math.random() < 0.3) {
        occupiedSet.add(`${r}${col}`);
      }
    }
  }

  for (let row = 1; row <= 30; row++) {
    for (const col of COLUMNS) {
      const id = `${row}${col}`;
      const isOccupied = occupiedSet.has(id);
      const isPremium = row <= 4;

      seats.push({
        id,
        row,
        col,
        status: isOccupied ? 'occupied' : isPremium ? 'premium' : 'available',
        price: isPremium ? 45 : row <= 10 ? 25 : row <= 20 ? 15 : 10,
      });
    }
  }

  return seats;
};

// Generate once and freeze — no backend needed
export const SEAT_DATA = generateSeats();

export const getSectionForRow = (row) => {
  return SECTIONS.find((s) => row >= s.rows[0] && row <= s.rows[1]);
};

export const TOTAL_ROWS = 30;
