// Seat map data — A320neo narrow-body aircraft
// 3 Sections: Business (rows 1-8), Premium (rows 9-20), Economy (rows 21-30)

export const SECTIONS = [
  {
    id: 1,
    label: 'Business Class',
    shortLabel: 'Business',
    rows: [1, 8],
    pricePerSeat: 480,
    color: '#c8e64a', // lime accent
  },
  {
    id: 2,
    label: 'Premium Economy',
    shortLabel: 'Premium',
    rows: [9, 20],
    pricePerSeat: 260,
    color: '#6c63ff', // purple/blue
  },
  {
    id: 3,
    label: 'Economy',
    shortLabel: 'Economy',
    rows: [21, 30],
    pricePerSeat: 120,
    color: '#6c63ff',
  },
];

export const COLUMNS = ['A', 'B', 'C', 'D', 'E', 'F'];

// Status: 'available' | 'occupied'
const generateSeats = () => {
  const seats = [];
  const occupiedSet = new Set();

  // Deterministic pseudo-random using a seed so layout is stable across renders
  const seededRandom = (seed) => {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
  };

  let seed = 42;
  for (let r = 1; r <= 30; r++) {
    for (const col of COLUMNS) {
      seed++;
      if (seededRandom(seed) < 0.3) {
        occupiedSet.add(`${r}${col}`);
      }
    }
  }

  for (let row = 1; row <= 30; row++) {
    const section = SECTIONS.find((s) => row >= s.rows[0] && row <= s.rows[1]);

    for (const col of COLUMNS) {
      const id = `${row}${col}`;
      const isOccupied = occupiedSet.has(id);

      seats.push({
        id,
        row,
        col,
        sectionId: section.id,
        status: isOccupied ? 'occupied' : 'available',
        price: section.pricePerSeat,
      });
    }
  }

  return seats;
};

// Generate once with deterministic seed — stable across re-renders
export const SEAT_DATA = generateSeats();

export const getSectionById = (id) => SECTIONS.find((s) => s.id === id);

export const getSectionForRow = (row) =>
  SECTIONS.find((s) => row >= s.rows[0] && row <= s.rows[1]);

export const getAvailableCount = (sectionId) =>
  SEAT_DATA.filter((s) => s.sectionId === sectionId && s.status === 'available').length;

export const TOTAL_ROWS = 30;
