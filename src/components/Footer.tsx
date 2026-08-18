import React from 'react';
import { Leaf, Heart } from 'lucide-react';
import { LogoMark } from './Logo';
import { useCart } from '../context/CartContext';
import { ProductCategory, ActivePage } from '../types';

export const Footer: React.FC = () => {
  const { setActivePage, setSelectedCategory } = useCart();

  const handleNavClick = (page: ActivePage, category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E2704] text-[#E4ECD0] border-t border-[#354B00] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#354B00]">
          
          {/* Col 1 & 2: Brand Identity */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-white/10 p-1 flex items-center justify-center border border-[#4F7A0B]/40">
                <LogoMark size={38} />
              </div>
              <div>
                <div className="flex items-baseline gap-1 font-extrabold tracking-tight text-white leading-none">
                  <span className="font-black text-2xl">ROOT</span>
                  <span className="font-black text-2xl text-[#FF6B01]">&amp;</span>
                  <span className="font-black text-2xl">BASKET</span>
                </div>
                <span className="block text-[9px] tracking-widest uppercase font-bold text-[#A3D942] mt-1">
                  FRESH CHOICES, EVERY DAY
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-[#BACAA0] leading-relaxed max-w-sm">
              Root &amp; Basket is an online grocery store offering a selection of fresh vegetables, fruits, culinary herbs, and organic grocery essentials for your daily cooking.
            </p>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#A3D942] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#BACAA0]">
              <li>
                <button
                  id="footer-nav-home"
                  onClick={() => handleNavClick('home')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-shop"
                  onClick={() => handleNavClick('shop')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Shop Catalog
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-categories"
                  onClick={() => handleNavClick('categories')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Departments &amp; Categories
                </button>
              </li>
              <li>
                <button
                  id="footer-nav-offers"
                  onClick={() => handleNavClick('offers')}
                  className="hover:text-white transition cursor-pointer text-[#FF9E59]"
                >
                  Selected Items
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Fresh Departments */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#A3D942] mb-4">
              Departments
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#BACAA0]">
              <li>
                <button
                  onClick={() => handleNavClick('shop', 'vegetables')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Fresh Vegetables
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('shop', 'fruits')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Fresh Fruits
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('shop', 'herbs')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Culinary Herbs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavClick('shop', 'organic')}
                  className="hover:text-white transition cursor-pointer"
                >
                  Organic Essentials
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Grocery Standards */}
          <div>
            <h4 className="text-xs uppercase tracking-wider font-bold text-[#A3D942] mb-4">
              Grocery Catalog
            </h4>
            <ul className="space-y-2 text-xs text-[#BACAA0]">
              <li className="flex items-start gap-1.5">
                <span className="text-[#A3D942] font-bold">•</span>
                <span>Fresh vegetable &amp; fruit staples</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#A3D942] font-bold">•</span>
                <span>Aromatic culinary cooking herbs</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#A3D942] font-bold">•</span>
                <span>Organic produce &amp; pantry items</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-[#A3D942] font-bold">•</span>
                <span>Simple online grocery ordering</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#889965] gap-4">
          <p>© {new Date().getFullYear()} Root &amp; Basket. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Fresh groceries for everyday cooking</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
