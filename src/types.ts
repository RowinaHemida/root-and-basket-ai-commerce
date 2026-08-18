export type ProductCategory = 'vegetables' | 'fruits' | 'herbs' | 'organic' | 'all';

export interface Product {
  id: string;
  name: string;
  category: 'vegetables' | 'fruits' | 'herbs' | 'organic';
  price: number;
  originalPrice?: number;
  unit: string;
  image: string;
  shortDescription: string;
  description: string;
  availability: boolean;
  stockCount: number;
  featured: boolean;
  isOffer?: boolean;
  offerBadge?: string;
  origin?: string;
  storageAdvice?: string;
  nutritionalHighlights?: string[];
  organicCertified?: boolean;
}

export interface CategoryInfo {
  id: ProductCategory;
  name: string;
  displayName: string;
  description: string;
  image: string;
  itemCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export interface FilterState {
  search: string;
  category: ProductCategory;
  sort: SortOption;
  onlyOrganic: boolean;
  onlyInStock: boolean;
  onlyOffers: boolean;
}

export type ActivePage = 'home' | 'shop' | 'categories' | 'offers' | 'product-details';

export interface ToastNotification {
  id: string;
  message: string;
  productName?: string;
  productImage?: string;
  quantity?: number;
}

export interface AiRecommendation {
  product: Product;
  reason: string;
}

export interface AiAssistantResponse {
  message: string;
  recommendations: AiRecommendation[];
  followUpQuestion?: string | null;
  error?: string;
}
