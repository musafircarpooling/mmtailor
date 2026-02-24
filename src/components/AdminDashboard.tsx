import { useState } from 'react';
import {
  X, Package, ShoppingBag, Users, TrendingUp, DollarSign, Eye, Pencil, Trash2,
  Search, BarChart3, Clock, CheckCircle, Truck, AlertCircle, Settings, Image,
  Plus, Save, ChevronRight, Star, ToggleLeft, ToggleRight, ArrowUp, ArrowDown,
  Phone, Mail, MapPin, Globe, Hash, XCircle
} from 'lucide-react';
import { Product, Order, SliderItem, ShopSettings } from '../types';
import ImageUploader from './ImageUploader';

interface AdminDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  orders: Order[];
  sliders: SliderItem[];
  shopSettings: ShopSettings;
  onUpdateProducts: (products: Product[]) => void;
  onUpdateOrders: (orders: Order[]) => void;
  onUpdateSliders: (sliders: SliderItem[]) => void;
  onUpdateShopSettings: (settings: ShopSettings) => void;
}

type Section = 'overview' | 'products' | 'orders' | 'sliders' | 'settings';

const defaultProduct: Product = {
  id: '', name: '', category: 'wash-wear', price: 0, description: '',
  images: [], features: [], isFeatured: false, isFlashSale: false, discount: 0,
  rating: 4.5, reviews: 0, sizes: ['S', 'M', 'L', 'XL'], fabric: '', sku: '', status: 'active',
};

const defaultSlider: SliderItem = {
  id: '', image: '', title: '', subtitle: '', badge: 'NEW', cta: 'Shop Now', isActive: true,
};

