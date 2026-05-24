import { Product } from '../shop-context';

export const CATEGORIES = [
  'All', 'Tech', 'Clothing', 'Shoes', 'Accessories',
  'Beauty', 'Home', 'Sports', 'Books',
];

export const DUMMY_PRODUCTS: Product[] = [
  // ── Tech ──────────────────────────────────────────────────────────────────
  {
    id: '1',
    name: 'Wireless Noise-Cancelling Headphones',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
    category: 'Tech',
  },
  {
    id: '2',
    name: 'Smart Home Speaker',
    price: 199.00,
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66ea?w=400&q=80',
    category: 'Tech',
  },
  {
    id: '3',
    name: 'Mechanical Gaming Keyboard',
    price: 149.95,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80',
    category: 'Tech',
  },
  {
    id: '4',
    name: 'Ultra-Wide Curved Monitor',
    price: 549.00,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80',
    category: 'Tech',
  },
  {
    id: '5',
    name: 'Wireless Charging Pad',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=400&q=80',
    category: 'Tech',
  },

  // ── Clothing ───────────────────────────────────────────────────────────────
  {
    id: '6',
    name: 'Premium Cotton T-Shirt',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
    category: 'Clothing',
  },
  {
    id: '7',
    name: 'Slim Fit Chino Trousers',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&q=80',
    category: 'Clothing',
  },
  {
    id: '8',
    name: 'Oversized Hoodie',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&q=80',
    category: 'Clothing',
  },
  {
    id: '9',
    name: 'Classic Denim Jacket',
    price: 119.00,
    image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400&q=80',
    category: 'Clothing',
  },

  // ── Shoes ─────────────────────────────────────────────────────────────────
  {
    id: '10',
    name: 'Classic White Sneakers',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&q=80',
    category: 'Shoes',
  },
  {
    id: '11',
    name: 'Running Performance Shoes',
    price: 134.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
    category: 'Shoes',
  },
  {
    id: '12',
    name: 'Chelsea Ankle Boots',
    price: 165.00,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=400&q=80',
    category: 'Shoes',
  },

  // ── Accessories ───────────────────────────────────────────────────────────
  {
    id: '13',
    name: 'Minimalist Leather Watch',
    price: 129.50,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
    category: 'Accessories',
  },
  {
    id: '14',
    name: 'Polarized Sunglasses',
    price: 89.00,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80',
    category: 'Accessories',
  },
  {
    id: '15',
    name: 'Genuine Leather Wallet',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80',
    category: 'Accessories',
  },
  {
    id: '16',
    name: 'Canvas Backpack',
    price: 74.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
    category: 'Accessories',
  },

  // ── Beauty ────────────────────────────────────────────────────────────────
  {
    id: '17',
    name: 'Hydrating Face Serum',
    price: 48.00,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
    category: 'Beauty',
  },
  {
    id: '18',
    name: 'Luxury Perfume Set',
    price: 120.00,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80',
    category: 'Beauty',
  },

  // ── Home ──────────────────────────────────────────────────────────────────
  {
    id: '19',
    name: 'Minimalist Table Lamp',
    price: 65.00,
    image: 'https://images.unsplash.com/photo-1534275288132-9f0df3797e1f?w=400&q=80',
    category: 'Home',
  },
  {
    id: '20',
    name: 'Scented Soy Candle Set',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1603905736995-9b45cd0bf4f5?w=400&q=80',
    category: 'Home',
  },

  // ── Sports ────────────────────────────────────────────────────────────────
  {
    id: '21',
    name: 'Yoga Mat Pro',
    price: 45.00,
    image: 'https://images.unsplash.com/photo-1601925228007-40cd8be2f0bc?w=400&q=80',
    category: 'Sports',
  },
  {
    id: '22',
    name: 'Stainless Steel Water Bottle',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
    category: 'Sports',
  },

  // ── Books ─────────────────────────────────────────────────────────────────
  {
    id: '23',
    name: 'Atomic Habits – James Clear',
    price: 18.99,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
    category: 'Books',
  },
  {
    id: '24',
    name: 'Deep Work – Cal Newport',
    price: 16.50,
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80',
    category: 'Books',
  },
];
