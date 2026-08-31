const legendItems = [
  { label: 'Disponible', dotColor: 'bg-gray-300' },
  { label: 'Ocupado', dotColor: 'bg-gray-500' },
  { label: 'Tu selección', dotColor: 'bg-blue-500' },
];

export default function SeatLegend() {
  return (
    <div className="flex items-center justify-center gap-5 text-xs text-gray-500">
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${item.dotColor}`} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
