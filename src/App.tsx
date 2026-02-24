import { useState, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import ProductCard from './components/ProductCard';
import { Cart } from './components/Cart';
import { SideMenu } from './components/SideMenu';
import { FlashSaleTimer } from './components/FlashSaleTimer';
import { Filter } from './components/Filter';
import { Checkout } from './components/Checkout';
import { Slider } from './components/Slider';
import TopBar from './components/TopBar';
import Wishlist from './components/Wishlist';
import ProductDetail from './components/ProductDetail';
import AdminDashboard from './components/AdminDashboard';
import SplashScreen from './components/SplashScreen';
import { products as initialProducts } from './data/products';
import { Product, CartItem, Order, SliderItem, ShopSettings } from './types';
import { Phone, Mail, MapPin, Facebook, Instagram, Star, Shirt, Gem, Layers, Truck, ShieldCheck, RotateCcw, Settings, Zap } from 'lucide-react';

const defaultSliders: SliderItem[] = [
  {
    id: 'sl-1',
    image: 'https://lh3.googleusercontent.com/d/1C0JPQI5UA4byjngDxaXsEKE1JGxK7T0E',
    title: 'Premium Shalwar Qameez',
    subtitle: 'Finest stitched men\'s collection in wash & wear fabric',
    badge: 'NEW ARRIVAL',
    cta: 'Shop Now',
    isActive: true,
  },
  {
    id: 'sl-2',
    image: 'https://lh3.googleusercontent.com/d/1h3QdnrxkNHTUno21RT0WMshKA6Mv4EWz',
    title: 'Wash & Wear Collection',
    subtitle: 'Premium quality fabric for everyday comfort',
    badge: 'BESTSELLER',
    cta: 'Explore',
    isActive: true,
  },
  {
    id: 'sl-3',
    image: 'https://lh3.googleusercontent.com/d/1WErk2sv_VxMm0fnPuLhIgbLeivY29Qd3',
    title: 'Cotton & Lawn Collection',
    subtitle: 'Breathable summer shalwar qameez for daily comfort',
    badge: 'TRENDING',
    cta: 'Shop Now',
    isActive: true,
  },
  {
    id: 'sl-4',
    image: 'https://lh3.googleusercontent.com/d/12kpYS2U54bQ_WB0BWbbw00gNis2RsvWQ',
    title: 'Embroidered Collection',
    subtitle: 'Elegant hand embroidered designs for special occasions',
    badge: 'EXCLUSIVE',
    cta: 'View Collection',
    isActive: true,
  },
  {
    id: 'sl-5',
    image: 'https://lh3.googleusercontent.com/d/1ced5PHG_SEepinvd4zUE_KEKZCTpOk4U',
    title: 'Wedding & Formal Wear',
    subtitle: 'Royal designs for your special moments',
    badge: 'PREMIUM',
    cta: 'Shop Now',
    isActive: true,
  },
];

const defaultShopSettings: ShopSettings = {
  shopName: 'MM Tailor & Cloth',
  tagline: 'Premium Men\'s Shalwar Qameez Collection',
  phone: '0335-9816508',
  whatsapp: '03359816508',
  email: 'info@mmtailorcloth.pk',
  address: 'Satar Choke Maula Bhai Wali Gali',
  city: 'Attock City',
  logo: '',
  facebook: 'https://facebook.com/mmtailorandcloth',
  instagram: 'https://instagram.com/mmtailorandcloth',
  tiktok: '',
  minFreeDelivery: 5000,
  deliveryFee: 200,
  openingHours: '10 AM',
  closingHours: '10 PM',
  sundayOpen: '12 PM',
  sundayClose: '8 PM',
  announcement: '🚚 Free Delivery on orders above Rs. 5,000! | 🧵 Custom Stitching Available',
  currency: 'Rs.',
};

const sampleOrders: Order[] = [
  {
    id: 'MM-1001', items: [], total: 18900, status: 'delivered',
    customer: { name: 'Ahmed Khan', phone: '+92 300 1234567', email: 'ahmed@email.com', address: 'Gulberg III', city: 'Lahore' },
    paymentMethod: 'Cash on Delivery', date: '2024-01-15',
  },
  {
    id: 'MM-1002', items: [], total: 8500, status: 'shipped',
    customer: { name: 'Usman Raza', phone: '+92 321 9876543', email: 'usman@email.com', address: 'DHA Phase 5', city: 'Karachi' },
    paymentMethod: 'Card Payment', date: '2024-01-18',
  },
  {
    id: 'MM-1003', items: [], total: 12500, status: 'processing',
    customer: { name: 'Ali Hassan', phone: '+92 333 1112233', email: 'ali@email.com', address: 'F-7 Markaz', city: 'Islamabad' },
    paymentMethod: 'Bank Transfer', date: '2024-01-20',
  },
  {
    id: 'MM-1004', items: [], total: 35000, status: 'pending',
    customer: { name: 'Bilal Malik', phone: '+92 345 5556677', email: 'bilal@email.com', address: 'Model Town', city: 'Lahore' },
    paymentMethod: 'Cash on Delivery', date: '2024-01-22',
  },
  {
    id: 'MM-1005', items: [], total: 6800, status: 'confirmed',
    customer: { name: 'Hamza Qadir', phone: '+92 312 4445566', email: 'hamza@email.com', address: 'Cantt Area', city: 'Rawalpindi' },
    paymentMethod: 'Cash on Delivery', date: '2024-01-23',
  },
];

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>(sampleOrders);
  const [sliders, setSliders] = useState<SliderItem[]>(defaultSliders);
  const [shopSettings, setShopSettings] = useState<ShopSettings>(defaultShopSettings);

  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('popular');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (selectedCategory !== 'all') filtered = filtered.filter(p => p.category === selectedCategory);
    if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case 'newest': filtered = [...filtered].reverse(); break;
      case 'priceLow': filtered = [...filtered].sort((a, b) => a.price - b.price); break;
      case 'priceHigh': filtered = [...filtered].sort((a, b) => b.price - a.price); break;
    }
    return filtered;
  }, [products, selectedCategory, searchQuery, sortBy, priceRange]);

  const flashSaleProducts = useMemo(() => products.filter(p => p.isFlashSale), [products]);
  const featuredProducts = useMemo(() => products.filter(p => p.isFeatured), [products]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { product, quantity: 1 }];
    });
  };

  const addToCartWithDetails = (product: Product, quantity: number, size?: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity, selectedSize: size || item.selectedSize } : item);
      return [...prev, { product, quantity, selectedSize: size }];
    });
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(item => item.product.id !== productId));

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity === 0) removeFromCart(productId);
    else setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantity } : item));
  };

  const toggleWishlist = (product: Product) => {
    setWishlist(prev => prev.find(p => p.id === product.id) ? prev.filter(p => p.id !== product.id) : [...prev, product]);
  };

  const isInWishlist = (productId: string) => wishlist.some(p => p.id === productId);

  const handleCheckout = () => { setIsCartOpen(false); setIsCheckoutOpen(true); };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const resetFilters = () => { setSortBy('popular'); setPriceRange([0, 100000]); setSelectedSizes([]); };

  const categoryLabels: Record<string, string> = {
    all: 'All Shalwar Qameez', 'wash-wear': 'Wash & Wear', cotton: 'Cotton', lawn: 'Lawn',
    embroidered: 'Embroidered', khaddar: 'Khaddar', unstitched: 'Unstitched Fabric', kurta: 'Kurta Pajama'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-amber-50/30">
      {/* Splash Screen */}
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Announcement Bar */}
      {shopSettings.announcement && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-[#0a1128] text-center py-1.5 text-[11px] font-bold tracking-wide">
          {shopSettings.announcement}
        </div>
      )}

      <Header
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onMenuClick={() => setIsMenuOpen(true)}
      />

      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} onNavigate={scrollToSection} />

      <Cart cartItems={cart} isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onUpdateQuantity={updateQuantity} onRemoveItem={removeFromCart} onCheckout={handleCheckout} />

      <Wishlist items={wishlist} isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} onRemove={(id) => setWishlist(prev => prev.filter(p => p.id !== id))} onAddToCart={addToCart} />

      <Filter isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} sortBy={sortBy} onSortChange={setSortBy} priceRange={priceRange} onPriceRangeChange={setPriceRange} selectedSizes={selectedSizes} onSizesChange={setSelectedSizes} onReset={resetFilters} />

      <Checkout isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} cartItems={cart} />

      {selectedProduct && (
        <ProductDetail product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={addToCartWithDetails} onToggleWishlist={toggleWishlist} isInWishlist={isInWishlist(selectedProduct.id)} />
      )}

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        orders={orders}
        sliders={sliders}
        shopSettings={shopSettings}
        onUpdateProducts={setProducts}
        onUpdateOrders={setOrders}
        onUpdateSliders={setSliders}
        onUpdateShopSettings={setShopSettings}
      />

      {/* Slider */}
      <Slider slides={sliders} />

      {/* Top Bar */}
      <TopBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onFilterClick={() => setIsFilterOpen(true)}
        onViewChange={setViewMode}
        currentView={viewMode}
        totalProducts={filteredProducts.length}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Showcase - Men's Shalwar Qameez Types */}
        {selectedCategory === 'all' && !searchQuery && (
          <section id="categories" className="mb-14">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>Shop by Fabric</h2>
              <p className="text-gray-500 text-sm mt-1">Premium men's shalwar qameez in every fabric</p>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-3 rounded-full" />
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'wash-wear', label: 'Wash & Wear', icon: Shirt, image: 'https://lh3.googleusercontent.com/d/1C0JPQI5UA4byjngDxaXsEKE1JGxK7T0E', color: 'from-blue-900/80 to-[#0a1128]/80' },
                { id: 'embroidered', label: 'Embroidered', icon: Gem, image: 'https://lh3.googleusercontent.com/d/12kpYS2U54bQ_WB0BWbbw00gNis2RsvWQ', color: 'from-amber-900/80 to-[#0a1128]/80' },
                { id: 'cotton', label: 'Cotton', icon: Layers, image: 'https://lh3.googleusercontent.com/d/1WErk2sv_VxMm0fnPuLhIgbLeivY29Qd3', color: 'from-green-900/80 to-[#0a1128]/80' },
              ].map(cat => {
                const Icon = cat.icon;
                return (
                  <button key={cat.id} onClick={() => setSelectedCategory(cat.id)} className="relative h-40 sm:h-48 rounded-2xl overflow-hidden group">
                    <img src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} group-hover:opacity-80 transition-opacity`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                      <Icon className="w-8 h-8 text-amber-400 mb-2" />
                      <span className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>{cat.label}</span>
                      <span className="text-xs text-amber-200 mt-1">View Collection →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Flash Sale */}
        {flashSaleProducts.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <section id="flash-sale" className="mb-14">
            <div className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-6 h-6 text-yellow-300" fill="currentColor" />
                    <h2 className="text-2xl sm:text-3xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>Flash Sale</h2>
                  </div>
                  <p className="text-red-100 text-sm">Limited time — grab them before they're gone!</p>
                </div>
                <FlashSaleTimer />
              </div>
            </div>
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {flashSaleProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} isInWishlist={isInWishlist(product.id)} viewMode={viewMode} onProductClick={setSelectedProduct} />
              ))}
            </div>
          </section>
        )}

        {/* Featured */}
        {featuredProducts.length > 0 && selectedCategory === 'all' && !searchQuery && (
          <section id="featured" className="mb-14">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-5 h-5 text-amber-500" fill="currentColor" />
                <h2 className="text-3xl font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>Featured Collection</h2>
                <Star className="w-5 h-5 text-amber-500" fill="currentColor" />
              </div>
              <p className="text-gray-500 text-sm">Handpicked premium shalwar qameez designs</p>
              <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-3 rounded-full" />
            </div>
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} isInWishlist={isInWishlist(product.id)} viewMode={viewMode} onProductClick={setSelectedProduct} />
              ))}
            </div>
          </section>
        )}

        {/* All Products */}
        <section id="products">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>
              {searchQuery ? `Results for "${searchQuery}"` : categoryLabels[selectedCategory] || 'All Products'}
            </h2>
            <p className="text-gray-500 text-sm mt-1">{filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} found</p>
            <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mt-3 rounded-full" />
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-4xl">😔</span></div>
              <p className="text-gray-500 text-lg font-medium">No products found</p>
              <p className="text-gray-400 text-sm mt-1">Try a different filter or category</p>
              <button onClick={() => { setSelectedCategory('all'); setSearchQuery(''); resetFilters(); }} className="mt-4 px-6 py-2 bg-amber-500 text-white rounded-lg font-semibold hover:bg-amber-600 transition-colors">Reset All</button>
            </div>
          ) : (
            <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={addToCart} onToggleWishlist={toggleWishlist} isInWishlist={isInWishlist(product.id)} viewMode={viewMode} onProductClick={setSelectedProduct} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Features Strip */}
      <section className="bg-gradient-to-r from-[#0a1128] via-[#0d1a3a] to-[#0a1128] py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Truck, title: 'Free Delivery', desc: `Orders above ${shopSettings.currency} ${shopSettings.minFreeDelivery.toLocaleString()}` },
              { icon: ShieldCheck, title: '100% Authentic', desc: 'Premium quality fabric' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '7-day return policy' },
              { icon: Phone, title: '24/7 Support', desc: 'WhatsApp & Call' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="text-center">
                  <div className="w-14 h-14 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-amber-500/30">
                    <Icon className="w-7 h-7 text-amber-400" />
                  </div>
                  <h4 className="text-white font-bold text-sm">{item.title}</h4>
                  <p className="text-amber-200/60 text-xs mt-1">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gradient-to-b from-[#0a1128] to-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-[#0a1128] font-black text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>MM</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>{shopSettings.shopName}</h3>
                  <p className="text-amber-300/60 text-xs tracking-widest uppercase">Since 2010</p>
                </div>
              </div>
              <p className="text-amber-100/60 text-sm leading-relaxed mb-5">{shopSettings.tagline}. Premium stitched men's shalwar qameez in all fabrics — wash & wear, cotton, lawn, khaddar & embroidered.</p>
              <div className="flex gap-3">
                {[Facebook, Instagram].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 bg-white/10 hover:bg-amber-500 rounded-xl flex items-center justify-center transition-all border border-white/10">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-amber-400 mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
              <div className="space-y-4">
                {[
                  { icon: Phone, text: shopSettings.phone },
                  { icon: Mail, text: shopSettings.email },
                  { icon: MapPin, text: `${shopSettings.address}, ${shopSettings.city}` },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-amber-500/15 rounded-lg flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-amber-400" /></div>
                      <span className="text-amber-100/70 text-sm">{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-amber-400 mb-5 text-sm uppercase tracking-wider">Opening Hours</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-amber-100/70">
                  <span>Monday – Saturday</span>
                  <span className="text-amber-300 font-medium">{shopSettings.openingHours} – {shopSettings.closingHours}</span>
                </div>
                <div className="flex justify-between text-amber-100/70">
                  <span>Sunday</span>
                  <span className="text-amber-300 font-medium">{shopSettings.sundayOpen} – {shopSettings.sundayClose}</span>
                </div>
                <div className="mt-5 p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                  <p className="text-amber-200 text-xs">🧵 <strong className="text-amber-400">Custom Stitching</strong> available — bring your own fabric or choose from our collection</p>
                </div>
                <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20">
                  <p className="text-amber-200 text-xs">🚚 <strong className="text-amber-400">Free Delivery</strong> on all orders above {shopSettings.currency} {shopSettings.minFreeDelivery.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 text-center">
            <p className="text-amber-200/40 text-xs">© 2024 {shopSettings.shopName}. All rights reserved. | {shopSettings.tagline}</p>
          </div>
        </div>
      </footer>

      {/* Admin FAB */}
      <button
        onClick={() => setIsAdminOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-gradient-to-br from-[#0a1128] to-[#1a2744] text-amber-400 rounded-full shadow-2xl shadow-[#0a1128]/50 flex items-center justify-center hover:scale-110 transition-all border-2 border-amber-500/30"
        title="Admin Dashboard"
      >
        <Settings className="w-6 h-6" />
      </button>
    </div>
  );
}
