import type { Product } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic Leather Tote',
    description: 'Elegant leather tote with gold hardware. Perfect for work or travel. Crafted from premium leather with a spacious interior.',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    category: 'Tote',
    colors: [
      { color: 'Tan', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
      { color: 'Black', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
      { color: 'Burgundy', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop' },
      { color: 'Cream', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
    ],
  },
  {
    id: 2,
    name: 'Crossbody Saddle Bag',
    description: 'Chic small crossbody in soft suede. Adjustable strap for day or evening wear.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop',
    category: 'Crossbody',
    colors: [
      { color: 'Blush', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop' },
      { color: 'Camel', image: 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=400&h=400&fit=crop' },
      { color: 'Navy', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
    ],
  },
  {
    id: 3,
    name: 'Structured Top Handle',
    description: 'Sophisticated structured bag with top handle. Timeless design for the modern woman.',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop',
    category: 'Top Handle',
    colors: [
      { color: 'Black', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
      { color: 'White', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop' },
      { color: 'Tan', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
    ],
  },
  {
    id: 5,
    name: 'Woven Straw Tote',
    description: 'Summer-ready woven straw tote with leather trim. Lightweight and perfect for warm days.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    category: 'Tote',
    colors: [
      { color: 'Natural', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop' },
      { color: 'Black trim', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
    ],
  },
  {
    id: 6,
    name: 'Quilted Flap Bag',
    description: 'Timeless quilted design. A classic that never goes out of style.',
    price: 279.99,
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop',
    category: 'Flap',
    colors: [
      { color: 'Cream', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop' },
      { color: 'Black', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
      { color: 'Burgundy', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
    ],
  },
  {
    id: 8,
    name: 'Satchel with Shoulder Strap',
    description: 'Professional satchel with detachable shoulder strap. Ideal for work or weekend.',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop',
    category: 'Satchel',
    colors: [
      { color: 'Burgundy', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop' },
      { color: 'Black', image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop' },
      { color: 'Navy', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop' },
    ],
  },
];
