import { CartItem } from '../types';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, newQuantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
}

export function Cart({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }: CartProps) {
  const total = cartItems.reduce((sum, item) => {
    const price = item.product.discount
      ? item.product.price - (item.product.price * item.product.discount / 100)
      : item.product.price;
    return sum + price * item.quantity;
  }, 0);
  const deliveryFee = total > 5000 ? 0 : 250;

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />

      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-navy-900 to-navy-800 text-white p-5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/20 p-2 rounded-xl border border-amber-500/30">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>
                Shopping Cart
              </h2>
              <p className="text-xs text-amber-200/70">{cartItems.length} item(s)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 scrollbar-luxury">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <div className="w-24 h-24 bg-amber-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag className="w-12 h-12 text-amber-300" />
              </div>
              <p className="text-lg font-bold text-navy-900 mb-1">Your cart is empty</p>
              <p className="text-sm text-gray-400">Start shopping to add items here</p>
            </div>
          ) : (
            <div className="space-y-3">
              {cartItems.map((item) => {
                const unitPrice = item.product.discount
                  ? item.product.price - (item.product.price * item.product.discount / 100)
                  : item.product.price;
                return (
                  <div key={item.product.id} className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                    <div className="flex gap-3">
                      <img
                        src={item.product.images?.[0] || item.product.image}
                        alt={item.product.name}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-navy-900 text-sm leading-tight line-clamp-2">{item.product.name}</h3>
                        <p className="text-[10px] text-amber-600 font-semibold uppercase mt-0.5">
                          {item.product.category === 'wash-wear' ? 'Wash & Wear' :
                           item.product.category === 'cotton' ? 'Cotton' :
                           item.product.category === 'lawn' ? 'Lawn' :
                           item.product.category === 'embroidered' ? 'Embroidered' :
                           item.product.category === 'khaddar' ? 'Khaddar' :
                           item.product.category === 'unstitched' ? 'Unstitched' : 'Kurta'}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-sm font-bold text-navy-900">Rs. {Math.round(unitPrice).toLocaleString()}</span>
                          {item.product.discount && (
                            <span className="text-[10px] text-red-500 font-bold bg-red-50 px-1.5 py-0.5 rounded">
                              -{item.product.discount}%
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1.5 hover:bg-red-50 text-gray-300 hover:text-red-500 rounded-lg transition-colors self-start flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-1 bg-white rounded-lg border border-gray-200">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                          className="p-1.5 hover:bg-gray-50 rounded-l-lg transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5 text-gray-600" />
                        </button>
                        <span className="w-8 text-center font-bold text-sm text-navy-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="p-1.5 hover:bg-gray-50 rounded-r-lg transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5 text-gray-600" />
                        </button>
                      </div>
                      <span className="font-bold text-amber-600">
                        Rs. {Math.round(unitPrice * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-200 p-5 bg-gradient-to-b from-white to-amber-50/50 flex-shrink-0 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-semibold text-navy-900">Rs. {Math.round(total).toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span className={`font-semibold ${deliveryFee === 0 ? 'text-green-600' : 'text-navy-900'}`}>
                  {deliveryFee === 0 ? 'FREE ✨' : `Rs. ${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <span className="font-bold text-navy-900">Total</span>
                <span className="text-xl font-black text-amber-600">Rs. {Math.round(total + deliveryFee).toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-200 text-sm"
            >
              Proceed to Checkout →
            </button>
            <p className="text-[10px] text-center text-gray-400">
              🚚 Free delivery on orders above Rs. 5,000
            </p>
          </div>
        )}
      </div>
    </>
  );
}
