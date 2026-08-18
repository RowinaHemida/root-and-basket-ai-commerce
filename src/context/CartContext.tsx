import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, ProductCategory, ActivePage, ToastNotification } from '../types';
import { PRODUCTS_DATA } from '../data/products';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  deliveryFee: number;
  finalTotal: number;
  freeDeliveryThreshold: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedCategory: ProductCategory;
  setSelectedCategory: (category: ProductCategory) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  navigateToShopWithCategory: (category: ProductCategory) => void;
  openProductDetails: (productId: string) => void;
  toast: ToastNotification | null;
  dismissToast: () => void;
  isCheckoutModalOpen: boolean;
  setIsCheckoutModalOpen: (open: boolean) => void;
  isAiAssistantOpen: boolean;
  setIsAiAssistantOpen: (open: boolean) => void;
  aiAssistantQuery: string;
  setAiAssistantQuery: (query: string) => void;
  openAiAssistant: (initialQuery?: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'root_basket_cart_v1';
const FREE_DELIVERY_THRESHOLD = 35.0;
const STANDARD_DELIVERY_FEE = 3.99;

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // LocalStorage access error fallback
    }
    // Default initial mock cart item to make the initial UX friendly and immediately demonstrable
    const apple = PRODUCTS_DATA.find((p) => p.id === 'fresh-apples');
    const avocado = PRODUCTS_DATA.find((p) => p.id === 'organic-avocado');
    if (apple && avocado) {
      return [
        { product: apple, quantity: 2 },
        { product: avocado, quantity: 1 },
      ];
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<ActivePage>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toast, setToast] = useState<ToastNotification | null>(null);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);
  const [aiAssistantQuery, setAiAssistantQuery] = useState<string>('');

  const openAiAssistant = (initialQuery?: string) => {
    if (initialQuery !== undefined) {
      setAiAssistantQuery(initialQuery);
    }
    setIsAiAssistantOpen(true);
  };

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.warn('Unable to persist cart in local storage:', e);
    }
  }, [cart]);

  // Calculations
  const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = Number(
    cart.reduce((total, item) => total + item.product.price * item.quantity, 0).toFixed(2)
  );
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD || subtotal === 0 ? 0 : STANDARD_DELIVERY_FEE;
  const finalTotal = Number((subtotal + deliveryFee).toFixed(2));

  const showToast = (message: string, product?: Product, quantity?: number) => {
    const id = Date.now().toString();
    setToast({
      id,
      message,
      productName: product?.name,
      productImage: product?.image,
      quantity,
    });
  };

  const dismissToast = () => {
    setToast(null);
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 3200);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const addToCart = (product: Product, quantity = 1) => {
    if (!product.availability) return;
    if (quantity <= 0) return;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex] = {
          ...newCart[existingIndex],
          quantity: newCart[existingIndex].quantity + quantity,
        };
        return newCart;
      } else {
        return [...prevCart, { product, quantity }];
      }
    });

    showToast(`Added ${quantity} ${product.unit} of ${product.name} to basket`, product, quantity);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity };
        }
        return item;
      })
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const itemToRemove = prevCart.find((item) => item.product.id === productId);
      if (itemToRemove) {
        showToast(`Removed ${itemToRemove.product.name} from basket`);
      }
      return prevCart.filter((item) => item.product.id !== productId);
    });
  };

  const clearCart = () => {
    setCart([]);
    showToast('Basket cleared');
  };

  const navigateToShopWithCategory = (category: ProductCategory) => {
    setSelectedCategory(category);
    setActivePage('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openProductDetails = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        totalItemsCount,
        subtotal,
        deliveryFee,
        finalTotal,
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
        isCartOpen,
        setIsCartOpen,
        activePage,
        setActivePage,
        selectedProductId,
        setSelectedProductId,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        navigateToShopWithCategory,
        openProductDetails,
        toast,
        dismissToast,
        isCheckoutModalOpen,
        setIsCheckoutModalOpen,
        isAiAssistantOpen,
        setIsAiAssistantOpen,
        aiAssistantQuery,
        setAiAssistantQuery,
        openAiAssistant,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
