import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useWishlistStore } from '../../store/wishlistStore';

export const Header: React.FC = () => {
  const cartItems = useCartStore((state) => state.items);
  const wishlistItems = useWishlistStore((state) => state.items);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlistItems.length;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-secondary bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Nav Links */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/shop" className="text-sm font-medium text-muted hover:text-accent transition-colors uppercase tracking-wider">Shop</Link>
          <Link to="/shop?category=collections" className="text-sm font-medium text-muted hover:text-accent transition-colors uppercase tracking-wider">Collections</Link>
          <Link to="/about" className="text-sm font-medium text-muted hover:text-accent transition-colors uppercase tracking-wider">About</Link>
        </nav>

        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-bold text-foreground tracking-widest absolute left-1/2 -translate-x-1/2">
          BLOOMLUXE
        </Link>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <button className="text-foreground hover:text-accent transition-colors" aria-label="Search">
            <Search size={20} strokeWidth={1.5} />
          </button>
          
          <Link to="/wishlist" className="relative text-foreground hover:text-accent transition-colors" aria-label="Wishlist">
            <Heart size={20} strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-background text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>
          
          <Link to="/cart" className="relative text-foreground hover:text-accent transition-colors" aria-label="Cart">
            <ShoppingBag size={20} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-accent text-background text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};
