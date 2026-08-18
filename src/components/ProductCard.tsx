import React, { useState } from 'react';
import { Plus, Check, Eye, AlertCircle, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, openProductDetails, cart } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Check if item is already in basket
  const cartItem = cart.find((item) => item.product.id === product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!product.availability) return;

    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
    }, 1200);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className={`group relative flex flex-col bg-white p-4 rounded-3xl border transition-all duration-300 ${
        product.availability
          ? 'border-[#4F7A0B]/10 hover:border-[#4F7A0B]/30 hover:shadow-xl'
          : 'border-gray-200 opacity-70 bg-[#FAFAF6]'
      }`}
    >
      {/* Product Image Area */}
      <div
        onClick={() => openProductDetails(product.id)}
        className="relative h-40 sm:h-44 w-full rounded-2xl overflow-hidden bg-[#FCFDF7] mb-3.5 cursor-pointer flex items-center justify-center"
      >
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 ${
            !product.availability && 'grayscale-50'
          }`}
          referrerPolicy="no-referrer"
          loading="lazy"
        />

        {/* Badges Overlay */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.organicCertified && (
            <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-xs text-[#4F7A0B] text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded shadow-xs border border-[#4F7A0B]/20">
              <Sparkles className="w-2.5 h-2.5 text-[#4F7A0B]" />
              Organic
            </span>
          )}
        </div>

        {/* Quick View Button on Hover */}
        {product.availability && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openProductDetails(product.id);
            }}
            className="absolute bottom-2.5 right-2.5 bg-white/95 hover:bg-white text-[#354B00] px-2.5 py-1.5 rounded-xl shadow-md opacity-0 group-hover:opacity-100 transition-all duration-150 transform translate-y-1 group-hover:translate-y-0 text-xs font-bold flex items-center gap-1 cursor-pointer"
            aria-label={`View details for ${product.name}`}
          >
            <Eye className="w-3.5 h-3.5 text-[#4F7A0B]" />
            <span className="hidden sm:inline">Details</span>
          </button>
        )}

        {/* Out of Stock Overlay */}
        {!product.availability && (
          <div className="absolute inset-0 bg-black/40 backdrop-blur-2xs flex items-center justify-center p-3">
            <span className="bg-white/95 text-[#354B00] font-bold text-xs px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm">
              <AlertCircle className="w-3.5 h-3.5 text-[#FF6B01]" />
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="flex flex-col flex-1">
        {/* Category Row */}
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="text-xs font-bold text-[#4F7A0B] uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        {/* Product Title */}
        <h3
          onClick={() => openProductDetails(product.id)}
          className="font-bold text-base sm:text-lg leading-tight mb-1 text-[#354B00] group-hover:text-[#4F7A0B] transition-colors cursor-pointer line-clamp-1"
          title={product.name}
        >
          {product.name}
        </h3>

        {/* Short Description */}
        <p className="text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Price & Action Row */}
        <div className="mt-auto pt-2 flex items-end justify-between gap-2">
          {/* Price with Unit */}
          <div>
            <span className="text-gray-400 text-xs block font-medium">
              {product.unit}
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-extrabold text-[#354B00]">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Add to Cart Button */}
          {product.availability ? (
            <button
              id={`add-to-cart-btn-${product.id}`}
              type="button"
              onClick={handleQuickAdd}
              className={`flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl font-bold text-xs transition-all duration-150 active:scale-95 cursor-pointer ${
                justAdded
                  ? 'bg-[#354B00] text-white'
                  : cartItem
                  ? 'bg-[#4F7A0B]/10 hover:bg-[#FF6B01] text-[#4F7A0B] hover:text-white border border-[#4F7A0B]/30'
                  : 'bg-[#4F7A0B] hover:bg-[#FF6B01] text-white shadow-md shadow-[#4F7A0B]/20'
              }`}
              aria-label={`Add ${product.name} to basket`}
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4 stroke-[2.5]" />
                  <span>Added</span>
                </>
              ) : cartItem ? (
                <>
                  <Plus className="w-4 h-4" />
                  <span>In Basket ({cartItem.quantity})</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </>
              )}
            </button>
          ) : (
            <button
              disabled
              className="px-3 py-2 rounded-xl font-medium text-xs bg-gray-100 text-gray-400 cursor-not-allowed"
            >
              Unavailable
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
