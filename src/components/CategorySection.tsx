import React from 'react';
import { ArrowRight, ChevronRight, Layers } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/products';
import { ProductCategory } from '../types';
import { useCart } from '../context/CartContext';

interface CategorySectionProps {
  showTitle?: boolean;
  isStandalonePage?: boolean;
}

export const CategorySection: React.FC<CategorySectionProps> = ({
  showTitle = true,
  isStandalonePage = false,
}) => {
  const { navigateToShopWithCategory, selectedCategory } = useCart();

  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isStandalonePage ? 'py-8' : 'py-12'}`}>
      {/* Section Header */}
      {showTitle && (
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#4F7A0B] mb-1">
              <Layers className="w-3.5 h-3.5" />
              <span>Browse Categories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#354B00] tracking-tight">
              Shop by Fresh Department
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Carefully curated sections for your daily cooking and nutrition needs.
            </p>
          </div>

          {!isStandalonePage && (
            <button
              id="view-all-categories-btn"
              onClick={() => navigateToShopWithCategory('all')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4F7A0B] hover:text-[#354B00] transition-colors group self-start sm:self-auto cursor-pointer"
            >
              <span>Explore full catalog</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          )}
        </div>
      )}

      {/* Category Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
        {CATEGORIES_DATA.map((category) => {
          const isSelected = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              id={`category-card-${category.id}`}
              onClick={() => navigateToShopWithCategory(category.id as ProductCategory)}
              className={`group relative flex flex-col rounded-3xl p-3 sm:p-4 text-left transition-all duration-300 cursor-pointer overflow-hidden border ${
                isSelected
                  ? 'bg-[#4F7A0B]/10 border-[#4F7A0B] shadow-md ring-2 ring-[#4F7A0B]'
                  : 'bg-white hover:bg-[#FCFDF7] border-[#4F7A0B]/10 hover:border-[#4F7A0B]/30 shadow-xs hover:shadow-xl'
              }`}
            >
              {/* Image Container with subtle zoom */}
              <div className="relative aspect-4/3 sm:aspect-square w-full rounded-2xl overflow-hidden mb-3 bg-[#FCFDF7]">
                <img
                  src={category.image}
                  alt={category.displayName}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <span className="absolute bottom-2 left-2 text-[10px] font-bold text-white bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full">
                  {category.itemCount} items
                </span>
              </div>

              {/* Title & Description */}
              <div className="flex items-center justify-between mt-auto">
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#354B00] group-hover:text-[#4F7A0B] transition-colors leading-snug">
                    {category.displayName}
                  </h3>
                  <p className="text-[11px] text-gray-500 line-clamp-1 mt-0.5">
                    {category.name}
                  </p>
                </div>
                <div className="w-6 h-6 rounded-full bg-[#4F7A0B]/10 group-hover:bg-[#4F7A0B] group-hover:text-white text-[#4F7A0B] flex items-center justify-center transition-colors shrink-0 ml-1">
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
