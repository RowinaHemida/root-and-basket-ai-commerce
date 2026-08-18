import React from 'react';
import { ArrowRight, ShieldCheck, ShoppingBag, Sprout, Layers } from 'lucide-react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';

export const Hero: React.FC = () => {
  const { setActivePage, setSelectedCategory } = useCart();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#FCFDF7] via-[#FCFDF7] to-[#f0f3e8] pt-8 pb-12 lg:py-16 border-b border-[#4F7A0B]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#4F7A0B]/10 text-[#4F7A0B] text-xs font-extrabold tracking-wider uppercase">
              <Sprout className="w-3.5 h-3.5 text-[#4F7A0B]" />
              <span>Fresh Groceries</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#354B00] leading-tight sm:leading-tight">
              Fresh Produce, <br className="hidden sm:inline" />
              <span className="text-[#4F7A0B]">Everyday Groceries.</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
              Browse our catalog of fresh vegetables, fruits, culinary herbs, and organic grocery essentials for your daily cooking.
            </p>

            {/* CTAs with Vibrant Palette Styling */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-shop-cta-btn"
                onClick={() => {
                  setSelectedCategory('all');
                  setActivePage('shop');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#4F7A0B] hover:bg-[#354B00] text-white font-bold text-base sm:text-lg px-8 py-4 rounded-xl transition-all duration-150 shadow-lg shadow-[#4F7A0B]/20 active:scale-[0.98] group cursor-pointer"
              >
                <span>Shop Fresh Products</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                id="hero-browse-categories-btn"
                onClick={() => {
                  setActivePage('categories');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 bg-white border-2 border-[#4F7A0B] text-[#4F7A0B] font-bold text-base sm:text-lg px-8 py-4 rounded-xl hover:bg-[#4F7A0B]/5 transition-colors cursor-pointer"
              >
                <span>Browse Categories</span>
              </button>
            </div>

            {/* Key Trust Signals */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#4F7A0B]/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B] shrink-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#354B00]">Wide Selection</h4>
                  <p className="text-[11px] text-gray-500">Fruits, veggies &amp; herbs</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B] shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#354B00]">Quality Produce</h4>
                  <p className="text-[11px] text-gray-500">Selected for recipes</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#FF6B01]/10 flex items-center justify-center text-[#FF6B01] shrink-0">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#354B00]">Easy Ordering</h4>
                  <p className="text-[11px] text-gray-500">Itemized online basket</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Composition with Official Brand Logo Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Vibrant Accent Backdrop */}
              <div className="rounded-[36px] bg-white border-2 border-[#4F7A0B]/20 p-6 sm:p-8 flex flex-col items-center justify-between relative shadow-xl hover:shadow-2xl transition-all duration-300">
                
                {/* Decorative floating pills */}
                <div className="w-full flex justify-between items-center mb-4">
                  <span className="inline-flex items-center gap-1 bg-[#4F7A0B]/10 text-[#4F7A0B] text-xs font-extrabold px-3 py-1 rounded-full border border-[#4F7A0B]/20">
                    🥑 Organic
                  </span>
                  <span className="inline-flex items-center gap-1 bg-[#FF6B01]/10 text-[#FF6B01] text-xs font-extrabold px-3 py-1 rounded-full border border-[#FF6B01]/20">
                    🥕 Fresh Farm
                  </span>
                </div>

                {/* Central Official Logo Lockup */}
                <div className="py-4 my-auto flex flex-col items-center">
                  <Logo variant="full" size="xl" />
                </div>

                {/* Bottom Trust Strip */}
                <div className="w-full mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#354B00]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#4F7A0B]" />
                    <span>Vegetables &amp; Fruits</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#FF6B01]" />
                    <span>Herbs &amp; Essentials</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
