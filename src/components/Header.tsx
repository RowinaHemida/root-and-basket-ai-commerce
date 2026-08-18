import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Leaf, Tag, ChevronRight, Sparkles } from 'lucide-react';
import { Logo } from './Logo';
import { useCart } from '../context/CartContext';
import { ProductCategory, ActivePage } from '../types';

export const Header: React.FC = () => {
  const {
    totalItemsCount,
    setIsCartOpen,
    activePage,
    setActivePage,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    openAiAssistant,
  } = useCart();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const handleNavClick = (page: ActivePage, category?: ProductCategory) => {
    if (category) {
      setSelectedCategory(category);
    }
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActivePage('shop');
      setMobileSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#4F7A0B]/10 shadow-xs">
      {/* Top Banner */}
      <div className="bg-[#354B00] text-[#FCFDF7] text-xs py-1.5 px-4 text-center font-medium tracking-wide">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2">
          <Leaf className="w-3.5 h-3.5 text-[#A3D942] inline-block shrink-0" />
          <span>Root &amp; Basket • Fresh vegetables, fruits, herbs &amp; organic grocery essentials</span>
        </div>
      </div>

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Logo / Wordmark */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left group focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#4F7A0B] rounded-xl p-1 transition cursor-pointer"
          >
            <Logo variant="horizontal" size="md" />
          </button>

          {/* Desktop Navigation with Vibrant Palette Underlines */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            <button
              id="nav-home-btn"
              onClick={() => handleNavClick('home')}
              className={`text-sm font-semibold transition-colors pb-1 border-b-2 cursor-pointer ${
                activePage === 'home'
                  ? 'text-[#4F7A0B] border-[#4F7A0B]'
                  : 'text-gray-700 hover:text-[#4F7A0B] border-transparent'
              }`}
            >
              Home
            </button>
            <button
              id="nav-shop-btn"
              onClick={() => handleNavClick('shop')}
              className={`text-sm font-semibold transition-colors pb-1 border-b-2 cursor-pointer ${
                activePage === 'shop'
                  ? 'text-[#4F7A0B] border-[#4F7A0B]'
                  : 'text-gray-700 hover:text-[#4F7A0B] border-transparent'
              }`}
            >
              Shop
            </button>
            <button
              id="nav-categories-btn"
              onClick={() => handleNavClick('categories')}
              className={`text-sm font-semibold transition-colors pb-1 border-b-2 cursor-pointer ${
                activePage === 'categories'
                  ? 'text-[#4F7A0B] border-[#4F7A0B]'
                  : 'text-gray-700 hover:text-[#4F7A0B] border-transparent'
              }`}
            >
              Categories
            </button>
            <button
              id="nav-offers-btn"
              onClick={() => handleNavClick('offers')}
              className={`text-sm font-semibold transition-colors pb-1 border-b-2 flex items-center gap-1.5 cursor-pointer ${
                activePage === 'offers'
                  ? 'text-[#FF6B01] border-[#FF6B01]'
                  : 'text-gray-700 hover:text-[#FF6B01] border-transparent'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-[#FF6B01]" />
              <span>Selected Items</span>
            </button>

            {/* AI Assistant Nav Chip */}
            <button
              id="header-ask-ai-btn"
              onClick={() => openAiAssistant()}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1.5 rounded-full bg-[#4F7A0B]/10 hover:bg-[#4F7A0B] text-[#354B00] hover:text-white border border-[#4F7A0B]/20 transition-all duration-150 cursor-pointer shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B01]" />
              <span>AI Assistant</span>
            </button>
          </nav>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center relative flex-1 max-w-xs xl:max-w-sm"
          >
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 pointer-events-none" />
            <input
              id="header-desktop-search"
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activePage !== 'shop') {
                  setActivePage('shop');
                }
              }}
              placeholder="Search groceries (e.g. apple, mint)..."
              className="w-full bg-[#FCFDF7] border border-gray-200 focus:border-[#4F7A0B] focus:bg-white text-sm text-[#1E2704] placeholder:text-gray-400 rounded-full pl-10 pr-8 py-2 focus:outline-hidden focus:ring-1 focus:ring-[#4F7A0B] transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-gray-400 hover:text-[#354B00] text-xs font-bold"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </form>

          {/* Action Icons: Mobile Search Toggle, Cart Button, Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Search Button */}
            <button
              id="mobile-search-toggle-btn"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              className="lg:hidden p-2 rounded-lg text-[#354B00] hover:bg-[#4F7A0B]/10 transition"
              aria-label="Search items"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Cart Button with Vibrant Green & Orange Accent */}
            <button
              id="header-cart-btn"
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2.5 bg-[#4F7A0B] hover:bg-[#354B00] text-white px-4 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-[#4F7A0B]/20 transition-all duration-150 active:scale-95 cursor-pointer"
              aria-label={`Shopping basket with ${totalItemsCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Basket</span>
              {totalItemsCount > 0 && (
                <span
                  id="header-cart-badge"
                  className="bg-[#FF6B01] text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded-full shadow-xs"
                >
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#354B00] hover:bg-[#4F7A0B]/10 transition"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expansion */}
        {mobileSearchOpen && (
          <div className="lg:hidden pb-4 pt-1">
            <form onSubmit={handleSearchSubmit} className="relative">
              <Search className="w-4 h-4 text-[#7A8C53] absolute left-3.5 top-3 pointer-events-none" />
              <input
                id="header-mobile-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activePage !== 'shop') {
                    setActivePage('shop');
                  }
                }}
                placeholder="Search fresh vegetables, fruits, herbs..."
                className="w-full bg-[#F3F7E7] border border-[#D5E0BF] focus:border-[#4F7A0B] focus:bg-white text-sm text-[#1E2704] placeholder:text-[#889965] rounded-xl pl-9 pr-9 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-[#4F7A0B] transition"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 text-[#7A8C53] hover:text-[#354B00] p-1 text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu Drawer / Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FCFDF7] border-b border-[#E3E8D5] px-4 pt-2 pb-6 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1">
            <button
              id="mobile-nav-home"
              onClick={() => handleNavClick('home')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                activePage === 'home'
                  ? 'bg-[#EBF2D8] text-[#354B00] font-semibold'
                  : 'text-[#425026] hover:bg-[#F3F7E7]'
              }`}
            >
              <span>Home</span>
              <ChevronRight className="w-4 h-4 text-[#889965]" />
            </button>
            <button
              id="mobile-nav-shop"
              onClick={() => handleNavClick('shop')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                activePage === 'shop'
                  ? 'bg-[#EBF2D8] text-[#354B00] font-semibold'
                  : 'text-[#425026] hover:bg-[#F3F7E7]'
              }`}
            >
              <span>Shop All Products</span>
              <ChevronRight className="w-4 h-4 text-[#889965]" />
            </button>
            <button
              id="mobile-nav-categories"
              onClick={() => handleNavClick('categories')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                activePage === 'categories'
                  ? 'bg-[#EBF2D8] text-[#354B00] font-semibold'
                  : 'text-[#425026] hover:bg-[#F3F7E7]'
              }`}
            >
              <span>Categories</span>
              <ChevronRight className="w-4 h-4 text-[#889965]" />
            </button>
            <button
              id="mobile-nav-offers"
              onClick={() => handleNavClick('offers')}
              className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium ${
                activePage === 'offers'
                  ? 'bg-[#FFF0E5] text-[#FF6B01] font-semibold'
                  : 'text-[#FF6B01] hover:bg-[#FFF5ED]'
              }`}
            >
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#FF6B01]" />
                <span>Selected Items</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#FF6B01]" />
            </button>
            <button
              id="mobile-nav-ai-assistant"
              onClick={() => {
                setMobileMenuOpen(false);
                openAiAssistant();
              }}
              className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-bold bg-[#4F7A0B]/10 text-[#354B00] hover:bg-[#4F7A0B]/20"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF6B01]" />
                <span>AI Shopping Assistant</span>
              </div>
              <ChevronRight className="w-4 h-4 text-[#4F7A0B]" />
            </button>
          </nav>

          <div className="mt-4 pt-4 border-t border-[#E3E8D5] flex items-center justify-between text-xs text-[#667B38]">
            <span className="text-gray-500">Fresh Produce &amp; Essentials</span>
            <span className="font-semibold text-[#354B00]">Root &amp; Basket</span>
          </div>
        </div>
      )}
    </header>
  );
};
