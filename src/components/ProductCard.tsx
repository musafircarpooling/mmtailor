import { Heart, ShoppingBag, Star, Zap } from 'lucide-react';
import { Product } from '../types';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
  viewMode?: 'grid' | 'list';
  onProductClick?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
  onToggleWishlist,
  isInWishlist,
  viewMode = 'grid',
  onProductClick,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);

  const discountedPrice = product.discount
    ? product.price - (product.price * product.discount) / 100
    : product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleWishlist(product);
  };

  const handleClick = () => {
    onProductClick?.(product);
  };

  const categoryLabels: Record<string, string> = {
    'wash-wear': 'Wash & Wear', 'cotton': 'Cotton', 'lawn': 'Lawn',
    'embroidered': 'Embroidered', 'khaddar': 'Khaddar', 'unstitched': 'Unstitched', 'kurta': 'Kurta'
  };
  const categoryLabel = categoryLabels[product.category] || product.category;

  // LIST VIEW
  if (viewMode === 'list') {
    return (
      <div onClick={handleClick} className="bg-white rounded-xl p-3 flex gap-3 shadow-sm hover:shadow-lg transition-all border border-gray-100/80 cursor-pointer">
        <div className="relative w-24 h-28 flex-shrink-0 overflow-hidden rounded-lg">
          <img src={product.images?.[0] || product.image} alt={product.name} className="w-full h-full object-cover" />
          {product.isFlashSale && (
            <div className="absolute top-1 left-1 bg-red-500 text-white px-1.5 py-0.5 rounded text-[8px] font-bold flex items-center gap-0.5">
              <Zap className="w-2 h-2" fill="currentColor" />
              {product.discount}%
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <span className="text-[8px] font-bold text-amber-600 uppercase tracking-wider">{categoryLabel}</span>
            <h3 className="font-bold text-navy-900 text-xs leading-tight mt-0.5 line-clamp-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              {product.name}
            </h3>
            {product.rating && (
              <div className="flex items-center gap-1 mt-1">
                <Star className="w-2.5 h-2.5 text-amber-400" fill="currentColor" />
                <span className="text-[10px] font-bold text-gray-600">{product.rating}</span>
                <span className="text-[9px] text-gray-400">({product.reviews})</span>
              </div>
            )}
          </div>
          <div className="flex items-end justify-between mt-1.5">
            <div>
              {product.discount ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-bold text-amber-600">Rs. {Math.round(discountedPrice).toLocaleString()}</span>
                  <span className="text-[10px] text-gray-400 line-through">Rs. {product.price.toLocaleString()}</span>
                </div>
              ) : (
                <span className="text-sm font-bold text-amber-600">Rs. {product.price.toLocaleString()}</span>
              )}
            </div>
            <div className="flex gap-1.5">
              <button
                onClick={handleWishlist}
                className={`p-1.5 rounded-lg transition-all ${isInWishlist ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-400 hover:text-red-500'}`}
              >
                <Heart className="w-3 h-3" fill={isInWishlist ? 'currentColor' : 'none'} />
              </button>
              <button
                onClick={handleAddToCart}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1 ${
                  added
                    ? 'bg-green-500 text-white'
                    : 'bg-gradient-to-r from-amber-400 to-amber-500 text-navy-900 hover:shadow-md'
                }`}
              >
                {added ? '✓' : <><ShoppingBag className="w-2.5 h-2.5" /> Add</>}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // GRID VIEW
  return (
    <div onClick={handleClick} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 border border-gray-100/80 group cursor-pointer">
      {/* Image */}
      <div className="relative overflow-hidden">
        <div className="relative h-48 sm:h-52 bg-gray-100">
          <img
            src={product.images?.[0] || product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isFlashSale && (
            <span className="bg-red-500 text-white px-2 py-0.5 rounded text-[9px] font-bold flex items-center gap-0.5 shadow">
              <Zap className="w-2.5 h-2.5" fill="currentColor" />
              {product.discount}% OFF
            </span>
          )}
          {product.isFeatured && (
            <span className="bg-amber-500 text-navy-900 px-2 py-0.5 rounded text-[9px] font-bold flex items-center gap-0.5 shadow">
              <Star className="w-2.5 h-2.5" fill="currentColor" />
              Featured
            </span>
          )}
        </div>

        {/* Small Wishlist Button - top right */}
        <button
          onClick={handleWishlist}
          className={`absolute top-2 right-2 p-1.5 rounded-full shadow transition-all duration-300 ${
            isInWishlist
              ? 'bg-red-500 text-white scale-100'
              : 'bg-white/80 backdrop-blur-sm text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isInWishlist ? 'currentColor' : 'none'} />
        </button>

        {/* Category Tag */}
        <div className="absolute bottom-2 left-2">
          <span className="px-2 py-0.5 rounded text-[8px] font-bold tracking-wider uppercase bg-navy-900/70 text-amber-300 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
            {categoryLabel}
          </span>
        </div>

        {/* Image count indicator */}
        {product.images.length > 1 && (
          <div className="absolute bottom-2 right-2 bg-black/50 text-white text-[8px] px-1.5 py-0.5 rounded backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all">
            📷 {product.images.length}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="font-bold text-navy-900 text-xs leading-tight mb-1 line-clamp-2" style={{ fontFamily: "'Playfair Display', serif" }}>
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-1.5">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className={`w-2.5 h-2.5 ${s <= Math.floor(product.rating!) ? 'text-amber-400' : 'text-gray-200'}`} fill={s <= Math.floor(product.rating!) ? 'currentColor' : 'none'} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">({product.reviews})</span>
          </div>
        )}

        {/* Features - compact */}
        <div className="flex flex-wrap gap-1 mb-2">
          {product.features.slice(0, 2).map((feature, index) => (
            <span key={index} className="px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded text-[8px] font-medium border border-amber-100/80">
              {feature}
            </span>
          ))}
        </div>

        {/* Price + Add to Cart Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            {product.discount ? (
              <div className="flex flex-col">
                <span className="text-sm font-bold text-amber-600 leading-tight">
                  Rs. {Math.round(discountedPrice).toLocaleString()}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-[9px] text-gray-400 line-through">
                    Rs. {product.price.toLocaleString()}
                  </span>
                  <span className="text-[8px] font-bold text-red-500 bg-red-50 px-1 rounded">
                    -{product.discount}%
                  </span>
                </div>
              </div>
            ) : (
              <span className="text-sm font-bold text-amber-600">
                Rs. {product.price.toLocaleString()}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all duration-300 flex-shrink-0 ${
              added
                ? 'bg-green-500 text-white shadow shadow-green-200'
                : 'bg-gradient-to-r from-amber-400 to-amber-500 text-navy-900 hover:from-amber-500 hover:to-amber-600 hover:shadow-md'
            }`}
          >
            {added ? (
              <>✓ Added</>
            ) : (
              <>
                <ShoppingBag className="w-3 h-3" />
                Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
