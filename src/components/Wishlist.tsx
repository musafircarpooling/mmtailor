import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistProps {
  isOpen: boolean;
  onClose: () => void;
  items: Product[];
  onRemove: (id: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function Wishlist({ isOpen, onClose, items, onRemove, onAddToCart }: WishlistProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose}></div>
      <div className="fixed right-0 top-0 h-full w-full md:w-[450px] luxury-gradient text-white z-50 shadow-2xl transform transition-transform duration-300 overflow-y-auto scrollbar-luxury">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-amber-500 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-navy-900" fill="currentColor" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gold">My Wishlist</h2>
                <p className="text-amber-100 text-sm">{items.length} items saved</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-24 h-24 mx-auto text-amber-500/30 mb-4" />
              <p className="text-amber-100 text-lg mb-2">Your wishlist is empty</p>
              <p className="text-amber-200/70 text-sm">Save your favorite items here</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="glass-effect rounded-xl p-4 flex gap-4 group hover:shadow-xl transition-all"
                >
                  <img
                    src={item.images?.[0] || ''}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-navy-900 mb-1">{item.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">
                      {item.category === 'wash-wear' ? 'Wash & Wear' :
                       item.category === 'cotton' ? 'Cotton' :
                       item.category === 'lawn' ? 'Lawn' :
                       item.category === 'embroidered' ? 'Embroidered' :
                       item.category === 'khaddar' ? 'Khaddar' :
                       item.category === 'unstitched' ? 'Unstitched' : 'Kurta'}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-amber-600 font-bold">Rs. {Number(item.price).toLocaleString()}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onAddToCart(item)}
                          className="p-2 bg-amber-500 text-navy-900 rounded-lg hover:bg-amber-600 transition-colors"
                          title="Add to Cart"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onRemove(item.id)}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
