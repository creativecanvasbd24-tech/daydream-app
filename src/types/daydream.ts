export type ScreenId =
  | 'splash'
  | 'welcome'
  | 'sign-up'
  | 'login'
  | 'forgot-password'
  | 'style-preferences'
  | 'favorite-colors'
  | 'favorite-brands'
  | 'size-fit'
  | 'budget-preferences'
  | 'onboarding-summary'
  | 'home-dashboard'
  | 'explore-fashion'
  | 'fashion-categories'
  | 'trending-collections'
  | 'search'
  | 'search-results'
  | 'filter-sort'
  | 'product-details'
  | 'product-reviews'
  | 'ai-stylist-home'
  | 'ai-stylist-chat'
  | 'occasion-selection'
  | 'outfit-preferences'
  | 'ai-processing'
  | 'outfit-recommendations'
  | 'outfit-details'
  | 'outfit-customization'
  | 'replace-clothing'
  | 'saved-outfits'
  | 'virtual-tryon-intro'
  | 'upload-photo'
  | 'photo-preview'
  | 'clothing-selection'
  | 'tryon-processing'
  | 'virtual-tryon-result'
  | 'before-after'
  | 'tryon-history'
  | 'my-wardrobe'
  | 'wardrobe-categories'
  | 'add-clothing'
  | 'clothing-details'
  | 'outfit-builder'
  | 'ai-wardrobe-matching'
  | 'outfit-planner'
  | 'monthly-calendar'
  | 'weekly-planner'
  | 'event-selection'
  | 'scheduled-outfit-details'
  | 'wishlist'
  | 'shopping-bag'
  | 'shipping-address'
  | 'delivery-options'
  | 'payment-method'
  | 'order-review'
  | 'checkout'
  | 'order-confirmation'
  | 'order-history'
  | 'track-order'
  | 'shopping-agent'
  | 'price-alerts'
  | 'notification-center'
  | 'my-profile'
  | 'edit-profile'
  | 'style-settings'
  | 'account-settings'
  | 'privacy-security'
  | 'help-support';

export type ScreenGroup =
  | 'Onboarding'
  | 'Home & Discovery'
  | 'AI Stylist'
  | 'Virtual Try-On'
  | 'Wardrobe'
  | 'Outfit Planner'
  | 'Shopping & Checkout'
  | 'Agent & Profile';

export type BottomNavTab = 'home' | 'explore' | 'stylist' | 'wardrobe' | 'profile';

export type UiViewState = 'default' | 'loading' | 'empty' | 'error';

export interface ScreenMeta {
  id: ScreenId;
  number: number;
  title: string;
  group: ScreenGroup;
  purpose: string;
  bottomTab?: BottomNavTab;
}

export interface ProductReview {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  fit: 'Runs Small' | 'True to Size' | 'Runs Large';
  sizePurchased: string;
  comment: string;
}

export interface ProductColorVariant {
  label: string;
  hex: string;
  image: string;
}

export interface Product {
  id: string;
  brand: string;
  name: string;
  category: 'Coats' | 'Tailoring' | 'Dresses' | 'Knitwear' | 'Footwear' | 'Bags';
  collection: string;
  price: number;
  originalPrice?: number;
  image: string;
  secondaryImage: string;
  colorName: string;
  colorHex: string;
  colorVariants?: ProductColorVariant[];
  sizes: string[];
  rating: number;
  reviewCount: number;
  fabric: string;
  fitNote: string;
  description: string;
  editorialTag?: string;
  reviews: ProductReview[];
}

export interface OutfitSlot {
  slot: 'Outerwear' | 'Top' | 'Bottom' | 'Footwear' | 'Bag';
  productId: string;
}

export interface OutfitLook {
  id: string;
  title: string;
  occasion: string;
  climate: string;
  matchScore: number;
  stylistNote: string;
  heroImage: string;
  slots: OutfitSlot[];
  saved: boolean;
}

export interface WardrobeItem {
  id: string;
  name: string;
  brand: string;
  category: 'Coats' | 'Tops' | 'Trousers' | 'Dresses' | 'Footwear' | 'Bags';
  color: string;
  season: string;
  wears: number;
  costPerWear: number;
  image: string;
  lastWorn: string;
}

export interface ScheduledEvent {
  id: string;
  dateLabel: string;
  dayNumber: number;
  dayShort: string;
  title: string;
  time: string;
  location: string;
  weather: string;
  outfitId: string;
}

export interface BagItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: 'Confirmed' | 'In Transit' | 'Delivered';
  total: number;
  items: { productId: string; size: string; quantity: number; price: number }[];
  eta: string;
  trackingStep: number;
}

export interface PriceAlert {
  id: string;
  productId: string;
  targetPrice: number;
  triggered: boolean;
  note: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
  targetScreen: ScreenId;
  category: 'Styling' | 'Price Drop' | 'Order' | 'Atelier';
}

export interface TryOnRecord {
  id: string;
  date: string;
  productId: string;
  fitVerdict: string;
  recommendedSize: string;
  beforeImage: string;
  afterImage: string;
  mode?: 'ai-draped' | 'analysis-only';
  requiresPaidKey?: boolean;
  notice?: string;
  fitScore?: number;
  suitsUser?: boolean;
  verdictHeadline?: string;
  colorHarmony?: string;
  cutAndSilhouette?: string;
  idealOccasions?: string[];
  stylingAdvice?: string;
}

export interface AgentRule {
  id: string;
  title: string;
  criteria: string;
  active: boolean;
  matchesFound: number;
}

export interface ChatMessage {
  id: string;
  sender: 'stylist' | 'user';
  text: string;
  time: string;
  recommendedOutfitId?: string;
}

export interface StylePreferencesState {
  archetypes: string[];
  colors: string[];
  brands: string[];
  topSize: string;
  bottomSize: string;
  shoeSize: string;
  fitPreference: 'Tailored' | 'Relaxed' | 'Sculpted';
  budgetMin: number;
  budgetMax: number;
}

export interface UserProfileState {
  name: string;
  handle: string;
  email: string;
  city: string;
  height: string;
  membershipTier: string;
  avatar: string;
}
