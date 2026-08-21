import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

const Cart: React.FC = () => {
  const { items, removeItem, updateQuantity } = useCartStore();
  const navigate = useNavigate();
  const [promoCode, setPromoCode] = useState('');

  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-lg">
        <h1 className="font-serif text-4xl mb-6">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-10">Discover your next signature scent in our collection.</p>
        <Link 
          to="/shop" 
          className="inline-block bg-black text-white px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1 className="font-serif text-4xl mb-12">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-gray-200 text-xs uppercase tracking-widest text-gray-400 font-semibold mb-6">
            <div className="col-span-6">Product</div>
            <div className="col-span-2 text-center">Price</div>
            <div className="col-span-2 text-center">Quantity</div>
            <div className="col-span-2 text-right">Total</div>
          </div>

          <div className="space-y-8 md:space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={`${item.product.id}-${item.size}`}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pb-8 md:pb-6 border-b border-gray-100"
                >
                  {/* Product Info */}
                  <div className="col-span-1 md:col-span-6 flex gap-6">
                    <Link to={`/product/${item.product.id}`} className="w-24 h-32 bg-gray-50 flex-shrink-0">
                      <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                    </Link>
                    <div className="flex flex-col justify-center">
                      <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{item.product.brand}</p>
                      <Link to={`/product/${item.product.id}`} className="font-serif text-lg hover:underline mb-1">
                        {item.product.name}
                      </Link>
                      <p className="text-sm text-gray-500 mb-3">Size: {item.size}</p>
                      <button 
                        onClick={() => removeItem(item.product.id, item.size)}
                        className="text-xs text-red-500 hover:text-red-700 tracking-wider uppercase text-left w-max"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Price (Desktop) */}
                  <div className="hidden md:block col-span-2 text-center text-sm font-medium">
                    ${item.product.price}
                  </div>

                  {/* Quantity */}
                  <div className="col-span-1 md:col-span-2 flex items-center md:justify-center">
                    <div className="flex items-center border border-gray-300 h-10 w-24">
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.size, Math.max(1, item.quantity - 1))}
                        className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                      >
                        -
                      </button>
                      <span className="flex-1 text-center text-sm">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}
                        className="w-8 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Total & Mobile Price */}
                  <div className="col-span-1 md:col-span-2 text-right font-medium text-sm">
                    <span className="md:hidden text-gray-500 mr-2">Total:</span>
                    ${item.product.price * item.quantity}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-gray-50 p-8 rounded-sm sticky top-24">
            <h2 className="font-serif text-2xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-gray-400">
                  Spend ${150 - subtotal} more for free shipping
                </p>
              )}
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-base font-medium">Total</span>
              <span className="text-2xl font-serif">${total}</span>
            </div>

            <div className="mb-8 border-b border-gray-200 pb-8">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-3">Promo Code</label>
              <div className="flex gap-2">
                <input 
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 border-gray-300 focus:border-black focus:ring-0 text-sm"
                />
                <button className="px-4 py-2 bg-white border border-gray-300 hover:border-black text-sm transition-colors text-black">
                  Apply
                </button>
              </div>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-black text-white py-4 text-sm font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors"
            >
              Checkout Securely
            </button>
            
            <div className="mt-6 flex justify-center gap-4 opacity-50">
              {/* Payment icons placeholder */}
              <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
              <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
              <div className="w-10 h-6 bg-gray-300 rounded-sm"></div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;
