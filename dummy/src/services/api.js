// src/services/api.js

// Mock API functions for e-commerce app

// For demo purposes, we'll use a delay to simulate network requests
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock product data
const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    description: "Premium wireless headphones with noise cancellation."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    description: "Track your fitness and stay connected with this smart watch."
  },
  {
    id: 3,
    name: "Cotton T-Shirt",
    price: 19.99,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80",
    description: "Comfortable cotton t-shirt, perfect for everyday wear."
  },
  // Add more products as needed
];

// Mock API functions
export const fetchProducts = async (filters = {}) => {
  await delay(500); // Simulate network delay
  
  let filteredProducts = [...products];
  
  // Apply category filter
  if (filters.category) {
    filteredProducts = filteredProducts.filter(
      product => product.category.toLowerCase() === filters.category.toLowerCase()
    );
  }
  
  // Apply price filters
  if (filters.minPrice) {
    filteredProducts = filteredProducts.filter(
      product => product.price >= parseFloat(filters.minPrice)
    );
  }
  
  if (filters.maxPrice) {
    filteredProducts = filteredProducts.filter(
      product => product.price <= parseFloat(filters.maxPrice)
    );
  }
  
  return filteredProducts;
};

export const fetchFeaturedProducts = async () => {
  await delay(500);
  // Just return a subset of products as "featured"
  return products.slice(0, 3);
};

export const fetchProductById = async (id) => {
  await delay(300);
  const product = products.find(p => p.id === parseInt(id));
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
};

export const placeOrder = async (orderData) => {
  await delay(1000); // Longer delay to simulate payment processing
  
  // In a real app, you would send this data to your backend
  console.log('Order placed:', orderData);
  
  // Return a mock order confirmation
  return {
    orderId: 'ORD-' + Math.floor(Math.random() * 1000000),
    status: 'success',
    timestamp: new Date().toISOString()
  };
};

// Add more API functions as needed