export default function AdminDashboard({
  isOpen, onClose, products, orders, sliders, shopSettings,
  onUpdateProducts, onUpdateOrders, onUpdateSliders, onUpdateShopSettings,
}: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState<Section>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [showProductForm, setShowProductForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [showSliderForm, setShowSliderForm] = useState(false);
  const [editSlider, setEditSlider] = useState<SliderItem | null>(null);
  const [productForm, setProductForm] = useState<Product>(defaultProduct);
  const [sliderForm, setSliderForm] = useState<SliderItem>(defaultSlider);
  const [featureInput, setFeatureInput] = useState('');
  const [settings, setSettings] = useState<ShopSettings>(shopSettings);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [orderFilter, setOrderFilter] = useState('all');
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const filteredProducts = products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredOrders = orderFilter === 'all' ? orders : orders.filter(o => o.status === orderFilter);

  // ===== PRODUCT CRUD =====
  const openAddProduct = () => {
    setEditProduct(null);
    setProductForm({ ...defaultProduct, id: 'RT-' + Date.now() });
    setShowProductForm(true);
  };
  const openEditProduct = (p: Product) => {
    setEditProduct(p);
    setProductForm({ ...p });
    setShowProductForm(true);
  };
  const saveProduct = () => {
    if (!productForm.name || !productForm.price) return;
    const pf = { ...productForm, image: productForm.images[0] || productForm.image };
    if (editProduct) {
      onUpdateProducts(products.map(p => p.id === editProduct.id ? pf : p));
    } else {
      onUpdateProducts([...products, pf]);
    }
    setShowProductForm(false);
    setEditProduct(null);
  };
  const deleteProduct = (id: string) => {
    onUpdateProducts(products.filter(p => p.id !== id));
    setDeleteConfirm(null);
  };
  const addFeature = () => {
    if (featureInput.trim()) {
      setProductForm(f => ({ ...f, features: [...f.features, featureInput.trim()] }));
      setFeatureInput('');
    }
  };
  const removeFeature = (i: number) => {
    setProductForm(f => ({ ...f, features: f.features.filter((_, idx) => idx !== i) }));
  };
  // Image upload handled by ImageUploader component

  // ===== SLIDER CRUD =====
  const openAddSlider = () => {
    setEditSlider(null);
    setSliderForm({ ...defaultSlider, id: 'SL-' + Date.now() });
    setShowSliderForm(true);
  };
  const openEditSlider = (s: SliderItem) => {
    setEditSlider(s);
    setSliderForm({ ...s });
    setShowSliderForm(true);
  };
  const saveSlider = () => {
    if (!sliderForm.title || !sliderForm.image) return;
    if (editSlider) {
      onUpdateSliders(sliders.map(s => s.id === editSlider.id ? sliderForm : s));
    } else {
      onUpdateSliders([...sliders, sliderForm]);
    }
    setShowSliderForm(false);
    setEditSlider(null);
  };
  const deleteSlider = (id: string) => {
    onUpdateSliders(sliders.filter(s => s.id !== id));
    setDeleteConfirm(null);
  };
  const toggleSliderActive = (id: string) => {
    onUpdateSliders(sliders.map(s => s.id === id ? { ...s, isActive: !s.isActive } : s));
  };
  const moveSlider = (idx: number, dir: 'up' | 'down') => {
    const arr = [...sliders];
    const swap = dir === 'up' ? idx - 1 : idx + 1;
    if (swap < 0 || swap >= arr.length) return;
    [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
    onUpdateSliders(arr);
  };

  // ===== ORDER CRUD =====
  const updateOrderStatus = (id: string, status: Order['status']) => {
    onUpdateOrders(orders.map(o => o.id === id ? { ...o, status } : o));
  };
  const deleteOrder = (id: string) => {
    onUpdateOrders(orders.filter(o => o.id !== id));
    setDeleteConfirm(null);
  };

  // ===== SETTINGS =====
  const saveSettings = () => {
    onUpdateShopSettings(settings);
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2000);
  };

  if (!isOpen) return null;

  const sideItems: { id: Section; label: string; icon: typeof Package; count?: number }[] = [
    { id: 'overview', label: 'Dashboard', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package, count: products.length },
    { id: 'orders', label: 'Orders', icon: ShoppingBag, count: orders.length },
    { id: 'sliders', label: 'Slider Banners', icon: Image, count: sliders.length },
    { id: 'settings', label: 'Shop Setup', icon: Settings },
  ];

  return (
    <div className="fixed inset-0 z-[70] overflow-hidden">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose} />

      <div className="absolute inset-0 sm:inset-2 md:inset-3 bg-gray-50 sm:rounded-2xl overflow-hidden z-10 flex shadow-2xl">
        {/* Sidebar */}
        <div className="hidden sm:flex flex-col w-56 bg-gradient-to-b from-[#0a1128] via-[#0d1a3a] to-[#0a1128] flex-shrink-0 border-r border-amber-500/10">
          <div className="p-5 border-b border-amber-500/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="font-black text-sm text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>MM</span>
              </div>
              <div>
                <h2 className="font-bold text-amber-400 text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>MM Tailor & Cloth</h2>
                <p className="text-[9px] text-amber-200/40 tracking-widest uppercase">Admin Panel</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-1">
            {sideItems.map(item => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500/20 to-amber-500/5 text-amber-400 border border-amber-500/20'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.count !== undefined && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-amber-500/30 text-amber-300' : 'bg-white/10 text-gray-500'
                    }`}>{item.count}</span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-4 border-t border-amber-500/10">
            <button onClick={onClose} className="w-full flex items-center gap-2 px-4 py-2.5 text-red-400 hover:bg-red-500/10 rounded-xl text-sm font-medium transition-all">
              <X className="w-4 h-4" /> Close Panel
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header */}
          <div className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              {/* Mobile menu */}
              <div className="sm:hidden flex gap-1 overflow-x-auto">
                {sideItems.map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`p-2 rounded-lg flex-shrink-0 ${
                        activeSection === item.id ? 'bg-amber-100 text-amber-700' : 'text-gray-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
              <h1 className="hidden sm:block text-lg font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>
                {sideItems.find(s => s.id === activeSection)?.label}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                A
              </div>
              <button onClick={onClose} className="sm:hidden p-2 text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            {/* ============= OVERVIEW ============= */}
            {activeSection === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { label: 'Revenue', value: `Rs. ${totalRevenue.toLocaleString()}`, icon: DollarSign, gradient: 'from-emerald-500 to-green-600', iconBg: 'bg-emerald-100 text-emerald-600', up: '18%' },
                    { label: 'Orders', value: orders.length.toString(), icon: ShoppingBag, gradient: 'from-blue-500 to-indigo-600', iconBg: 'bg-blue-100 text-blue-600', up: '12%' },
                    { label: 'Products', value: products.length.toString(), icon: Package, gradient: 'from-purple-500 to-violet-600', iconBg: 'bg-purple-100 text-purple-600', up: '5%' },
                    { label: 'Customers', value: '2,450+', icon: Users, gradient: 'from-amber-500 to-orange-600', iconBg: 'bg-amber-100 text-amber-600', up: '22%' },
                  ].map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                        <div className="flex items-center justify-between mb-3">
                          <div className={`p-2.5 rounded-xl ${stat.iconBg}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="text-green-500 text-[10px] font-bold bg-green-50 px-2 py-0.5 rounded-full flex items-center gap-0.5">
                            <TrendingUp className="w-3 h-3" /> {stat.up}
                          </span>
                        </div>
                        <p className="text-xl font-black text-[#0a1128]">{stat.value}</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Quick Stats Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl p-5 text-white">
                    <Clock className="w-7 h-7 mb-2 opacity-80" />
                    <p className="text-3xl font-black">{pendingOrders}</p>
                    <p className="text-amber-100 text-xs mt-1">Pending</p>
                  </div>
                  <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-5 text-white">
                    <CheckCircle className="w-7 h-7 mb-2 opacity-80" />
                    <p className="text-3xl font-black">{completedOrders}</p>
                    <p className="text-green-100 text-xs mt-1">Delivered</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#0a1128] to-[#1a2744] rounded-2xl p-5 text-white">
                    <Truck className="w-7 h-7 mb-2 text-amber-400 opacity-80" />
                    <p className="text-3xl font-black text-amber-400">{orders.filter(o => o.status === 'shipped').length}</p>
                    <p className="text-amber-200/60 text-xs mt-1">In Transit</p>
                  </div>
                </div>

                {/* Recent Orders Table */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>Recent Orders</h3>
                    <button onClick={() => setActiveSection('orders')} className="text-xs text-amber-600 font-semibold hover:underline flex items-center gap-1">
                      View All <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50/80">
                          <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Order</th>
                          <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                          <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                          <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                          <th className="px-5 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {orders.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-5 py-10 text-center text-gray-400">
                              <ShoppingBag className="w-8 h-8 mx-auto mb-2 text-gray-300" />
                              <p className="text-xs">No orders yet</p>
                            </td>
                          </tr>
                        ) : (
                          orders.slice(0, 5).map(order => (
                            <tr key={order.id} className="hover:bg-amber-50/30 transition-colors">
                              <td className="px-5 py-3">
                                <span className="font-bold text-[#0a1128] text-xs">#{order.id}</span>
                                <p className="text-[10px] text-gray-400">{order.date}</p>
                              </td>
                              <td className="px-5 py-3">
                                <span className="text-xs font-medium text-gray-700">{order.customer.name}</span>
                                <p className="text-[10px] text-gray-400">{order.customer.city}</p>
                              </td>
                              <td className="px-5 py-3 font-bold text-[#0a1128] text-xs">Rs. {order.total.toLocaleString()}</td>
                              <td className="px-5 py-3"><StatusBadge status={order.status} /></td>
                              <td className="px-5 py-3">
                                <button onClick={() => setViewingOrder(order)} className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors">
                                  <Eye className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Top Products */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                  <h3 className="font-bold text-[#0a1128] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Top Products</h3>
                  <div className="space-y-3">
                    {products.filter(p => p.isFeatured).slice(0, 4).map((p, i) => (
                      <div key={p.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors">
                        <span className="text-xs font-bold text-gray-300 w-5">#{i + 1}</span>
                        <img src={p.images?.[0] || p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#0a1128] truncate">{p.name}</p>
                          <p className="text-[10px] text-gray-400">Rs. {p.price.toLocaleString()}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
                          <span className="text-[10px] font-bold text-gray-600">{p.rating}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ============= PRODUCTS ============= */}
            {activeSection === 'products' && !showProductForm && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                  <div className="relative flex-1 w-full sm:max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text" placeholder="Search products..."
                      value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 transition-colors"
                    />
                  </div>
                  <button onClick={openAddProduct} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl text-sm font-bold hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/20">
                    <Plus className="w-4 h-4" /> Add Product
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50/80">
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Product</th>
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Category</th>
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Price</th>
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Tags</th>
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                          <th className="px-4 py-3 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {filteredProducts.map(product => (
                          <tr key={product.id} className="hover:bg-amber-50/30 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img src={product.images?.[0] || product.image} alt={product.name} className="w-11 h-11 rounded-xl object-cover flex-shrink-0 border border-gray-100" />
                                <div className="min-w-0">
                                  <p className="font-bold text-[#0a1128] text-xs truncate max-w-[150px]">{product.name}</p>
                                  <p className="text-[10px] text-gray-400">{product.sku}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${
                                product.category === 'wash-wear' ? 'bg-blue-50 text-blue-600' :
                                product.category === 'cotton' ? 'bg-green-50 text-green-600' :
                                product.category === 'lawn' ? 'bg-cyan-50 text-cyan-600' :
                                product.category === 'embroidered' ? 'bg-amber-50 text-amber-600' :
                                product.category === 'khaddar' ? 'bg-orange-50 text-orange-600' :
                                product.category === 'unstitched' ? 'bg-purple-50 text-purple-600' :
                                'bg-indigo-50 text-indigo-600'
                              }`}>
                                {product.category === 'wash-wear' ? 'Wash & Wear' :
                                 product.category === 'cotton' ? 'Cotton' :
                                 product.category === 'lawn' ? 'Lawn' :
                                 product.category === 'embroidered' ? 'Embroidered' :
                                 product.category === 'khaddar' ? 'Khaddar' :
                                 product.category === 'unstitched' ? 'Unstitched' : 'Kurta'}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <span className="font-bold text-[#0a1128] text-xs">Rs. {product.price.toLocaleString()}</span>
                              {product.discount ? <span className="ml-1 text-[9px] text-red-500 font-bold">-{product.discount}%</span> : null}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-1 flex-wrap">
                                {product.isFeatured && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">Featured</span>}
                                {product.isFlashSale && <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-red-100 text-red-600">Flash</span>}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />Active
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1">
                                <button onClick={() => openEditProduct(product)} className="p-1.5 hover:bg-amber-50 rounded-lg text-amber-500 transition-colors" title="Edit">
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button onClick={() => setDeleteConfirm(`product-${product.id}`)} className="p-1.5 hover:bg-red-50 rounded-lg text-red-400 transition-colors" title="Delete">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              {deleteConfirm === `product-${product.id}` && (
                                <div className="absolute mt-1 bg-white border border-red-200 rounded-xl p-3 shadow-xl z-20 right-4">
                                  <p className="text-xs font-medium text-gray-700 mb-2">Delete this product?</p>
                                  <div className="flex gap-2">
                                    <button onClick={() => deleteProduct(product.id)} className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg font-bold">Yes</button>
                                    <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-bold">No</button>
                                  </div>
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-5 py-3 border-t border-gray-100 bg-gray-50/50">
                    <p className="text-xs text-gray-500">{filteredProducts.length} of {products.length} products</p>
                  </div>
                </div>
              </div>
            )}

            {/* ============= PRODUCT FORM ============= */}
            {activeSection === 'products' && showProductForm && (
              <div className="max-w-2xl mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {editProduct ? 'Edit Product' : 'Add New Product'}
                  </h3>
                  <button onClick={() => setShowProductForm(false)} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Basic Info */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Basic Info</h4>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Product Name *</label>
                    <input type="text" value={productForm.name} onChange={e => setProductForm(f => ({ ...f, name: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="e.g. Premium Embroidered Kurta" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Category *</label>
                      <select value={productForm.category} onChange={e => setProductForm(f => ({ ...f, category: e.target.value as Product['category'] }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-white">
                        <option value="wash-wear">Wash & Wear</option>
                        <option value="cotton">Cotton</option>
                        <option value="lawn">Lawn</option>
                        <option value="embroidered">Embroidered</option>
                        <option value="khaddar">Khaddar</option>
                        <option value="unstitched">Unstitched</option>
                        <option value="kurta">Kurta</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">SKU</label>
                      <input type="text" value={productForm.sku || ''} onChange={e => setProductForm(f => ({ ...f, sku: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="RT-XXX-001" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Description</label>
                    <textarea rows={3} value={productForm.description} onChange={e => setProductForm(f => ({ ...f, description: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 resize-none" placeholder="Describe the product..." />
                  </div>
                </div>

                {/* Pricing */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Pricing & Details</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Price (Rs.) *</label>
                      <input type="number" value={productForm.price || ''} onChange={e => setProductForm(f => ({ ...f, price: Number(e.target.value) }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="0" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Discount %</label>
                      <input type="number" value={productForm.discount || ''} onChange={e => setProductForm(f => ({ ...f, discount: Number(e.target.value) }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="0" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Fabric</label>
                    <input type="text" value={productForm.fabric || ''} onChange={e => setProductForm(f => ({ ...f, fabric: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="e.g. Pure Cotton" />
                  </div>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <button type="button" onClick={() => setProductForm(f => ({ ...f, isFeatured: !f.isFeatured }))}
                        className={`${productForm.isFeatured ? 'text-amber-500' : 'text-gray-300'}`}>
                        {productForm.isFeatured ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                      </button>
                      <span className="text-xs font-medium text-gray-600">Featured</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <button type="button" onClick={() => setProductForm(f => ({ ...f, isFlashSale: !f.isFlashSale }))}
                        className={`${productForm.isFlashSale ? 'text-red-500' : 'text-gray-300'}`}>
                        {productForm.isFlashSale ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                      </button>
                      <span className="text-xs font-medium text-gray-600">Flash Sale</span>
                    </label>
                  </div>
                </div>

                {/* Sizes */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Sizes</h4>
                  <div className="flex flex-wrap gap-2">
                    {['S', 'M', 'L', 'XL', 'XXL', 'Custom', '2-3Y', '4-5Y', '6-7Y', '8-10Y', '11-12Y'].map(size => (
                      <button key={size} onClick={() => {
                        setProductForm(f => ({
                          ...f,
                          sizes: f.sizes?.includes(size) ? f.sizes.filter(s => s !== size) : [...(f.sizes || []), size]
                        }));
                      }} className={`px-3 py-1.5 text-xs font-bold rounded-lg border-2 transition-all ${
                        productForm.sizes?.includes(size) ? 'border-amber-500 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-400 hover:border-gray-300'
                      }`}>{size}</button>
                    ))}
                  </div>
                </div>

                {/* Images */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <ImageUploader
                    images={productForm.images}
                    onImagesChange={(newImages) => setProductForm(f => ({ ...f, images: newImages }))}
                    maxImages={5}
                    label="Product Images (max 5)"
                    showCoverBadge={true}
                    compressQuality={0.75}
                    maxWidth={1200}
                    maxHeight={1200}
                  />
                </div>

                {/* Features */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Features</h4>
                  <div className="flex gap-2">
                    <input type="text" value={featureInput} onChange={e => setFeatureInput(e.target.value)} placeholder="Add a feature..."
                      onKeyDown={e => e.key === 'Enter' && addFeature()}
                      className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    <button onClick={addFeature} className="px-4 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-bold hover:bg-amber-600">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {productForm.features.map((f, i) => (
                      <span key={i} className="flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold border border-amber-200">
                        {f}
                        <button onClick={() => removeFeature(i)} className="hover:text-red-500"><XCircle className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Save */}
                <div className="flex gap-3">
                  <button onClick={saveProduct} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-amber-500/20 hover:from-amber-600 hover:to-amber-700">
                    <Save className="w-4 h-4" /> {editProduct ? 'Update Product' : 'Save Product'}
                  </button>
                  <button onClick={() => setShowProductForm(false)} className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold text-sm hover:bg-gray-200">
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {/* ============= ORDERS ============= */}
            {activeSection === 'orders' && (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'].map(f => (
                    <button key={f} onClick={() => setOrderFilter(f)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all capitalize ${
                        orderFilter === f ? 'bg-[#0a1128] text-amber-400 shadow-lg' : 'bg-white text-gray-500 border border-gray-200 hover:border-amber-400'
                      }`}>{f === 'all' ? 'All Orders' : f}</button>
                  ))}
                </div>

                {filteredOrders.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                    <AlertCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm font-bold text-gray-400">No orders found</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredOrders.map(order => (
                      <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-bold text-[#0a1128] text-sm">#{order.id}</p>
                            <p className="text-[10px] text-gray-400">{order.date}</p>
                          </div>
                          <StatusBadge status={order.status} />
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                          <div>
                            <p className="text-xs font-medium text-gray-600">{order.customer.name}</p>
                            <p className="text-[10px] text-gray-400">{order.customer.city} • {order.paymentMethod}</p>
                          </div>
                          <p className="font-bold text-[#0a1128] text-sm">Rs. {order.total.toLocaleString()}</p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50">
                          <select
                            value={order.status}
                            onChange={e => updateOrderStatus(order.id, e.target.value as Order['status'])}
                            className="flex-1 text-xs px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-amber-500 bg-white font-medium"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                          <button onClick={() => setViewingOrder(order)} className="p-2 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors" title="View Details">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => setDeleteConfirm(`order-${order.id}`)} className="p-2 hover:bg-red-50 rounded-lg text-red-400 transition-colors" title="Delete">
                            <Trash2 className="w-4 h-4" />
                          </button>
                          {deleteConfirm === `order-${order.id}` && (
                            <div className="absolute mt-1 bg-white border border-red-200 rounded-xl p-3 shadow-xl z-20">
                              <p className="text-xs font-medium text-gray-700 mb-2">Delete order?</p>
                              <div className="flex gap-2">
                                <button onClick={() => deleteOrder(order.id)} className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg font-bold">Yes</button>
                                <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-lg font-bold">No</button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ============= SLIDERS ============= */}
            {activeSection === 'sliders' && !showSliderForm && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-500">{sliders.length} banner{sliders.length !== 1 ? 's' : ''} total</p>
                  <button onClick={openAddSlider} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl text-sm font-bold hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-500/20">
                    <Plus className="w-4 h-4" /> Add Banner
                  </button>
                </div>

                <div className="space-y-3">
                  {sliders.map((slide, idx) => (
                    <div key={slide.id} className={`bg-white rounded-2xl shadow-sm border overflow-hidden ${slide.isActive ? 'border-green-200' : 'border-gray-200 opacity-60'}`}>
                      <div className="flex">
                        <div className="w-32 sm:w-48 h-28 flex-shrink-0 relative">
                          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#0a1128]/60 to-transparent" />
                          <span className="absolute top-2 left-2 text-[8px] font-bold px-1.5 py-0.5 bg-amber-500 text-white rounded">{slide.badge}</span>
                        </div>
                        <div className="flex-1 p-4 flex flex-col justify-between min-w-0">
                          <div>
                            <h4 className="font-bold text-[#0a1128] text-sm truncate">{slide.title}</h4>
                            <p className="text-[10px] text-gray-400 truncate mt-0.5">{slide.subtitle}</p>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <button onClick={() => toggleSliderActive(slide.id)} className={`text-xs font-bold flex items-center gap-1 ${slide.isActive ? 'text-green-500' : 'text-gray-400'}`}>
                              {slide.isActive ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                              {slide.isActive ? 'Active' : 'Inactive'}
                            </button>
                            <span className="text-gray-200">|</span>
                            <button onClick={() => moveSlider(idx, 'up')} disabled={idx === 0} className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"><ArrowUp className="w-3.5 h-3.5 text-gray-500" /></button>
                            <button onClick={() => moveSlider(idx, 'down')} disabled={idx === sliders.length - 1} className="p-1 hover:bg-gray-100 rounded disabled:opacity-30"><ArrowDown className="w-3.5 h-3.5 text-gray-500" /></button>
                            <span className="text-gray-200">|</span>
                            <button onClick={() => openEditSlider(slide)} className="p-1 hover:bg-amber-50 rounded text-amber-500"><Pencil className="w-3.5 h-3.5" /></button>
                            <button onClick={() => setDeleteConfirm(`slider-${slide.id}`)} className="p-1 hover:bg-red-50 rounded text-red-400"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                          {deleteConfirm === `slider-${slide.id}` && (
                            <div className="mt-2 bg-red-50 border border-red-200 rounded-xl p-3">
                              <p className="text-xs font-medium text-red-700 mb-2">Delete this banner?</p>
                              <div className="flex gap-2">
                                <button onClick={() => deleteSlider(slide.id)} className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg font-bold">Yes, Delete</button>
                                <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1 bg-white text-gray-600 text-xs rounded-lg font-bold border">Cancel</button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {sliders.length === 0 && (
                  <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                    <Image className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm font-bold text-gray-400 mb-1">No banners yet</p>
                    <p className="text-[10px] text-gray-300 mb-4">Add slider banners to showcase collections</p>
                    <button onClick={openAddSlider} className="px-4 py-2 bg-amber-500 text-white rounded-xl text-xs font-bold">
                      <Plus className="w-3 h-3 inline mr-1" /> Add Your First Banner
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* ============= SLIDER FORM ============= */}
            {activeSection === 'sliders' && showSliderForm && (
              <div className="max-w-lg mx-auto space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {editSlider ? 'Edit Banner' : 'Add New Banner'}
                  </h3>
                  <button onClick={() => setShowSliderForm(false)} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  {/* Banner Preview */}
                  {sliderForm.image && (
                    <div className="relative h-40 rounded-xl overflow-hidden border border-gray-100">
                      <img src={sliderForm.image} alt="Preview" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#0a1128]/80 to-transparent flex items-center p-5">
                        <div>
                          <span className="text-[8px] font-bold px-1.5 py-0.5 bg-amber-500 text-white rounded mb-1 inline-block">{sliderForm.badge}</span>
                          <h4 className="text-white font-bold text-sm">{sliderForm.title || 'Title Preview'}</h4>
                          <p className="text-amber-200/70 text-[10px]">{sliderForm.subtitle || 'Subtitle preview'}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  {/* Banner Image Upload */}
                  <ImageUploader
                    images={sliderForm.image ? [sliderForm.image] : []}
                    onImagesChange={(imgs) => setSliderForm(f => ({ ...f, image: imgs[0] || '' }))}
                    single={true}
                    label="Banner Image"
                    showCoverBadge={false}
                    compressQuality={0.8}
                    maxWidth={1920}
                    maxHeight={800}
                  />
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Title *</label>
                    <input type="text" value={sliderForm.title} onChange={e => setSliderForm(f => ({ ...f, title: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="Collection Title" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Subtitle</label>
                    <input type="text" value={sliderForm.subtitle} onChange={e => setSliderForm(f => ({ ...f, subtitle: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="Description text" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Badge</label>
                      <select value={sliderForm.badge} onChange={e => setSliderForm(f => ({ ...f, badge: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-white">
                        {['NEW ARRIVAL', 'EXCLUSIVE', 'BESTSELLER', 'TRENDING', 'SALE', 'PREMIUM', 'LIMITED'].map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Button Text</label>
                      <input type="text" value={sliderForm.cta} onChange={e => setSliderForm(f => ({ ...f, cta: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <button type="button" onClick={() => setSliderForm(f => ({ ...f, isActive: !f.isActive }))}
                      className={`${sliderForm.isActive ? 'text-green-500' : 'text-gray-300'}`}>
                      {sliderForm.isActive ? <ToggleRight className="w-6 h-6" /> : <ToggleLeft className="w-6 h-6" />}
                    </button>
                    <span className="text-xs font-medium text-gray-600">Active</span>
                  </label>
                </div>

                <div className="flex gap-3">
                  <button onClick={saveSlider} className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-sm shadow-lg">
                    <Save className="w-4 h-4" /> {editSlider ? 'Update Banner' : 'Save Banner'}
                  </button>
                  <button onClick={() => setShowSliderForm(false)} className="px-6 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold text-sm">Cancel</button>
                </div>
              </div>
            )}

            {/* ============= SHOP SETUP ============= */}
            {activeSection === 'settings' && (
              <div className="max-w-2xl mx-auto space-y-5">
                {settingsSaved && (
                  <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-3 flex items-center gap-2 text-sm font-medium animate-pulse">
                    <CheckCircle className="w-4 h-4" /> Settings saved successfully!
                  </div>
                )}

                {/* Shop Info */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5" /> Shop Information
                  </h4>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Shop Name</label>
                    <input type="text" value={settings.shopName} onChange={e => setSettings(s => ({ ...s, shopName: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Tagline</label>
                    <input type="text" value={settings.tagline} onChange={e => setSettings(s => ({ ...s, tagline: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <ImageUploader
                      images={settings.logo ? [settings.logo] : []}
                      onImagesChange={(imgs) => setSettings(s => ({ ...s, logo: imgs[0] || '' }))}
                      single={true}
                      label="Shop Logo"
                      showCoverBadge={false}
                      compressQuality={0.8}
                      maxWidth={400}
                      maxHeight={400}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Announcement Bar</label>
                    <input type="text" value={settings.announcement} onChange={e => setSettings(s => ({ ...s, announcement: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="e.g. Free delivery on all orders above Rs. 5000!" />
                  </div>
                </div>

                {/* Contact */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5" /> Contact Details
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Phone</label>
                      <input type="text" value={settings.phone} onChange={e => setSettings(s => ({ ...s, phone: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">WhatsApp</label>
                      <input type="text" value={settings.whatsapp} onChange={e => setSettings(s => ({ ...s, whatsapp: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Email</label>
                    <input type="text" value={settings.email} onChange={e => setSettings(s => ({ ...s, email: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Address</label>
                    <input type="text" value={settings.address} onChange={e => setSettings(s => ({ ...s, address: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">City</label>
                    <input type="text" value={settings.city} onChange={e => setSettings(s => ({ ...s, city: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Hash className="w-3.5 h-3.5" /> Social Media
                  </h4>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Facebook</label>
                    <input type="text" value={settings.facebook} onChange={e => setSettings(s => ({ ...s, facebook: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="https://facebook.com/..." />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Instagram</label>
                    <input type="text" value={settings.instagram} onChange={e => setSettings(s => ({ ...s, instagram: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="https://instagram.com/..." />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">TikTok</label>
                    <input type="text" value={settings.tiktok} onChange={e => setSettings(s => ({ ...s, tiktok: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" placeholder="https://tiktok.com/..." />
                  </div>
                </div>

                {/* Delivery & Hours */}
                <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5" /> Delivery & Hours
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Free Delivery Above (Rs.)</label>
                      <input type="number" value={settings.minFreeDelivery} onChange={e => setSettings(s => ({ ...s, minFreeDelivery: Number(e.target.value) }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Delivery Fee (Rs.)</label>
                      <input type="number" value={settings.deliveryFee} onChange={e => setSettings(s => ({ ...s, deliveryFee: Number(e.target.value) }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Mon–Sat Open</label>
                      <input type="text" value={settings.openingHours} onChange={e => setSettings(s => ({ ...s, openingHours: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Mon–Sat Close</label>
                      <input type="text" value={settings.closingHours} onChange={e => setSettings(s => ({ ...s, closingHours: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Sunday Open</label>
                      <input type="text" value={settings.sundayOpen} onChange={e => setSettings(s => ({ ...s, sundayOpen: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-gray-600 block mb-1">Sunday Close</label>
                      <input type="text" value={settings.sundayClose} onChange={e => setSettings(s => ({ ...s, sundayClose: e.target.value }))}
                        className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-600 block mb-1">Currency</label>
                    <select value={settings.currency} onChange={e => setSettings(s => ({ ...s, currency: e.target.value }))}
                      className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-white">
                      <option value="Rs.">Rs. (PKR)</option>
                      <option value="$">$ (USD)</option>
                      <option value="£">£ (GBP)</option>
                      <option value="AED">AED (Dirham)</option>
                    </select>
                  </div>
                </div>

                <button onClick={saveSettings} className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-amber-500/20 hover:from-amber-600 hover:to-amber-700 transition-all">
                  <Save className="w-4 h-4" /> Save All Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Order Detail Modal */}
      {viewingOrder && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setViewingOrder(null)} />
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#0a1128]" style={{ fontFamily: "'Playfair Display', serif" }}>Order #{viewingOrder.id}</h3>
              <button onClick={() => setViewingOrder(null)} className="p-1.5 hover:bg-gray-100 rounded-lg"><X className="w-4 h-4 text-gray-400" /></button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <StatusBadge status={viewingOrder.status} />
                <span className="text-xs text-gray-400">{viewingOrder.date}</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <h4 className="text-xs font-bold text-gray-400 uppercase">Customer</h4>
                <div className="space-y-1.5">
                  <p className="text-sm font-medium text-gray-700 flex items-center gap-2"><Users className="w-3.5 h-3.5 text-gray-400" /> {viewingOrder.customer.name}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" /> {viewingOrder.customer.phone}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-400" /> {viewingOrder.customer.email}</p>
                  <p className="text-xs text-gray-500 flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-gray-400" /> {viewingOrder.customer.address}, {viewingOrder.customer.city}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase mb-2">Payment</h4>
                <p className="text-sm font-medium text-gray-700">{viewingOrder.paymentMethod}</p>
              </div>
              <div className="border-t pt-3 flex items-center justify-between">
                <span className="text-sm font-bold text-gray-600">Total</span>
                <span className="text-lg font-black text-[#0a1128]">Rs. {viewingOrder.total.toLocaleString()}</span>
              </div>
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Update Status</label>
                <select value={viewingOrder.status} onChange={e => { updateOrderStatus(viewingOrder.id, e.target.value as Order['status']); setViewingOrder({ ...viewingOrder, status: e.target.value as Order['status'] }); }}
                  className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-white font-medium">
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { color: string; label: string }> = {
    pending: { color: 'bg-yellow-50 text-yellow-600 border-yellow-200', label: 'Pending' },
    confirmed: { color: 'bg-blue-50 text-blue-600 border-blue-200', label: 'Confirmed' },
    processing: { color: 'bg-purple-50 text-purple-600 border-purple-200', label: 'Processing' },
    shipped: { color: 'bg-indigo-50 text-indigo-600 border-indigo-200', label: 'Shipped' },
    delivered: { color: 'bg-green-50 text-green-600 border-green-200', label: 'Delivered' },
    cancelled: { color: 'bg-red-50 text-red-600 border-red-200', label: 'Cancelled' },
  };
  const c = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${c.color}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {c.label}
    </span>
  );
}
