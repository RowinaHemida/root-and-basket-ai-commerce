import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  MapPin,
  Sparkles,
  ThermometerSnowflake,
  HeartPulse,
} from 'lucide-react';
import { PRODUCTS_DATA } from '../data/products';
import { ProductCard } from './ProductCard';
import { useCart } from '../context/CartContext';

export const ProductDetails: React.FC = () => {
  const {
    selectedProductId,
    setActivePage,
    setSelectedCategory,
    addToCart,
  } = useCart();

  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  // Find product by id, default to first product if not found
  const product =
    PRODUCTS_DATA.find((p) => p.id === selectedProductId) || PRODUCTS_DATA[0];

  // Reset quantity to 1 when selected product changes
  useEffect(() => {
    setQuantity(1);
    setJustAdded(false);
  }, [selectedProductId]);

  // Related products in same category
  const relatedProducts = PRODUCTS_DATA.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < (product.stockCount || 99)) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleAddToCart = () => {
    if (!product.availability) return;
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1500);
  };

  const totalCalculatedPrice = (product.price * quantity).toFixed(2);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Top Navigation & Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          id="product-back-btn"
          onClick={() => {
            setActivePage('shop');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#4F7A0B] hover:text-[#354B00] bg-[#4F7A0B]/10 hover:bg-[#4F7A0B]/15 px-4 py-2 rounded-xl transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Shop</span>
        </button>

        {/* Breadcrumbs */}
        <div className="text-xs text-gray-500 flex items-center gap-2">
          <button
            onClick={() => setActivePage('home')}
            className="hover:underline hover:text-[#4F7A0B]"
          >
            Home
          </button>
          <span>/</span>
          <button
            onClick={() => {
              setSelectedCategory(product.category);
              setActivePage('shop');
            }}
            className="capitalize hover:underline hover:text-[#4F7A0B]"
          >
            {product.category}
          </button>
          <span>/</span>
          <span className="font-bold text-[#354B00] truncate max-w-[150px] sm:max-w-xs">
            {product.name}
          </span>
        </div>
      </div>

      {/* Main Product Card Overview */}
      <div className="bg-white rounded-3xl border border-[#4F7A0B]/10 shadow-sm p-5 sm:p-8 lg:p-10 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Product Image Gallery / Showcase */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FCFDF7] border border-[#4F7A0B]/10 shadow-xs">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />

              {/* Status Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {product.organicCertified && (
                  <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#4F7A0B] text-xs font-bold px-3 py-1 rounded-lg shadow-sm border border-[#4F7A0B]/20">
                    <Sparkles className="w-3.5 h-3.5 text-[#4F7A0B]" />
                    Organic
                  </span>
                )}
              </div>

              {/* Origin Tag */}
              {product.origin && (
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-xs text-[#354B00] text-xs font-bold px-3 py-1.5 rounded-lg border border-[#4F7A0B]/10 shadow-xs flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4F7A0B]" />
                  <span>Origin: {product.origin}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Product Info & Purchasing */}
          <div className="lg:col-span-6 flex flex-col">
            
            {/* Category & Availability */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs uppercase tracking-widest font-bold text-[#4F7A0B] bg-[#4F7A0B]/10 px-3 py-1 rounded-full">
                {product.category}
              </span>
              {product.availability ? (
                <span className="text-xs font-bold text-[#354B00] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#4F7A0B]" />
                  In Stock ({product.stockCount} available)
                </span>
              ) : (
                <span className="text-xs font-bold text-[#FF6B01] bg-[#FF6B01]/10 px-2.5 py-1 rounded-md">
                  Currently Out of Stock
                </span>
              )}
            </div>

            {/* Product Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#354B00] tracking-tight mb-2">
              {product.name}
            </h1>

            {/* Short Tagline */}
            <p className="text-sm text-gray-600 mb-5 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Price & Unit Box */}
            <div className="bg-[#FCFDF7] rounded-2xl p-4 sm:p-5 border border-[#4F7A0B]/15 mb-6">
              <div className="flex items-baseline justify-between">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-extrabold text-[#354B00] tracking-tight">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 font-medium mt-0.5 block">
                    Price per {product.unit}
                  </span>
                </div>
              </div>
            </div>

            {/* Description Paragraph */}
            <div className="prose prose-sm text-gray-700 mb-6">
              <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-1.5">
                Product Details
              </h4>
              <p className="leading-relaxed text-sm">
                {product.description}
              </p>
            </div>

            {/* Nutritional & Quality Highlights */}
            {product.nutritionalHighlights && product.nutritionalHighlights.length > 0 && (
              <div className="mb-6">
                <h4 className="text-xs uppercase tracking-wider font-bold text-[#354B00] mb-2 flex items-center gap-1.5">
                  <HeartPulse className="w-3.5 h-3.5 text-[#4F7A0B]" />
                  <span>Key Nutritional Highlights</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {product.nutritionalHighlights.map((highlight, idx) => (
                    <span
                      key={idx}
                      className="bg-white border border-[#4F7A0B]/15 text-[#354B00] text-xs font-semibold px-3 py-1 rounded-lg"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Storage Advice */}
            {product.storageAdvice && (
              <div className="mb-6 p-3.5 bg-[#FCFDF7] rounded-xl border border-[#4F7A0B]/10 flex items-start gap-3">
                <ThermometerSnowflake className="w-4 h-4 text-[#4F7A0B] shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold text-[#354B00]">Storage Advice</h5>
                  <p className="text-xs text-gray-600 mt-0.5">{product.storageAdvice}</p>
                </div>
              </div>
            )}

            {/* Quantity Selector and Add to Cart CTA */}
            <div className="mt-auto pt-6 border-t border-[#4F7A0B]/10 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                
                {/* Quantity Control Stepper */}
                <div className="flex items-center justify-between sm:justify-center bg-[#FCFDF7] border border-[#4F7A0B]/20 rounded-xl p-1 shrink-0">
                  <button
                    id="product-details-qty-minus"
                    type="button"
                    onClick={handleDecrease}
                    disabled={quantity <= 1 || !product.availability}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-[#354B00] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <span
                    id="product-details-qty-value"
                    className="w-12 text-center font-extrabold text-base text-[#354B00]"
                  >
                    {quantity}
                  </span>

                  <button
                    id="product-details-qty-plus"
                    type="button"
                    onClick={handleIncrease}
                    disabled={!product.availability || quantity >= product.stockCount}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-[#354B00] hover:bg-white disabled:opacity-40 disabled:hover:bg-transparent transition cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Add to Basket CTA */}
                <button
                  id="product-details-add-to-cart-btn"
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.availability}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm sm:text-base transition-all duration-150 active:scale-[0.98] cursor-pointer shadow-lg shadow-[#4F7A0B]/20 ${
                    justAdded
                      ? 'bg-[#354B00] text-white'
                      : product.availability
                      ? 'bg-[#4F7A0B] hover:bg-[#354B00] text-white'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-5 h-5 stroke-[2.5]" />
                      <span>Added to Basket!</span>
                    </>
                  ) : product.availability ? (
                    <>
                      <ShoppingBag className="w-5 h-5" />
                      <span>
                        Add to Basket • ${totalCalculatedPrice}
                      </span>
                    </>
                  ) : (
                    <span>Currently Unavailable</span>
                  )}
                </button>
              </div>

              {/* Grocery Note */}
              <div className="flex items-center justify-center gap-2 text-[11px] text-gray-500 pt-1">
                <span>Fresh grocery item • Unit: {product.unit}</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="pt-4 border-t border-[#E3E8D5]">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E2704] tracking-tight">
                Other {product.category.toUpperCase()}
              </h3>
              <p className="text-xs text-[#5B6C41] mt-0.5">
                Explore more items in this department.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((relProduct) => (
              <ProductCard key={relProduct.id} product={relProduct} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
