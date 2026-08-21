import React from 'react';
import { Hero } from '../components/hero/Hero';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <section className="py-24 px-4 container mx-auto text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-8">Featured Fragrances</h2>
        <p className="text-muted max-w-2xl mx-auto">Explore our curated collection of signature scents designed to elevate your everyday.</p>
        {/* Product Grid Placeholder */}
      </section>
    </div>
  );
};

export default Home;
