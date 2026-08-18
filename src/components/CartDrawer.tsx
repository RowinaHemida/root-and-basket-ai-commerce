import React from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
} from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    finalTotal,
    totalItemsCount,
    setActivePage,
    openProductDetails,
    setIsCheckoutModalOpen,
  } = useCart();

  if (!isCartOpen) return null;

  const handleCheckoutClick = () => {
    setIsCheckoutModalOpen(true);
  };

  const handleContinueShopping = () => {
    setIsCartOpen(false);
    setActivePage('shop');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        id="cart-backdrop"
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-2xs transition-opacity duration-300 animate-in fade-in"
      />

      {/* Slide-over Drawer Panel */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFDF7] shadow-2xl flex flex-col border-l border-[#E3E8D5] animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-4 sm:p-5 bg-white border-b border-[#4F7A0B]/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#4F7A0B]/10 flex items-center justify-center text-[#4F7A0B]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-extrabold text-[#354B00]">Shopping Basket</h2>
                <p className="text-xs text-gray-500">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  id="cart-clear-btn"
                  onClick={clearCart}
                  className="text-xs text-gray-400 hover:text-[#FF6B01] font-bold px-2 py-1 rounded-md transition"
                  title="Remove all items from basket"
                >
                  Clear All
                </button>
              )}
              <button
                id="cart-close-btn"
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl text-gray-500 hover:bg-[#4F7A0B]/10 hover:text-[#354B00] transition cursor-pointer"
                aria-label="Close basket"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Cart Item List / Empty State */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5">
            {cart.length > 0 ? (
              cart.map((item) => {
                const itemTotal = (item.product.price * item.quantity).toFixed(2);
                return (
                  <div
                    key={item.product.id}
                    id={`cart-item-${item.product.id}`}
                    className="flex gap-3 bg-white p-3.5 rounded-3xl border border-[#4F7A0B]/10 shadow-xs hover:border-[#4F7A0B]/30 transition"
                  >
                    {/* Thumbnail */}
                    <div
                      onClick={() => {
                        setIsCartOpen(false);
                        openProductDetails(item.product.id);
                      }}
                      className="w-18 h-18 rounded-2xl overflow-hidden bg-[#FCFDF7] shrink-0 cursor-pointer border border-gray-100"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4
                            onClick={() => {
                              setIsCartOpen(false);
                              openProductDetails(item.product.id);
                            }}
                            className="font-bold text-sm text-[#354B00] hover:text-[#4F7A0B] transition-colors cursor-pointer truncate"
                            title={item.product.name}
                          >
                            {item.product.name}
                          </h4>
                          <span className="text-[11px] text-gray-500">
                            ${item.product.price.toFixed(2)} / {item.product.unit}
                          </span>
                        </div>

                        {/* Remove Action */}
                        <button
                          id={`cart-item-remove-${item.product.id}`}
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-[#FF6B01] p-1 rounded-md transition cursor-pointer"
                          aria-label={`Remove ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Quantity & Item Subtotal */}
                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-gray-100">
                        <div className="flex items-center bg-[#FCFDF7] rounded-xl p-0.5 border border-[#4F7A0B]/20">
                          <button
                            id={`cart-item-minus-${item.product.id}`}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-lg flex items-center justify-center text-[#354B00] hover:bg-white transition cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-bold text-xs text-[#354B00]">
                            {item.quantity}
                          </span>
                          <button
                            id={`cart-item-plus-${item.product.id}`}
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-lg flex items-center justify-center text-[#354B00] hover:bg-white transition cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="font-extrabold text-sm text-[#354B00]">
                          ${itemTotal}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              /* Polished Empty Cart State */
              <div className="py-12 px-4 text-center">
                <div className="w-20 h-20 rounded-full bg-[#4F7A0B]/10 flex items-center justify-center mx-auto mb-4 text-[#4F7A0B]">
                  <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
                </div>
                <h3 className="text-lg font-extrabold text-[#354B00] mb-1">
                  Your basket is empty
                </h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto mb-6 leading-relaxed">
                  Explore our selection of fresh fruits, vegetables, culinary herbs, and organic grocery essentials.
                </p>
                <button
                  id="cart-empty-browse-btn"
                  onClick={handleContinueShopping}
                  className="inline-flex items-center gap-2 bg-[#4F7A0B] hover:bg-[#354B00] text-white font-bold text-xs px-6 py-3.5 rounded-xl shadow-md shadow-[#4F7A0B]/20 transition cursor-pointer"
                >
                  <span>Browse Grocery Catalog</span>
                </button>
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && (
            <div className="p-4 sm:p-5 bg-white border-t border-[#4F7A0B]/10 space-y-3.5 shadow-lg">
              {/* Cost Calculations */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Basket Subtotal</span>
                  <span className="font-bold text-[#354B00]">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Delivery</span>
                  <span className="font-bold text-[#354B00]">${deliveryFee.toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-100 pt-2 flex justify-between text-base font-extrabold text-[#354B00]">
                  <span>Estimated Total</span>
                  <span className="text-[#354B00]">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                id="cart-checkout-btn"
                type="button"
                onClick={handleCheckoutClick}
                className="w-full flex items-center justify-center gap-2 bg-[#4F7A0B] hover:bg-[#354B00] text-white font-bold text-sm sm:text-base py-4 rounded-xl transition-all duration-150 active:scale-[0.98] shadow-lg shadow-[#4F7A0B]/20 cursor-pointer"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Continue Shopping Link */}
              <button
                id="cart-continue-shopping-btn"
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="w-full text-center text-xs font-bold text-gray-500 hover:text-[#4F7A0B] hover:underline cursor-pointer"
              >
                Continue Shopping
              </button>

              <div className="text-center text-[11px] text-gray-400 pt-1">
                <span>Simple online grocery ordering</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
