export interface Product {
  id: string;
  name: string;
  category: 'wash-wear' | 'cotton' | 'lawn' | 'embroidered' | 'khaddar' | 'unstitched' | 'kurta';
  price: number;
  discountPrice?: number;
  description: string;
  image?: string;
  images: string[];
  features: string[];
  isFeatured?: boolean;
  isFlashSale?: boolean;
  discount?: number;
  rating?: number;
  reviews?: number;
  sizes?: string[];
  fabric?: string;
  sku?: string;
  status?: 'active' | 'draft' | 'out_of_stock';
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  customizations?: {
    measurements?: Record<string, string>;
    fabric?: string;
    notes?: string;
  };
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  customer: {
    name: string;
    phone: string;
    email: string;
    address: string;
    city: string;
  };
  paymentMethod: string;
  date: string;
}

export interface SliderItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  badge: string;
  cta: string;
  isActive: boolean;
}

export interface ShopSettings {
  shopName: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  logo: string;
  facebook: string;
  instagram: string;
  tiktok: string;
  minFreeDelivery: number;
  deliveryFee: number;
  openingHours: string;
  closingHours: string;
  sundayOpen: string;
  sundayClose: string;
  announcement: string;
  currency: string;
}
