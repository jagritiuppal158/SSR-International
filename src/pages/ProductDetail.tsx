import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { mockProducts } from '../data/mockProducts';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const product = mockProducts.find(p => p.id === id);
  
  const [mainImage, setMainImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'description' | 'ingredients' | 'shipping'>('description');

  const addItemToCart = useCartStore(state => state.addItem);
  const { addItem: addWishlist, removeItem: removeWishlist, isInWishlist } = useWishlistStore();

  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setSelectedSize(product.sizeOptions[0]);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h2 className="text-2xl font-serif mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/shop')} className="text-sm uppercase tracking-widest underline underline-offset-4">
          Return to Shop
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItemToCart(product, selectedSize, quantity);
  };

  const toggleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeWishlist(product.id);
    } else {
      addWishlist(product);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col sm:flex-row gap-4">
          <div className="flex sm:flex-col gap-4 order-2 sm:order-1 overflow-x-auto sm:overflow-visible">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setMainImage(img)}
                className={`flex-shrink-0 w-20 h-24 md:w-24 md:h-32 bg-gray-100 overflow-hidden transition-all ${mainImage === img ? 'ring-1 ring-black opacity-100' : 'opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <div className="w-full bg-gray-50 aspect-[3/4] overflow-hidden order-1 sm:order-2">
            <motion.img 
              key={mainImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              src={mainImage} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-center">
          <p className="text-sm uppercase tracking-widest text-gray-500 mb-2">{product.brand}</p>
          <h1 className="font-serif text-4xl lg:text-5xl mb-4">{product.name}</h1>
          <p className="text-2xl font-light mb-8">${product.price}</p>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Scent Notes Pyramid */}
          <div className="mb-10 p-6 bg-gray-50/50 border border-gray-100">
            <h3 className="text-sm uppercase tracking-widest font-semibold mb-4 text-center">Olfactory Pyramid</h3>
            <div className="flex flex-col space-y-4">
              <div className="text-center">
                <span className="text-xs text-gray-400 block mb-1">Top Notes</span>
                <div className="flex flex-wrap justify-center gap-2">
                  {product.scentNotes.top.map(note => (
                    <span key={note} className="px-3 py-1 bg-white border border-gray-200 text-sm">{note}</span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <span className="text-xs text-gray-400 block mb-1">Heart Notes</span>
                <div className="flex flex-wrap justify-center gap-2">
                  {product.scentNotes.heart.map(note => (
                    <span key={note} className="px-3 py-1 bg-white border border-gray-200 text-sm">{note}</span>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <span className="text-xs text-gray-400 block mb-1">Base Notes</span>
                <div className="flex flex-wrap justify-center gap-2">
                  {product.scentNotes.base.map(note => (
                    <span key={note} className="px-3 py-1 bg-white border border-gray-200 text-sm">{note}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Selectors */}
          <div className="flex flex-col sm:flex-row gap-6 mb-8">
            <div className="flex-1">
              <label className="block text-sm uppercase tracking-widest font-semibold mb-3">Size</label>
              <div className="flex gap-3">
                {product.sizeOptions.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`flex-1 py-3 px-4 border text-sm transition-colors ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-300 hover:border-black text-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm uppercase tracking-widest font-semibold mb-3">Quantity</label>
              <div className="flex items-center border border-gray-300 h-[46px] w-32">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                >
                  -
                </button>
                <input 
                  type="number" 
                  value={quantity}
                  readOnly
                  className="w-full text-center border-none p-0 focus:ring-0 text-sm bg-transparent"
                />
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-full flex items-center justify-center text-gray-500 hover:text-black transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex gap-4 mb-12">
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-black text-white py-4 text-sm font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors"
            >
              Add to Cart
            </button>
            <button 
              onClick={toggleWishlist}
              className="w-14 flex items-center justify-center border border-gray-300 hover:border-black transition-colors"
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
          </div>

          {/* Accordion Tabs */}
          <div className="border-t border-gray-200">
            <div className="flex border-b border-gray-200">
              {['description', 'ingredients', 'shipping'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`flex-1 py-4 text-sm tracking-widest uppercase transition-colors ${activeTab === tab ? 'text-black font-semibold border-b-2 border-black -mb-[1px]' : 'text-gray-500 hover:text-black'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="py-6 text-gray-600 text-sm leading-relaxed min-h-[120px]">
              {activeTab === 'description' && (
                <p>Detailed description and inspiration behind the fragrance. Expertly crafted in Grasse, France using the finest sustainable ingredients.</p>
              )}
              {activeTab === 'ingredients' && (
                <p>Alcohol Denat., Fragrance (Parfum), Water (Aqua), Benzyl Salicylate, Linalool, Limonene, Coumarin, Citronellol, Geraniol, Citral.</p>
              )}
              {activeTab === 'shipping' && (
                <ul className="list-disc pl-4 space-y-2">
                  <li>Free standard shipping on all orders over $150.</li>
                  <li>Next day delivery available for orders placed before 2pm.</li>
                  <li>Returns accepted within 30 days of delivery.</li>
                </ul>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
