import { motion } from 'framer-motion';

const SECTIONS = [1, 2, 3];

export default function SectionTabs({ activeSection = 1, onSectionChange }) {
  return (
    <div className="flex items-center justify-between w-full">
      <span className="hidden lg:block text-xs text-gray-400 uppercase tracking-widest font-semibold">
        SECTIONS
      </span>

      <div className="flex items-center bg-gray-100 p-1 rounded-full">
        {SECTIONS.map((section) => {
          const isActive = activeSection === section;

          return (
            <button
              key={section}
              type="button"
              onClick={() => onSectionChange?.(section)}
              className="relative px-6 py-2 text-sm font-semibold rounded-full focus:outline-none transition-colors duration-200 select-none"
            >
              {isActive && (
                <motion.div
                  layoutId="section-pill"
                  className="absolute inset-0 bg-gray-900 rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors duration-200 ${
                  isActive ? 'text-white' : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {section}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
