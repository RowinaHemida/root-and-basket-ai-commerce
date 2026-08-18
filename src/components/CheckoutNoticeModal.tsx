import React from 'react';
import { X, ShoppingBag, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { LogoMark } from './Logo';
import { useCart } from '../context/CartContext';

export const CheckoutNoticeModal: React.FC = () => {
  const {
    isCheckoutModalOpen,
    setIsCheckoutModalOpen,
    cart,
    totalItemsCount,
    finalTotal,
    setIsCartOpen,
    setActivePage,
  } = useCart();

  if (!isCheckoutModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        id="checkout-modal-backdrop"
        onClick={() => setIsCheckoutModalOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-2xs transition-opacity"
      />

      {/* Modal Card */}
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="relative w-full max-w-lg transform overflow-hidden rounded-3xl bg-[#FCFDF7] border border-[#4F7A0B]/15 p-6 sm:p-8 text-left shadow-2xl transition-all animate-in zoom-in-95 duration-200">
          
          {/* Close button */}
          <button
            id="checkout-modal-close-btn"
            onClick={() => setIsCheckoutModalOpen(false)}
            className="absolute top-5 right-5 p-2 rounded-xl text-gray-500 hover:bg-[#4F7A0B]/10 hover:text-[#354B00] transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Header Icon */}
          <div className="w-16 h-16 rounded-2xl bg-white border border-[#4F7A0B]/20 p-2 flex items-center justify-center mb-5 shadow-xs">
            <LogoMark size={48} />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF6B01]/10 border border-[#FF6B01]/20 text-[#FF6B01] text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Prototype Milestone Notice</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold text-[#354B00] tracking-tight mb-2">
            Ready for Checkout
          </h3>

          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            Payment processing and live checkout integration will be introduced in an upcoming release. Your <span className="font-bold text-[#354B00]">{totalItemsCount} selected items</span> (${finalTotal.toFixed(2)}) remain safely stored in your active session.
          </p>

          {/* Order Snapshot Box */}
          <div className="bg-white rounded-2xl p-4 border border-[#4F7A0B]/10 space-y-2 mb-6">
            <h4 className="text-xs uppercase tracking-wider font-bold text-gray-400 mb-2">
              Current Basket Summary
            </h4>
            <div className="max-h-36 overflow-y-auto space-y-2 pr-1 text-xs">
              {cart.map((item) => (
                <div key={item.product.id} className="flex justify-between items-center text-[#354B00]">
                  <span className="truncate max-w-[240px]">
                    {item.quantity}x {item.product.name} ({item.product.unit})
                  </span>
                  <span className="font-bold text-[#354B00]">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-2 flex justify-between font-extrabold text-sm text-[#354B00]">
              <span>Estimated Order Total</span>
              <span className="text-[#4F7A0B]">${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          {/* Trust points */}
          <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 mb-6">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#4F7A0B] shrink-0" />
              <span>Cart items saved locally</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#4F7A0B] shrink-0" />
              <span>Zero data exposure</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              id="checkout-modal-continue-btn"
              type="button"
              onClick={() => {
                setIsCheckoutModalOpen(false);
                setIsCartOpen(false);
                setActivePage('shop');
              }}
              className="flex-1 bg-[#4F7A0B] hover:bg-[#354B00] text-white font-bold text-sm py-3.5 px-5 rounded-xl transition shadow-lg shadow-[#4F7A0B]/20 cursor-pointer text-center"
            >
              Continue Browsing Produce
            </button>
            <button
              id="checkout-modal-view-cart-btn"
              type="button"
              onClick={() => setIsCheckoutModalOpen(false)}
              className="bg-white hover:bg-[#FCFDF7] text-[#354B00] border border-[#4F7A0B]/20 font-bold text-sm py-3.5 px-4 rounded-xl transition cursor-pointer"
            >
              Back to Basket
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
