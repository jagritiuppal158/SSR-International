import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mockProducts } from '../data/mockProducts';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

const Shop: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [priceRange, setPriceRange] = useState<number>(500);
  const [sortBy, setSortBy] = useState<string>('featured');

  const addItemToCart = useCartStore(state => state.addItem);
  const { addItem: addWishlist, removeItem: removeWishlist, isInWishlist } = useWishlistStore();

  const categories = ['All', 'Men', 'Women', 'Unisex'];

  const filteredProducts = useMemo(() => {
    let result = mockProducts.filter(p => p.price <= priceRange);
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    
    switch (sortBy) {
      case 'price-low':
        return result.sort((a, b) => a.price - b.price);
      case 'price-high':
        return result.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return result.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return result; // featured/default
    }
  }, [selectedCategory, priceRange, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    addItemToCart(product, product.sizeOptions[0], 1);
  };

  const toggleWishlist = (e: React.MouseEvent, product: any) => {
    e.preventDefault();
    if (isInWishlist(product.id)) {
      removeWishlist(product.id);
    } else {
      addWishlist(product);
    }
  };

  return (
    <div className="container mx-auto px-4 py-16 flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-64 flex-shrink-0">
        <div className="sticky top-24">
          <h2 className="font-serif text-2xl mb-6">Filters</h2>
          
          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest font-semibold mb-4">Category</h3>
            <div className="space-y-2">
              {categories.map(cat => (
                <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="category"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                    className="form-radio text-black focus:ring-black border-gray-300"
                  />
                  <span className={`text-sm ${selectedCategory === cat ? 'font-medium text-black' : 'text-gray-500 group-hover:text-black transition-colors'}`}>
                    {cat}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-sm uppercase tracking-widest font-semibold mb-4">Max Price: ${priceRange}</h3>
            <input 
              type="range" 
              min="50" 
              max="500" 
              step="10"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-black h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>$50</span>
              <span>$500</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-gray-100 pb-4">
          <h1 className="font-serif text-3xl sm:text-4xl mb-4 sm:mb-0">Shop Collection</h1>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select 
              className="text-sm border-none bg-transparent focus:ring-0 cursor-pointer font-medium"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredProducts.map(product => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
              >
                <Link to={`/product/${product.id}`} className="group block relative overflow-hidden bg-gray-50">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img 
                      src={product.images[0]} 
                      alt={product.name} 
                      className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <img 
                      src={product.images[1] || product.images[0]} 
                      alt={product.name} 
                      className="object-cover w-full h-full absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    />
                    
                    {/* Wishlist Heart */}
                    <button 
                      onClick={(e) => toggleWishlist(e, product)}
                      className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white transition-all transform hover:scale-110"
                    >
                      <svg 
                        className={`w-5 h-5 ${isInWishlist(product.id) ? 'text-red-500 fill-current' : 'text-gray-900 fill-none'}`} 
                        viewBox="0 0 24 24" 
                        stroke="currentColor" 
                        strokeWidth={isInWishlist(product.id) ? 0 : 1.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                      </svg>
                    </button>
                    
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out bg-gradient-to-t from-black/50 to-transparent">
                      <button 
                        onClick={(e) => handleQuickAdd(e, product)}
                        className="w-full bg-white text-black py-3 px-4 text-sm font-medium tracking-wide hover:bg-gray-100 transition-colors uppercase"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                  <div className="pt-4 pb-2 text-center">
                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-1">{product.brand}</p>
                    <h3 className="font-serif text-lg mb-1">{product.name}</h3>
                    <p className="text-sm font-medium">${product.price}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">No products match your filters.</p>
            <button 
              onClick={() => { setSelectedCategory('All'); setPriceRange(500); }}
              className="mt-4 text-sm uppercase tracking-widest underline underline-offset-4"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Shop;
