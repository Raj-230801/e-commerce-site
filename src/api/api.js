import axios from 'axios';

// Base URL for your backend API (replace if you have one)
const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// --- Mock Data (for frontend development without a real backend initially) ---
const mockProducts = [
  {
    id: '1',
    name: 'Acoustic Guitar Pro',
    description: 'Beautifully crafted acoustic guitar with a rich, warm tone. Perfect for beginners and seasoned musicians.',
    price: 349.99,
    imageUrl: '../images/Acoustic Guitar Pro.png', // Updated
    category: 'Musical Instruments',
    stock: 15,
    rating: 4.8
  },
  {
    id: '2',
    name: 'Vintage Leather Backpack',
    description: 'Durable and stylish leather backpack, ideal for travel, work, or daily adventures. Features multiple compartments.',
    price: 89.50,
    imageUrl: '../images/Vintage Leather Backpack.png', // Updated
    category: 'Bags & Accessories',
    stock: 50,
    rating: 4.5
  },
  {
    id: '3',
    name: 'Smart Home Speaker X2',
    description: 'Voice-controlled smart speaker with impressive sound quality and integrated AI assistant. Control your smart home devices.',
    price: 129.00,
    imageUrl: '../images/Smart Home Speaker X2.png', // Updated
    category: 'Electronics',
    stock: 80,
    rating: 4.7
    
  },
  {
    id: '4',
    name: 'Organic Green Tea Blend',
    description: 'Finest selection of organic green tea leaves, offering a refreshing and healthy beverage. Antioxidant-rich.',
    price: 15.75,
    imageUrl: '../images/Organic Green Tea Blend.png', // Updated
    category: 'Food & Beverages',
    stock: 200,
    rating: 4.9
  },
  {
    id: '5',
    name: 'Professional DSLR Camera',
    description: 'Capture stunning photos and videos with this high-performance DSLR camera. Comes with two versatile lenses.',
    price: 899.00,
    imageUrl: '../images/Professional DSLR Camera Kit.png', // Updated
    category: 'Electronics',
    stock: 10,
    rating: 4.6
  },
  {
    id: '6',
    name: 'Classic Board Game Collection',
    description: 'A set of timeless board games for family fun nights. Includes Chess, Checkers, and more.',
    price: 45.00,
    imageUrl: '../images/Classic Board Game Collection.png', // Updated
    category: 'Toys & Games',
    stock: 75,
    rating: 4.2
  },
  {
    id: '7',
    name: 'Luxury Scented Candle Set',
    description: 'Hand-poured candles with exquisite natural fragrances. Perfect for creating a relaxing ambiance.',
    price: 28.00,
    imageUrl: '../images/Luxury Scented Candle Set.png', // Updated
    category: 'Home Decor',
    stock: 120,
    rating: 4.7
  },
  {
    id: '8',
    name: 'Ergonomic Office Chair Pro',
    description: 'Advanced ergonomic design for maximum comfort and support during long working hours. Adjustable features.',
    price: 299.00,
    imageUrl: '../images/Ergonomic Office Chair Pro.png', // Updated
    category: 'Home & Office',
    stock: 25,
    rating: 4.8
  },
  {
    id: '9',
    name: 'Wireless Gaming Headset',
    description: 'Immersive sound and comfortable design for serious gamers. Noise-cancelling microphone.',
    price: 79.99,
    imageUrl: '../images/Wireless Gaming Headset.png', // Updated
    category: 'Electronics',
    stock: 60,
    rating: 4.5
  },
  {
    id: '10',
    name: 'High-Performance Running Shoes',
    description: 'Lightweight and breathable running shoes designed for optimal performance and comfort.',
    price: 110.00,
    imageUrl: '../images/High-Performance Running Shoes.png', // Updated
    category: 'Footwear',
    stock: 90,
    rating: 4.7
  },
];

// --- API Functions (Using mock data for now) ---
export const fetchProducts = async () => {
  // In a real app: return (await api.get('/products')).data;
  return new Promise(resolve => setTimeout(() => resolve(mockProducts), 500));
};

export const fetchProductById = async (id) => {
  // In a real app: return (await api.get(`/products/${id}`)).data;
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === id);
      if (product) {
        resolve(product);
      } else {
        reject(new Error('Product not found'));
      }
    }, 500);
  });
};

export const placeOrder = async (orderData) => {
  // In a real app: return (await api.post('/orders', orderData)).data;
  console.log('Placing order:', orderData);
  return new Promise(resolve => setTimeout(() => resolve({ success: true, orderId: 'ORD12345' }), 1000));
};

// You'd also have functions for:
// - User registration: api.post('/auth/register', userData)
// - User login: api.post('/auth/login', credentials)
// - User profile update: api.put('/users/:id', userData)
// - Category fetching: api.get('/categories')
// - Search products: api.get('/products/search?query=...')