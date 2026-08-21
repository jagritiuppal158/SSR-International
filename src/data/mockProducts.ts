import { Product } from '../types/product';

export const mockProducts: Product[] = [
  {
    id: 'p_001',
    name: 'Midnight Oud',
    brand: 'Maison Noir',
    description: 'A deeply resonant fragrance that captures the essence of Arabian nights. Smoky agarwood blends with sweet rose and warm amber for a truly unforgettable signature.',
    price: 285,
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Unisex',
    sizeOptions: ['50ml', '100ml'],
    scentNotes: {
      top: ['Saffron', 'Rose'],
      heart: ['Agarwood (Oud)', 'Patchouli'],
      base: ['Amber', 'Sandalwood']
    }
  },
  {
    id: 'p_002',
    name: 'Bergamot Sunrise',
    brand: 'Aura Botanica',
    description: 'Crisp, invigorating, and endlessly optimistic. Italian bergamot shines brilliantly alongside neroli and cedar, evoking a bright summer morning on the Amalfi coast.',
    price: 195,
    images: [
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Men',
    sizeOptions: ['30ml', '100ml'],
    scentNotes: {
      top: ['Bergamot', 'Lemon Zest'],
      heart: ['Neroli', 'Jasmine'],
      base: ['Cedarwood', 'White Musk']
    }
  },
  {
    id: 'p_003',
    name: 'Velvet Peony',
    brand: 'Lumina',
    description: 'Soft, romantic, and undeniably elegant. A lush bouquet of pink peonies and blush roses rests softly on a delicate base of suede and vanilla.',
    price: 220,
    images: [
      'https://images.unsplash.com/photo-1587442111104-e53ed42f2ea5?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595535373300-34446f2c69d8?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Women',
    sizeOptions: ['50ml', '100ml'],
    scentNotes: {
      top: ['Red Apple', 'Pink Pepper'],
      heart: ['Peony', 'Rose', 'Jasmine'],
      base: ['Blush Suede', 'Vanilla']
    }
  },
  {
    id: 'p_004',
    name: 'Smoked Vanilla',
    brand: 'Artisan Parfumerie',
    description: 'Not your typical sweet vanilla. This is a complex, dark, and smoky interpretation of the classic bean, enhanced by tobacco leaves and aged bourbon.',
    price: 260,
    images: [
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1595425970377-c9703c5d6c8b?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Unisex',
    sizeOptions: ['50ml', '100ml', '250ml'],
    scentNotes: {
      top: ['Pink Pepper', 'Cardamom'],
      heart: ['Tobacco Leaf', 'Cacao'],
      base: ['Bourbon Vanilla', 'Smoked Woods']
    }
  },
  {
    id: 'p_005',
    name: 'Oceanic Drift',
    brand: 'Marine & Co.',
    description: 'A breath of fresh sea air. Salty marine notes combine perfectly with crushed mint leaves and driftwood to create an intensely refreshing aquatic scent.',
    price: 175,
    images: [
      'https://images.unsplash.com/photo-1615599879796-7bbdeac80c6c?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1628148816828-5696d744b267?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Men',
    sizeOptions: ['50ml', '100ml'],
    scentNotes: {
      top: ['Sea Salt', 'Crushed Mint'],
      heart: ['Lavender', 'Geranium'],
      base: ['Driftwood', 'Vetiver']
    }
  },
  {
    id: 'p_006',
    name: 'Freesia in Bloom',
    brand: 'Lumina',
    description: 'Capturing the first days of spring. Bright, green, and wonderfully floral with dominant notes of white freesia and crisp pear.',
    price: 185,
    images: [
      'https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Women',
    sizeOptions: ['30ml', '100ml'],
    scentNotes: {
      top: ['Pear', 'Melon'],
      heart: ['White Freesia', 'Lily of the Valley'],
      base: ['Patchouli', 'White Musk']
    }
  },
  {
    id: 'p_007',
    name: 'Leather & Lace',
    brand: 'Maison Noir',
    description: 'A study in contrasts. The rough masculinity of worn black leather juxtaposed beautifully against the powdery femininity of violet and iris.',
    price: 310,
    images: [
      'https://images.unsplash.com/photo-1595535373300-34446f2c69d8?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587442111104-e53ed42f2ea5?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Unisex',
    sizeOptions: ['50ml', '100ml'],
    scentNotes: {
      top: ['Bergamot', 'Violet Leaf'],
      heart: ['Iris', 'Cardamom'],
      base: ['Black Leather', 'Oakmoss']
    }
  },
  {
    id: 'p_008',
    name: 'Spiced Fig',
    brand: 'Artisan Parfumerie',
    description: 'Warm, earthy, and inviting. The sweetness of ripe black figs is tempered by spicy cloves and grounded in rich, aromatic cedar.',
    price: 245,
    images: [
      'https://images.unsplash.com/photo-1590736969955-71cc94801759?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=600&auto=format&fit=crop'
    ],
    category: 'Unisex',
    sizeOptions: ['50ml', '100ml'],
    scentNotes: {
      top: ['Fig Leaves', 'Black Pepper'],
      heart: ['Ripe Fig', 'Clove'],
      base: ['Cedar', 'Tonka Bean']
    }
  }
];
