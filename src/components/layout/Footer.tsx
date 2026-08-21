import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-secondary bg-background text-muted py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-serif text-xl text-foreground mb-4">BLOOMLUXE</h3>
          <p className="text-sm">Redefining luxury fragrance for the modern connoisseur.</p>
        </div>
        <div>
          <h4 className="font-medium text-foreground mb-4 uppercase tracking-wider text-sm">Shop</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">All Perfumes</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Bestsellers</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">New Arrivals</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-foreground mb-4 uppercase tracking-wider text-sm">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-accent transition-colors">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-foreground mb-4 uppercase tracking-wider text-sm">Newsletter</h4>
          <p className="text-sm mb-4">Subscribe for exclusive offers and updates.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Email address" className="bg-secondary text-foreground px-3 py-2 text-sm w-full focus:outline-none focus:ring-1 focus:ring-accent" />
            <button className="bg-accent text-background px-4 py-2 text-sm font-medium hover:bg-accent/90 transition-colors">Join</button>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-secondary/50 text-xs text-center">
        &copy; {new Date().getFullYear()} BloomLuxe. All rights reserved.
      </div>
    </footer>
  );
};
