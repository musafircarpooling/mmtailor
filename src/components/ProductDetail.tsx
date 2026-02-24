import { useState } from 'react';
import { Heart, ShoppingBag, Star, ChevronLeft, ChevronRight, ZoomIn, Truck, ShieldCheck, RotateCcw, Minus, Plus, Share2, Ruler } from 'lucide-react';
import { Product } from '../types';
import ImageViewer from './ImageViewer';

interface ProductDetailProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, size?: string) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

export default function ProductDetail({
  product,
  isOpen,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
}: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'details' | 'reviews'>('description');

  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const handleAddToCart = () => {
    onAddToCart(product, quantity, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  if (!isOpen) return null;

  const categoryLabels: Record<string, string> = {
    'wash-wear': 'Wash & Wear', 'cotton': 'Cotton', 'lawn': 'Lawn',
    'embroidered': 'Embroidered', 'khaddar': 'Khaddar', 'unstitched': 'Unstitched', 'kurta': 'Kurta'
  };
  const categoryLabel = categoryLabels[product.category] || product.category;

  return (
    <>
      <div className="fixed inset-0 z-[60] overflow-hidden">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

        <div className="absolute inset-0 sm:inset-4 md:inset-6 lg:inset-10 bg-white rounded-none sm:rounded-2xl shadow-2xl overflow-hidden z-10 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white px-4 py-3 flex items-center justify-between flex-shrink-0">
            <button onClick={onClose} className="flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h2 className="text-sm font-bold text-amber-400 truncate max-w-[200px]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Product Details
            </h2>
            <div className="flex items-center gap-2">
              <button className="p-1.5 hover:bg-white/10 rounded-full transition-colors">
                <Share2 className="w-4 h-4 text-amber-400" />
              </button>
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-1.5 rounded-full transition-colors ${isInWishlist ? 'bg-red-500/20 text-red-400' : 'hover:bg-white/10 text-amber-400'}`}
              >
                <Heart className="w-4 h-4" fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto scrollbar-luxury">
            {/* Image Gallery */}
            <div className="relative bg-gradient-to-b from-gray-50 to-white">
              {/* Main Image */}
              <div className="relative h-[350px] sm:h-[420px] md:h-[480px] overflow-hidden group">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover cursor-zoom-in transition-transform duration-300"
                  onClick={() => setIsImageViewerOpen(true)}
                />
                {/* Zoom Overlay */}
                <div
                  className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all flex items-center justify-center cursor-zoom-in"
                  onClick={() => setIsImageViewerOpen(true)}
                >
                  <div className="bg-white/90 backdrop-blur-sm p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100 shadow-xl">
                    <ZoomIn className="w-6 h-6 text-navy-900" />
                  </div>
                </div>

                {/* Nav Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button onClick={prevImage} className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100">
                      <ChevronLeft className="w-5 h-5 text-navy-900" />
                    </button>
                    <button onClick={nextImage} className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all opacity-0 group-hover:opacity-100">
                      <ChevronRight className="w-5 h-5 text-navy-900" />
                    </button>
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {product.isFlashSale && (
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      🔥 {product.discount}% OFF
                    </span>
                  )}
                  {product.isFeatured && (
                    <span className="bg-amber-500 text-navy-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                      ⭐ Featured
                    </span>
                  )}
                </div>

                {/* Image Counter */}
                <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
                  {currentImageIndex + 1} / {product.images.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="flex gap-2 p-3 overflow-x-auto scrollbar-luxury">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden flex-shrink-0 transition-all duration-300 ${
                      index === currentImageIndex
                        ? 'ring-2 ring-amber-500 ring-offset-2 scale-105 shadow-lg'
                        : 'opacity-60 hover:opacity-100 hover:scale-105'
                    }`}
                  >
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="px-4 sm:px-6 py-5">
              {/* Category & SKU */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-amber-600 text-xs font-bold uppercase tracking-wider">{categoryLabel}</span>
                {product.sku && <span className="text-gray-400 text-[10px]">SKU: {product.sku}</span>}
              </div>

              {/* Name */}
              <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 leading-tight mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${star <= Math.floor(product.rating!) ? 'text-amber-400' : 'text-gray-300'}`}
                        fill={star <= Math.floor(product.rating!) ? 'currentColor' : 'none'}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-navy-900">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviews} reviews)</span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-end gap-3 mb-5 pb-5 border-b border-gray-100">
                <span className="text-3xl font-black text-amber-600">
                  Rs. {Math.round(discountedPrice).toLocaleString()}
                </span>
                {product.discount && (
                  <>
                    <span className="text-lg text-gray-400 line-through mb-0.5">
                      Rs. {product.price.toLocaleString()}
                    </span>
                    <span className="bg-red-100 text-red-600 text-xs font-bold px-2 py-1 rounded-full mb-1">
                      Save Rs. {Math.round(product.price - discountedPrice).toLocaleString()}
                    </span>
                  </>
                )}
              </div>

              {/* Fabric */}
              {product.fabric && (
                <div className="flex items-center gap-3 mb-4 p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                  <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Ruler className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">Fabric</span>
                    <p className="text-sm font-bold text-navy-900">{product.fabric}</p>
                  </div>
                </div>
              )}

              {/* Size Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-bold text-navy-900 uppercase tracking-wider">Select Size</span>
                    <button className="text-xs text-amber-600 font-semibold hover:underline flex items-center gap-1">
                      <Ruler className="w-3 h-3" /> Size Guide
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[50px] px-4 py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
                          selectedSize === size
                            ? 'bg-gradient-to-r from-navy-900 to-navy-800 text-amber-400 shadow-lg shadow-navy-900/30 scale-105'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-5">
                <span className="text-sm font-bold text-navy-900 uppercase tracking-wider mb-3 block">Quantity</span>
                <div className="inline-flex items-center bg-gray-100 rounded-xl border border-gray-200">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-gray-200 rounded-l-xl transition-colors"
                  >
                    <Minus className="w-4 h-4 text-gray-600" />
                  </button>
                  <span className="w-14 text-center font-bold text-lg text-navy-900">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-gray-200 rounded-r-xl transition-colors"
                  >
                    <Plus className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>

              {/* Features Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {product.features.map((feature, i) => (
                  <span key={i} className="px-3 py-1.5 bg-gradient-to-r from-amber-50 to-amber-100/50 text-amber-700 rounded-full text-xs font-semibold border border-amber-200/50">
                    ✦ {feature}
                  </span>
                ))}
              </div>

              {/* Tabs */}
              <div className="border-t border-gray-100 pt-5 mb-5">
                <div className="flex gap-1 mb-4 bg-gray-100 rounded-xl p-1">
                  {([
                    { id: 'description', label: 'Description' },
                    { id: 'details', label: 'Details' },
                    { id: 'reviews', label: `Reviews (${product.reviews || 0})` },
                  ] as const).map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 py-2.5 text-xs font-bold rounded-lg transition-all ${
                        activeTab === tab.id
                          ? 'bg-white text-navy-900 shadow-sm'
                          : 'text-gray-500 hover:text-gray-700'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {activeTab === 'description' && (
                  <p className="text-gray-600 text-sm leading-relaxed">{product.description}</p>
                )}

                {activeTab === 'details' && (
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-50">
                      <span className="text-sm text-gray-500">Category</span>
                      <span className="text-sm font-semibold text-navy-900">{categoryLabel}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-50">
                      <span className="text-sm text-gray-500">Fabric</span>
                      <span className="text-sm font-semibold text-navy-900">{product.fabric || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-50">
                      <span className="text-sm text-gray-500">Available Sizes</span>
                      <span className="text-sm font-semibold text-navy-900">{product.sizes?.join(', ') || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-50">
                      <span className="text-sm text-gray-500">SKU</span>
                      <span className="text-sm font-semibold text-navy-900">{product.sku || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-sm text-gray-500">Condition</span>
                      <span className="text-sm font-semibold text-green-600">Brand New</span>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {/* Rating Summary */}
                    <div className="flex items-center gap-4 p-4 bg-amber-50 rounded-xl">
                      <div className="text-center">
                        <span className="text-4xl font-black text-navy-900">{product.rating || 0}</span>
                        <div className="flex items-center gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} className={`w-3 h-3 ${s <= Math.floor(product.rating || 0) ? 'text-amber-400' : 'text-gray-300'}`} fill={s <= Math.floor(product.rating || 0) ? 'currentColor' : 'none'} />
                          ))}
                        </div>
                        <p className="text-[10px] text-gray-500 mt-1">{product.reviews} reviews</p>
                      </div>
                      <div className="flex-1 space-y-1.5">
                        {[5, 4, 3, 2, 1].map((bar) => (
                          <div key={bar} className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500 w-3">{bar}</span>
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-amber-400 rounded-full"
                                style={{ width: `${bar === 5 ? 70 : bar === 4 ? 20 : bar === 3 ? 7 : bar === 2 ? 2 : 1}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    {/* Sample Reviews */}
                    {[
                      { name: 'Ahmed K.', text: 'Bohat acha quality ka fabric hai, stitching bhi perfect hai. Highly recommended!', rating: 5, date: '2 days ago' },
                      { name: 'Sara M.', text: 'Beautiful design, exactly as shown in pictures. Delivery was fast too.', rating: 4, date: '1 week ago' },
                    ].map((review, i) => (
                      <div key={i} className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-navy-900 rounded-full flex items-center justify-center text-amber-400 font-bold text-xs">
                              {review.name[0]}
                            </div>
                            <div>
                              <p className="text-sm font-bold text-navy-900">{review.name}</p>
                              <p className="text-[10px] text-gray-400">{review.date}</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'text-amber-400' : 'text-gray-300'}`} fill={s <= review.rating ? 'currentColor' : 'none'} />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{review.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 mb-6 pt-4 border-t border-gray-100">
                {[
                  { icon: Truck, label: 'Free Delivery', desc: 'Rs. 5,000+' },
                  { icon: ShieldCheck, label: 'Authentic', desc: '100% Original' },
                  { icon: RotateCcw, label: 'Easy Return', desc: '7 Days' },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className="text-center p-3 bg-gray-50 rounded-xl">
                      <Icon className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                      <p className="text-[10px] font-bold text-navy-900">{item.label}</p>
                      <p className="text-[9px] text-gray-400">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Fixed Bottom Bar */}
          <div className="flex-shrink-0 bg-white border-t border-gray-200 px-4 py-3 shadow-[0_-10px_30px_rgba(0,0,0,0.08)]">
            <div className="flex items-center gap-3">
              {/* Price Summary */}
              <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total Price</p>
                <p className="text-xl font-black text-amber-600">
                  Rs. {Math.round(discountedPrice * quantity).toLocaleString()}
                </p>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={() => onToggleWishlist(product)}
                className={`p-3 rounded-xl transition-all border-2 flex-shrink-0 ${
                  isInWishlist
                    ? 'bg-red-50 border-red-200 text-red-500'
                    : 'bg-gray-50 border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-200'
                }`}
              >
                <Heart className="w-5 h-5" fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all flex-shrink-0 ${
                  addedToCart
                    ? 'bg-green-500 text-white shadow-lg shadow-green-200'
                    : 'bg-gradient-to-r from-navy-900 to-navy-800 text-amber-400 hover:from-navy-800 hover:to-navy-700 shadow-lg shadow-navy-900/30'
                }`}
              >
                {addedToCart ? (
                  <>✓ Added!</>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Image Viewer / Zoom */}
      <ImageViewer
        images={product.images}
        isOpen={isImageViewerOpen}
        onClose={() => setIsImageViewerOpen(false)}
        initialIndex={currentImageIndex}
      />
    </>
  );
}
