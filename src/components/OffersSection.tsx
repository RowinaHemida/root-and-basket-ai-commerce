import React from 'react';
import { Tag, ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { ProductCard } from './ProductCard';
import { useCart } from '../context/CartContext';

interface OffersSectionProps {
  isStandalonePage?: boolean;
}

export const OffersSection: React.FC<OffersSectionProps> = ({ isStandalonePage = false }) => {
  const { setActivePage, setSelectedCategory } = useCart();
  const offerProducts = PRODUCTS_DATA.filter((p) => p.isOffer);

  return (
    <section className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isStandalonePage ? 'py-8' : 'py-12'}`}>
      {/* Banner / Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#354B00] via-[#4A680B] to-[#354B00] text-white p-6 sm:p-10 mb-10 shadow-lg border border-[#4F7A0B]">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF6B01] text-white text-xs font-bold tracking-wide">
            <Tag className="w-3.5 h-3.5" />
            <span>Seasonal Selection</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
            Selected Grocery Items
          </h2>

          <p className="text-sm sm:text-base text-[#E6F3CC] leading-relaxed">
            A curated selection of fresh fruits, vegetables, and pantry staples for your everyday recipes.
          </p>
        </div>

        {/* Decorative background shape */}
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-12 translate-y-12 pointer-events-none">
          <Tag className="w-96 h-96 text-white" />
        </div>
      </div>

      {/* Offer Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
        {offerProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {!isStandalonePage && (
        <div className="text-center mt-10">
          <button
            id="offers-view-more-btn"
            onClick={() => {
              setSelectedCategory('all');
              setActivePage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-[#4F7A0B] hover:bg-[#354B00] text-white font-bold text-sm px-7 py-4 rounded-xl shadow-lg shadow-[#4F7A0B]/20 transition cursor-pointer"
          >
            <span>Explore All 20 Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
