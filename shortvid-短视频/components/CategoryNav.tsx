import React from 'react';
import { CATEGORIES } from '../constants';

interface CategoryNavProps {
  activeCategory: string;
  onSelectCategory: (id: string) => void;
}

const CategoryNav: React.FC<CategoryNavProps> = ({ activeCategory, onSelectCategory }) => {
  return (
    <nav className="sticky top-20 z-40 py-2 backdrop-blur-md bg-black/20 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-14 overflow-x-auto no-scrollbar space-x-3">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`
                px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 border
                ${activeCategory === category.id
                  ? 'bg-gradient-to-r from-rose-600 to-purple-600 text-white border-transparent shadow-[0_0_15px_rgba(244,63,94,0.5)] scale-105'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white hover:border-white/30'}
              `}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default CategoryNav;