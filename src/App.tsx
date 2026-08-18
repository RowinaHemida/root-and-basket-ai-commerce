import React from 'react';
import { CartProvider, useCart } from './context/CartContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategorySection } from './components/CategorySection';
import { FeaturedSection } from './components/FeaturedSection';
import { ValueProposition } from './components/ValueProposition';
import { ShopView } from './components/ShopView';
import { ProductDetails } from './components/ProductDetails';
import { OffersSection } from './components/OffersSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutNoticeModal } from './components/CheckoutNoticeModal';
import { AiAssistantModal } from './components/AiAssistantModal';
import { Toast } from './components/Toast';
import { Footer } from './components/Footer';

const AppContent: React.FC = () => {
  const { activePage } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFDF7] text-[#1E2704]">
      {/* Fixed / Sticky Header */}
      <Header />

      {/* Main Content Area based on Active Page */}
      <main className="flex-1">
        {activePage === 'home' && (
          <div className="animate-in fade-in duration-200">
            <Hero />
            <CategorySection showTitle={true} isStandalonePage={false} />
            <FeaturedSection />
            <ValueProposition />
          </div>
        )}

        {activePage === 'shop' && (
          <div className="animate-in fade-in duration-200">
            <ShopView />
          </div>
        )}

        {activePage === 'categories' && (
          <div className="animate-in fade-in duration-200">
            <CategorySection showTitle={true} isStandalonePage={true} />
            <ValueProposition />
          </div>
        )}

        {activePage === 'offers' && (
          <div className="animate-in fade-in duration-200">
            <OffersSection isStandalonePage={true} />
          </div>
        )}

        {activePage === 'product-details' && (
          <div className="animate-in fade-in duration-200">
            <ProductDetails />
          </div>
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer />

      {/* Checkout Notice Modal */}
      <CheckoutNoticeModal />

      {/* AI Shopping Assistant Modal */}
      <AiAssistantModal />

      {/* Global Toast */}
      <Toast />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
