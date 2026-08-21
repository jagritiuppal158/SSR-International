import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';

const Wishlist: React.FC = () => {
  const { items, removeItem } = useWishlistStore();
  const addItemToCart = useCartStore(state => state.addItem);

  const handleMoveToCart = (product: any) => {
    addItemToCart(product, product.sizeOptions[0], 1);
    removeItem(product.id);
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-32 text-center max-w-lg">
        <h1 className="font-serif text-4xl mb-6">Your Wishlist is Empty</h1>
        <p className="text-gray-500 mb-10">Save your favorite fragrances here while you decide.</p>
        <Link 
          to="/shop" 
          className="inline-block bg-black text-white px-8 py-4 text-sm uppercase tracking-widest font-medium hover:bg-gray-800 transition-colors"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <h1 className="font-serif text-4xl mb-12">Your Wishlist</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <AnimatePresence>
          {items.map(product => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
              className="group block relative bg-gray-50 flex flex-col"
            >
              <Link to={`/product/${product.id}`} className="block relative overflow-hidden aspect-[3/4]">
                <img 
                  src={product.images[0]} 
                  alt={product.name} 
                  className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                />
                
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    removeItem(product.id);
                  }}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-all text-gray-500 hover:text-red-500"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </Link>
              
              <div className="pt-4 pb-4 px-4 text-center flex-1 flex flex-col">
                <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{product.brand}</p>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-serif text-lg mb-1 hover:underline">{product.name}</h3>
                </Link>
                <p className="text-sm font-medium mb-4">${product.price}</p>
                
                <div className="mt-auto">
                  <button 
                    onClick={() => handleMoveToCart(product)}
                    className="w-full bg-white border border-black text-black py-3 px-4 text-sm font-medium tracking-widest uppercase hover:bg-black hover:text-white transition-colors"
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Wishlist;
