import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, X, Sparkles, AlertCircle, Tag, RotateCcw } from 'lucide-react';
import { PRODUCTS_DATA, CATEGORIES_DATA } from '../data/products';
import { ProductCard } from './ProductCard';
import { ProductCategory, SortOption } from '../types';
import { useCart } from '../context/CartContext';

export const ShopView: React.FC = () => {
  const {
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    openProductDetails,
    openAiAssistant,
  } = useCart();

  const [sortOption, setSortOption] = useState<SortOption>('featured');
  const [onlyOrganic, setOnlyOrganic] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyOffers, setOnlyOffers] = useState(false);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS_DATA.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all') {
        if (selectedCategory === 'organic') {
          if (!product.organicCertified && product.category !== 'organic') return false;
        } else if (product.category !== selectedCategory) {
          return false;
        }
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q) || product.shortDescription.toLowerCase().includes(q);
        const matchesCategory = product.category.toLowerCase().includes(q);
        const matchesOrigin = product.origin ? product.origin.toLowerCase().includes(q) : false;
        if (!matchesName && !matchesDesc && !matchesCategory && !matchesOrigin) {
          return false;
        }
      }

      // Extra toggle filters
      if (onlyOrganic && !product.organicCertified && product.category !== 'organic') {
        return false;
      }

      if (onlyInStock && !product.availability) {
        return false;
      }

      if (onlyOffers && !product.isOffer) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      switch (sortOption) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name-asc':
          return a.name.localeCompare(b.name);
        case 'featured':
        default:
          // Featured items first, then availability
          if (a.featured === b.featured) {
            return (b.availability ? 1 : 0) - (a.availability ? 1 : 0);
          }
          return a.featured ? -1 : 1;
      }
    });
  }, [selectedCategory, searchQuery, sortOption, onlyOrganic, onlyInStock, onlyOffers]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortOption('featured');
    setOnlyOrganic(false);
    setOnlyInStock(false);
    setOnlyOffers(false);
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    onlyOrganic ||
    onlyInStock ||
    onlyOffers ||
    sortOption !== 'featured';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-6 border-b border-[#4F7A0B]/10 pb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#354B00] tracking-tight">
              {selectedCategory === 'all'
                ? 'Shop All Fresh Harvest'
                : selectedCategory === 'vegetables'
                ? 'Fresh Field Vegetables'
                : selectedCategory === 'fruits'
                ? 'Seasonal Orchard Fruits'
                : selectedCategory === 'herbs'
                ? 'Aromatic Fresh Herbs'
                : 'Certified Organic Essentials'}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Select naturally harvested produce, wholesome greens, and organic cooking essentials.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            {/* Ask AI Entry Button */}
            <button
              id="shop-ask-ai-btn"
              onClick={() => openAiAssistant()}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#4F7A0B] to-[#354B00] hover:from-[#354B00] hover:to-[#223300] text-white text-xs font-bold px-4 py-2 rounded-full shadow-sm hover:shadow-md transition cursor-pointer border border-[#4F7A0B]/30"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B01]" />
              <span>Ask Root &amp; Basket AI</span>
            </button>

            {/* Product Count Pill */}
            <div className="inline-flex items-center gap-2 bg-[#4F7A0B]/10 border border-[#4F7A0B]/20 text-[#354B00] text-xs font-bold px-3.5 py-1.5 rounded-full">
              <span>
                {filteredProducts.length} of {PRODUCTS_DATA.length} products
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Assistant Quick Prompt Strip */}
      <div className="mb-6 bg-gradient-to-r from-[#FCFDF7] via-white to-[#FCFDF7] rounded-2xl p-3.5 sm:p-4 border border-[#4F7A0B]/20 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B] shrink-0">
            <Sparkles className="w-4 h-4 text-[#FF6B01]" />
          </div>
          <div>
            <p className="text-xs font-extrabold text-[#354B00]">
              Need recipe ingredients or specific dietary ideas?
            </p>
            <p className="text-[11px] text-gray-500">
              Ask our AI assistant to discover products from the Root &amp; Basket catalog using natural language.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center">
          <button
            onClick={() => openAiAssistant('Quick salad')}
            className="text-[11px] font-bold text-gray-600 hover:text-[#354B00] bg-white border border-gray-200 px-2.5 py-1 rounded-lg hover:border-[#4F7A0B]/40 transition cursor-pointer"
          >
            🥗 Quick salad
          </button>
          <button
            onClick={() => openAiAssistant('Herbs for pasta')}
            className="text-[11px] font-bold text-gray-600 hover:text-[#354B00] bg-white border border-gray-200 px-2.5 py-1 rounded-lg hover:border-[#4F7A0B]/40 transition cursor-pointer"
          >
            🍝 Herbs for pasta
          </button>
          <button
            onClick={() => openAiAssistant()}
            className="text-[11px] font-extrabold text-[#4F7A0B] hover:text-[#354B00] bg-[#4F7A0B]/10 px-3 py-1 rounded-lg border border-[#4F7A0B]/20 transition cursor-pointer"
          >
            Open Assistant &rarr;
          </button>
        </div>
      </div>

      {/* Control Bar: Categories, Search, Filters, Sort */}
      <div className="space-y-4 mb-8">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`shop-category-pill-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id as ProductCategory)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#4F7A0B] text-white shadow-md shadow-[#4F7A0B]/20'
                    : 'bg-white hover:bg-[#FCFDF7] text-gray-700 border border-[#4F7A0B]/15 hover:border-[#4F7A0B]'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Secondary Toolbar: Search, Toggles, Sort */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white p-3.5 rounded-3xl border border-[#4F7A0B]/10 shadow-xs items-center">
          
          {/* Search Input */}
          <div className="sm:col-span-6 lg:col-span-5 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3 pointer-events-none" />
            <input
              id="shop-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products (e.g. apple, mint, carrots)..."
              className="w-full bg-[#FCFDF7] border border-gray-200 focus:border-[#4F7A0B] focus:bg-white text-sm text-[#1E2704] placeholder:text-gray-400 rounded-full pl-9 pr-9 py-2 focus:outline-hidden focus:ring-1 focus:ring-[#4F7A0B] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-[#354B00] text-xs font-bold"
                aria-label="Clear search text"
              >
                ✕
              </button>
            )}
          </div>

          {/* Quick Filter Checkboxes/Toggles */}
          <div className="sm:col-span-6 lg:col-span-4 flex items-center gap-2 overflow-x-auto sm:justify-center">
            <button
              id="filter-organic-toggle"
              onClick={() => setOnlyOrganic(!onlyOrganic)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                onlyOrganic
                  ? 'bg-[#4F7A0B] text-white border-[#4F7A0B] shadow-xs'
                  : 'bg-white border-[#4F7A0B]/15 text-[#354B00] hover:bg-[#4F7A0B]/5'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              <span>Organic</span>
            </button>

            <button
              id="filter-offers-toggle"
              onClick={() => setOnlyOffers(!onlyOffers)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                onlyOffers
                  ? 'bg-[#FF6B01] text-white border-[#FF6B01] shadow-xs'
                  : 'bg-white border-[#FF6B01]/30 text-[#FF6B01] hover:bg-[#FF6B01]/5'
              }`}
            >
              <Tag className="w-3 h-3" />
              <span>On Offer</span>
            </button>

            <button
              id="filter-instock-toggle"
              onClick={() => setOnlyInStock(!onlyInStock)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition cursor-pointer ${
                onlyInStock
                  ? 'bg-[#4F7A0B] text-white border-[#4F7A0B] shadow-xs'
                  : 'bg-white border-[#4F7A0B]/15 text-[#354B00] hover:bg-[#4F7A0B]/5'
              }`}
            >
              <span>In Stock</span>
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="sm:col-span-12 lg:col-span-3 flex items-center justify-end gap-2">
            <label htmlFor="shop-sort-select" className="text-xs font-bold text-[#354B00] shrink-0 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#4F7A0B]" />
              <span>Sort:</span>
            </label>
            <select
              id="shop-sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-[#FCFDF7] border border-gray-200 text-xs font-semibold text-[#354B00] rounded-xl px-3 py-2 focus:outline-hidden focus:ring-1 focus:ring-[#4F7A0B] cursor-pointer"
            >
              <option value="featured">Featured / Best Match</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {/* Active Filter Tags Row (if any) */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-[#6A7B4F] font-medium">Active filters:</span>

            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 bg-[#EBF2D8] text-[#354B00] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#CAD8AA]">
                Category: {selectedCategory}
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="hover:text-black ml-1"
                >
                  ✕
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1 bg-[#EBF2D8] text-[#354B00] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#CAD8AA]">
                &ldquo;{searchQuery}&rdquo;
                <button onClick={() => setSearchQuery('')} className="hover:text-black ml-1">
                  ✕
                </button>
              </span>
            )}

            {onlyOrganic && (
              <span className="inline-flex items-center gap-1 bg-[#EBF2D8] text-[#354B00] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#CAD8AA]">
                Organic Only
                <button onClick={() => setOnlyOrganic(false)} className="hover:text-black ml-1">
                  ✕
                </button>
              </span>
            )}

            {onlyOffers && (
              <span className="inline-flex items-center gap-1 bg-[#FFF0E5] text-[#FF6B01] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#FFD3B8]">
                Offers Only
                <button onClick={() => setOnlyOffers(false)} className="hover:text-[#C2410C] ml-1">
                  ✕
                </button>
              </span>
            )}

            {onlyInStock && (
              <span className="inline-flex items-center gap-1 bg-[#EBF2D8] text-[#354B00] text-xs font-semibold px-2.5 py-1 rounded-md border border-[#CAD8AA]">
                In Stock Only
                <button onClick={() => setOnlyInStock(false)} className="hover:text-black ml-1">
                  ✕
                </button>
              </span>
            )}

            <button
              id="reset-all-filters-btn"
              onClick={handleResetFilters}
              className="text-xs text-[#FF6B01] hover:underline font-semibold flex items-center gap-1 ml-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset all
            </button>
          </div>
        )}
      </div>

      {/* Product Grid or No-Results State */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty / No-Results State */
        <div className="bg-white rounded-2xl border border-[#E3E8D5] p-8 sm:p-12 text-center max-w-lg mx-auto shadow-xs my-8">
          <div className="w-16 h-16 rounded-2xl bg-[#F4F7EC] text-[#4F7A0B] flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-[#7A8C53]" />
          </div>
          <h3 className="text-xl font-bold text-[#1E2704] mb-2">No products found</h3>
          <p className="text-sm text-[#5E6F43] mb-6 leading-relaxed">
            We couldn&apos;t find any items matching &ldquo;{searchQuery || selectedCategory}&rdquo;. Try another search term or browse our complete fresh catalog.
          </p>
          <button
            id="empty-search-reset-btn"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center gap-2 bg-[#354B00] hover:bg-[#4F7A0B] text-white font-semibold text-sm px-6 py-3 rounded-xl transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Browse All Products</span>
          </button>
        </div>
      )}
    </div>
  );
};
