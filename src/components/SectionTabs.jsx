import { motion } from 'framer-motion';

const TABS = [1, 2, 3];

export default function SectionTabs({ activeSection = 1, onSectionChange }) {
  return (
    <div className="flex items-center gap-4">
      <span className="hidden lg:block text-xs text-gray-400 uppercase tracking-widest font-semibold">
        Sections
      </span>

      <div className="flex items-center bg-gray-100 p-1 rounded-full">
        {TABS.map((tab) => {
          const isActive = activeSection === tab;
          return (
            <motion.button
              key={tab}
              type="button"
              onClick={() => onSectionChange?.(tab)}
              className={`
                relative px-7 py-2 text-sm font-semibold rounded-full
                transition-all duration-300 ease-out select-none
                focus:outline-none
                ${isActive
                  ? 'bg-gray-900 text-white shadow-md'
                  : 'bg-transparent text-gray-500 hover:text-gray-800'
                }
              `}
              whileTap={{ scale: 0.95 }}
              layout
            >
              {tab}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
