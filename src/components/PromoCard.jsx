import { motion } from 'framer-motion';

export default function PromoCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      whileHover={{ scale: 1.02 }}
      className="bg-gray-950 text-white rounded-2xl p-6 min-h-[320px] w-full flex flex-col justify-between cursor-pointer"
    >
      {/* Top area */}
      <div className="flex items-start justify-between">
        {/* 3x3 lime grid icon */}
        <div className="w-14 h-14 rounded-xl bg-gray-800 flex items-center justify-center">
          <div className="grid grid-cols-3 gap-1.5">
            {[...Array(9)].map((_, i) => (
              <div
                key={i}
                className="w-2.5 h-2.5 rounded-sm"
                style={{ backgroundColor: '#c8e64a' }}
              />
            ))}
          </div>
        </div>

        {/* Top-right arrow */}
        <div className="text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>

      {/* Bottom area */}
      <div className="mt-6">
        <h3 className="font-bold text-lg text-white">3D Rendering</h3>
        <p className="text-sm text-gray-400 mt-2 leading-relaxed">
          Explore the cabin with 3D visualization and feel what awaits you on board.
        </p>
      </div>
    </motion.div>
  );
}
