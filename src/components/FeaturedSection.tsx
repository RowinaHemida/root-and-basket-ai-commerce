import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { ProductCard } from './ProductCard';
import { useCart } from '../context/CartContext';

export const FeaturedSection: React.FC = () => {
  const { setActivePage, setSelectedCategory } = useCart();
  const featuredProducts = PRODUCTS_DATA.filter((p) => p.featured).slice(0, 8);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#4F7A0B] mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Produce Selection</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#354B00] tracking-tight">
            Featured Products
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Selected fresh vegetables, fruits, culinary herbs, and organic essentials.
          </p>
        </div>

        <button
          id="featured-view-all-btn"
          onClick={() => {
            setSelectedCategory('all');
            setActivePage('shop');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4F7A0B] hover:text-[#354B00] transition-colors group cursor-pointer self-start sm:self-auto"
        >
          <span>View all items</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};
