import { useState } from 'react';
import { X, CreditCard, Truck, CheckCircle, ShieldCheck, Package } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
}

export function Checkout({ isOpen, onClose, cartItems }: CheckoutProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'cod',
  });

  const subtotal = cartItems.reduce(
    (sum, item) => {
      const price = item.product.discount
        ? item.product.price - (item.product.price * item.product.discount / 100)
        : item.product.price;
      return sum + price * item.quantity;
    },
    0
  );
  const deliveryFee = subtotal > 5000 ? 0 : 250;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleClose = () => {
    setStep(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

      <div className="absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl overflow-y-auto scrollbar-luxury">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 flex items-center justify-between z-10">
          <div>
            <h2 className="text-2xl font-bold text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>
              Checkout
            </h2>
            <p className="text-sm text-amber-200">Secure & Easy Payment</p>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="bg-gradient-to-r from-amber-50 to-white p-5 border-b border-amber-200">
          <div className="flex items-center justify-center">
            {[
              { num: 1, label: 'Details' },
              { num: 2, label: 'Payment' },
              { num: 3, label: 'Confirmed' },
            ].map((s, i) => (
              <div key={s.num} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      step >= s.num
                        ? step === 3 && s.num === 3
                          ? 'bg-green-500 text-white shadow-lg shadow-green-200'
                          : 'bg-amber-500 text-white shadow-lg shadow-amber-200'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step > s.num ? '✓' : s.num}
                  </div>
                  <span className={`text-xs mt-1 font-medium ${step >= s.num ? 'text-amber-700' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
                {i < 2 && (
                  <div className={`w-16 h-1 mx-2 rounded-full mb-5 ${step > s.num ? 'bg-amber-500' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="p-6">
          {/* Step 1: Shipping Details */}
          {step === 1 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-xl font-bold text-navy-900 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <Package className="w-5 h-5 text-amber-500" />
                Shipping Details
              </h3>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 transition-colors bg-gray-50 focus:bg-white"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 transition-colors bg-gray-50 focus:bg-white"
                  placeholder="03XX XXXXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 transition-colors bg-gray-50 focus:bg-white"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Address *</label>
                <textarea
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 transition-colors bg-gray-50 focus:bg-white"
                  rows={3}
                  placeholder="House no, street, area..."
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
                <select
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-amber-500 transition-colors bg-gray-50 focus:bg-white"
                >
                  <option value="">Select City</option>
                  <option value="Attock">Attock</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Quetta">Quetta</option>
                  <option value="Sialkot">Sialkot</option>
                  <option value="Gujranwala">Gujranwala</option>
                  <option value="Taxila">Taxila</option>
                  <option value="Wah Cantt">Wah Cantt</option>
                  <option value="Kamra">Kamra</option>
                  <option value="Hazro">Hazro</option>
                </select>
              </div>

              {/* Order Summary Mini */}
              <div className="bg-gradient-to-br from-amber-50 to-white rounded-xl p-4 border border-amber-200">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">{cartItems.length} Item(s)</span>
                  <span className="font-bold text-navy-900">Rs. {Math.round(subtotal).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery</span>
                  <span className={`font-bold ${deliveryFee === 0 ? 'text-green-600' : 'text-navy-900'}`}>
                    {deliveryFee === 0 ? 'FREE ✨' : `Rs. ${deliveryFee}`}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg shadow-amber-200"
              >
                Continue to Payment →
              </button>
            </form>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-xl font-bold text-navy-900 flex items-center gap-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                <CreditCard className="w-5 h-5 text-amber-500" />
                Payment Method
              </h3>

              <div className="space-y-3">
                <label
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all border-2 ${
                    formData.paymentMethod === 'cod'
                      ? 'border-amber-500 bg-amber-50 shadow-lg shadow-amber-100'
                      : 'border-gray-200 hover:border-amber-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5 accent-amber-500"
                  />
                  <Truck className="w-7 h-7 ml-3 text-amber-600" />
                  <div className="ml-3">
                    <p className="font-bold text-navy-900">Cash on Delivery</p>
                    <p className="text-sm text-gray-500">Pay when you receive your order</p>
                  </div>
                </label>

                <label
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all border-2 ${
                    formData.paymentMethod === 'card'
                      ? 'border-amber-500 bg-amber-50 shadow-lg shadow-amber-100'
                      : 'border-gray-200 hover:border-amber-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5 accent-amber-500"
                  />
                  <CreditCard className="w-7 h-7 ml-3 text-amber-600" />
                  <div className="ml-3">
                    <p className="font-bold text-navy-900">Credit / Debit Card</p>
                    <p className="text-sm text-gray-500">Visa, Mastercard, JazzCash, EasyPaisa</p>
                  </div>
                </label>

                <label
                  className={`flex items-center p-4 rounded-xl cursor-pointer transition-all border-2 ${
                    formData.paymentMethod === 'bank'
                      ? 'border-amber-500 bg-amber-50 shadow-lg shadow-amber-100'
                      : 'border-gray-200 hover:border-amber-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5 accent-amber-500"
                  />
                  <ShieldCheck className="w-7 h-7 ml-3 text-amber-600" />
                  <div className="ml-3">
                    <p className="font-bold text-navy-900">Bank Transfer</p>
                    <p className="text-sm text-gray-500">Direct bank transfer</p>
                  </div>
                </label>
              </div>

              {/* Order Summary */}
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 rounded-2xl p-5 text-white">
                <h4 className="font-bold text-amber-400 mb-4 text-lg">Order Summary</h4>
                <div className="space-y-3 mb-4 max-h-40 overflow-y-auto scrollbar-luxury">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex justify-between text-sm">
                      <span className="text-amber-100">{item.product.name} × {item.quantity}</span>
                      <span className="text-white font-semibold">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-amber-500/30 pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-200">Subtotal</span>
                    <span className="text-white">Rs. {Math.round(subtotal).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-amber-200">Delivery</span>
                    <span className={deliveryFee === 0 ? 'text-green-400' : 'text-white'}>
                      {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                    </span>
                  </div>
                  <div className="border-t border-amber-500/30 pt-2 flex justify-between text-lg font-bold">
                    <span className="text-amber-400">Total</span>
                    <span className="text-amber-400">Rs. {Math.round(total).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-bold hover:from-green-600 hover:to-green-700 transition-all shadow-lg shadow-green-200"
                >
                  Place Order ✓
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
                <ShieldCheck className="w-4 h-4" />
                <span>Your payment information is secure & encrypted</span>
              </div>
            </form>
          )}

          {/* Step 3: Success */}
          {step === 3 && (
            <div className="text-center py-10">
              <div className="relative inline-block mb-6">
                <div className="w-28 h-28 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle className="w-16 h-16 text-green-500" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white text-lg">
                  🎉
                </div>
              </div>

              <h3 className="text-3xl font-bold text-navy-900 mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                Order Placed Successfully!
              </h3>
              <p className="text-gray-600 mb-6">
                Shukriya! We'll contact you shortly to confirm your order.
              </p>

              <div className="bg-gradient-to-br from-amber-50 to-white border-2 border-amber-300 rounded-2xl p-6 mb-6 text-left space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Order Total:</span>
                  <span className="font-bold text-navy-900">Rs. {Math.round(total).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment:</span>
                  <span className="font-bold text-navy-900 capitalize">{formData.paymentMethod === 'cod' ? 'Cash on Delivery' : formData.paymentMethod === 'card' ? 'Card Payment' : 'Bank Transfer'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Delivery to:</span>
                  <span className="font-bold text-navy-900">{formData.city || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Delivery:</span>
                  <span className="font-bold text-green-600">3-5 Business Days</span>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold text-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg"
              >
                Continue Shopping 🛍️
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
