import { motion } from 'framer-motion';

export default function PromoCard({ onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="bg-gray-950 text-white rounded-2xl p-5 min-h-[250px] flex flex-col justify-between cursor-pointer"
    >
      {/* Top area */}
      <div className="flex items-start justify-between">
        {/* 3x3 lime grid icon */}
        <div className="grid grid-cols-3 gap-1 w-fit">
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-sm bg-[#c8e64a]"
            />
          ))}
        </div>

        {/* Top-right arrow */}
        <div className="text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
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
      <div>
        <h3 className="font-bold text-base text-white">3D Rendering</h3>
        <p className="text-sm text-gray-400 mt-1">
          Explore the cabin with 3D visualization and feel what awaits you on board.
        </p>
      </div>
    </motion.div>
  );
}
