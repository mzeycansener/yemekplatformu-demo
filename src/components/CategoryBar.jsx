import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { categories } from '../data';

const CategoryBar = ({ appType }) => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      if (direction === 'left') {
        current.scrollBy({ left: -200, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: 200, behavior: 'smooth' });
      }
    }
  };

  const filteredCategories = categories.filter(cat => cat.type === appType);

  if (filteredCategories.length === 0) return null;

  return (
    <div className="fluid-container py-4 relative group">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900">Kategoriler</h2>
        <div className="flex gap-2">
          <button 
            onClick={() => scroll('left')}
            className="p-1.5 rounded bg-white border border-gray-200 text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button 
            onClick={() => scroll('right')}
            className="p-1.5 rounded bg-white border border-gray-200 text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="grid grid-cols-4 gap-2 sm:flex sm:overflow-x-auto sm:gap-3 sm:pb-2 sm:scrollbar-hide px-2 sm:mx-0 sm:px-0"
      >
        {filteredCategories.map((cat) => (
          <div 
            key={cat.id}
            className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2 sm:min-w-max p-2 sm:px-4 sm:py-2.5 bg-white rounded-xl border border-gray-100 hover:border-primary cursor-pointer transition-colors shadow-sm sm:shadow-none"
          >
            <span className="text-2xl sm:text-lg">{cat.icon}</span>
            <span className="text-[10px] sm:text-sm font-semibold text-gray-800 text-center leading-tight">{cat.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;
