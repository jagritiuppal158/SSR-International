export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  images: string[];
  category: 'Men' | 'Women' | 'Unisex';
  sizeOptions: string[];
  scentNotes: {
    top: string[];
    heart: string[];
    base: string[];
  };
}
