import React from 'react';
import { Search } from 'lucide-react';
import { SubjectCategory } from '../types';
import { CATEGORIES } from '../constants';

interface FilterBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: SubjectCategory;
  setSelectedCategory: (category: SubjectCategory) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <div className="w-full max-w-5xl mx-auto mb-12 space-y-6">
      {/* Search Input */}
      <div className="relative w-full max-w-lg mx-auto">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث عن اسم المدرس أو المادة..."
          className="w-full py-4 pr-12 pl-6 rounded-2xl border-2 border-slate-100 bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all duration-300 shadow-sm text-slate-700 placeholder:text-slate-400"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
          <Search size={24} />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap justify-center gap-2 md:gap-3">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-xl text-sm md:text-base font-medium transition-all duration-300 transform active:scale-95 ${
              selectedCategory === category
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-300 hover:bg-blue-50'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};
