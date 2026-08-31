export default function SeatLegend() {
  const items = [
    { color: 'bg-slate-700/60', border: 'border-slate-600', label: 'Available' },
    { color: 'bg-amber-500/15', border: 'border-amber-500/40', label: 'Premium', icon: '⭐' },
    { color: 'bg-blue-500', border: 'border-blue-400', label: 'Selected' },
    { color: 'bg-slate-800/40', border: 'border-slate-700/40', label: 'Occupied', x: true },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-400">
      {items.map((item) => (
        <div key={item.label} className="flex items-center gap-1.5">
          <div
            className={`w-5 h-5 rounded-md border ${item.color} ${item.border} flex items-center justify-center relative`}
          >
            {item.x && <span className="text-slate-600 text-[10px]">×</span>}
            {item.icon && <span className="absolute -top-1 -right-1 text-[6px]">{item.icon}</span>}
          </div>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
