import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../store/cartStore';

type CheckoutStep = 'shipping' | 'payment' | 'review' | 'confirmation';

const Checkout: React.FC = () => {
  const { items, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  
  // Form States (simplified for mockup)
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '', lastName: '', address: '', city: '', zip: '', country: 'US'
  });
  
  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal + shipping;

  const handleNextStep = (e: React.FormEvent, next: CheckoutStep) => {
    e.preventDefault();
    setStep(next);
    window.scrollTo(0, 0);
  };

  const handlePlaceOrder = () => {
    // In a real app, API call goes here
    clearCart();
    setStep('confirmation');
    window.scrollTo(0, 0);
  };

  if (items.length === 0 && step !== 'confirmation') {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="font-serif text-3xl mb-6">Checkout Unavailable</h1>
        <p className="text-gray-500 mb-8">Your cart is empty.</p>
        <button onClick={() => navigate('/shop')} className="text-sm uppercase tracking-widest underline underline-offset-4">
          Return to Shop
        </button>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gray-50 p-12"
        >
          <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-serif text-4xl mb-4">Order Confirmed</h1>
          <p className="text-gray-600 mb-8">
            Thank you for your purchase, {shippingInfo.firstName || 'Guest'}. Your order #BLM-{Math.floor(Math.random() * 100000)} has been placed successfully.
          </p>
          <p className="text-sm text-gray-500 mb-8">We'll send a confirmation email with tracking information shortly.</p>
          <Link 
            to="/" 
            className="inline-block bg-black text-white px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors"
          >
            Return to Home
          </Link>
        </motion.div>
      </div>
    );
  }

  const steps = ['shipping', 'payment', 'review'];
  const currentStepIndex = steps.indexOf(step);

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      
      {/* Step Indicator */}
      <div className="max-w-3xl mx-auto mb-16">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gray-200 -z-10" />
          
          {steps.map((s, idx) => (
            <div key={s} className="flex flex-col items-center bg-white px-4">
              <div className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-medium mb-2 transition-colors ${idx <= currentStepIndex ? 'bg-black text-white' : 'bg-gray-200 text-gray-500'}`}>
                {idx + 1}
              </div>
              <span className={`text-xs uppercase tracking-widest ${idx <= currentStepIndex ? 'text-black' : 'text-gray-400'}`}>
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 max-w-6xl mx-auto">
        
        {/* Main Content Area */}
        <div className="w-full lg:w-3/5">
          <AnimatePresence mode="wait">
            
            {step === 'shipping' && (
              <motion.form 
                key="shipping"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={(e) => handleNextStep(e, 'payment')}
              >
                <h2 className="font-serif text-3xl mb-8">Shipping Address</h2>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                    <input required type="text" value={shippingInfo.firstName} onChange={e => setShippingInfo({...shippingInfo, firstName: e.target.value})} className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                    <input required type="text" value={shippingInfo.lastName} onChange={e => setShippingInfo({...shippingInfo, lastName: e.target.value})} className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Address</label>
                  <input required type="text" value={shippingInfo.address} onChange={e => setShippingInfo({...shippingInfo, address: e.target.value})} className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">City</label>
                    <input required type="text" value={shippingInfo.city} onChange={e => setShippingInfo({...shippingInfo, city: e.target.value})} className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Postal Code</label>
                    <input required type="text" value={shippingInfo.zip} onChange={e => setShippingInfo({...shippingInfo, zip: e.target.value})} className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                  </div>
                </div>
                <button type="submit" className="w-full md:w-auto bg-black text-white px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors">
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {step === 'payment' && (
              <motion.form 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                onSubmit={(e) => handleNextStep(e, 'review')}
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="font-serif text-3xl">Payment Method</h2>
                  <button type="button" onClick={() => setStep('shipping')} className="text-sm text-gray-500 hover:text-black">Edit Shipping</button>
                </div>
                
                <div className="border border-black p-4 mb-6 relative">
                  <div className="flex items-center mb-4">
                    <input type="radio" checked readOnly className="text-black focus:ring-black border-gray-300 mr-3" />
                    <span className="font-medium">Credit Card</span>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Card Number</label>
                      <input required type="text" placeholder="0000 0000 0000 0000" className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Expiry (MM/YY)</label>
                        <input required type="text" placeholder="MM/YY" className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">CVC</label>
                        <input required type="text" placeholder="123" className="w-full border-gray-300 focus:border-black focus:ring-0 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 p-4 mb-8 opacity-60">
                  <div className="flex items-center">
                    <input type="radio" disabled className="text-black focus:ring-black border-gray-300 mr-3" />
                    <span className="font-medium text-gray-500">PayPal (Coming Soon)</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button type="submit" className="w-full sm:flex-1 bg-black text-white px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors">
                    Review Order
                  </button>
                  <button type="button" onClick={() => setStep('shipping')} className="w-full sm:flex-1 border border-gray-300 px-10 py-4 text-sm uppercase tracking-widest font-medium hover:border-black transition-colors">
                    Back
                  </button>
                </div>
              </motion.form>
            )}

            {step === 'review' && (
              <motion.div 
                key="review"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-serif text-3xl mb-8">Review Order</h2>
                
                <div className="bg-gray-50 p-6 mb-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold uppercase tracking-widest text-sm">Shipping Details</h3>
                    <button onClick={() => setStep('shipping')} className="text-xs text-gray-500 hover:text-black uppercase tracking-widest">Edit</button>
                  </div>
                  <p className="text-sm text-gray-600">
                    {shippingInfo.firstName} {shippingInfo.lastName}<br/>
                    {shippingInfo.address}<br/>
                    {shippingInfo.city}, {shippingInfo.zip}<br/>
                    {shippingInfo.country}
                  </p>
                </div>

                <div className="bg-gray-50 p-6 mb-8">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold uppercase tracking-widest text-sm">Payment Method</h3>
                    <button onClick={() => setStep('payment')} className="text-xs text-gray-500 hover:text-black uppercase tracking-widest">Edit</button>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center">
                    <span className="w-8 h-5 bg-gray-300 rounded-sm mr-3 inline-block"></span>
                    Ending in 4242
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={handlePlaceOrder} className="w-full sm:flex-1 bg-black text-white px-10 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors">
                    Place Order
                  </button>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Sticky Order Summary Sidebar */}
        <div className="w-full lg:w-2/5">
          <div className="bg-gray-50 p-6 sm:p-8 sticky top-24">
            <h2 className="font-serif text-2xl mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-[30vh] overflow-y-auto pr-2">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-4 border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <div className="w-16 h-20 bg-white flex-shrink-0">
                    <img src={item.product.images[0]} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 text-sm">
                    <h4 className="font-serif mb-1">{item.product.name}</h4>
                    <p className="text-gray-500 text-xs mb-1">Qty: {item.quantity} | Size: {item.size}</p>
                    <p className="font-medium">${item.product.price * item.quantity}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-sm mb-6 border-t border-gray-200 pt-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span className="font-medium">{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-gray-200 pt-6">
              <span className="text-base font-medium">Total</span>
              <span className="text-2xl font-serif">${total}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;
