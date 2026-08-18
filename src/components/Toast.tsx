import React from 'react';
import { Check, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast, setIsCartOpen } = useCart();

  if (!toast) return null;

  return (
    <div className="fixed bottom-6 right-4 sm:right-6 z-50 max-w-sm w-full animate-in slide-in-from-bottom-5 duration-200">
      <div className="bg-[#1E2704] text-[#FCFDF7] rounded-2xl p-3.5 shadow-2xl border border-[#354B00] flex items-center gap-3">
        
        {/* Product image or success icon */}
        {toast.productImage ? (
          <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#354B00] shrink-0 border border-[#4F7A0B]">
            <img
              src={toast.productImage}
              alt=""
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          <div className="w-9 h-9 rounded-xl bg-[#4F7A0B] flex items-center justify-center shrink-0">
            <Check className="w-5 h-5 text-white stroke-[2.5]" />
          </div>
        )}

        {/* Text Details */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-white truncate">
            {toast.message}
          </p>
          <button
            onClick={() => {
              dismissToast();
              setIsCartOpen(true);
            }}
            className="text-[11px] text-[#A3D942] hover:underline font-bold mt-0.5 inline-block cursor-pointer"
          >
            View Basket →
          </button>
        </div>

        {/* Dismiss Button */}
        <button
          onClick={dismissToast}
          className="text-[#889965] hover:text-white p-1 rounded-md transition cursor-pointer"
          aria-label="Dismiss notification"
        >
          <X className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
};
