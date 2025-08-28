// File: src/components/ProductCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'react-feather';
import { useCart } from '../hooks/useCart';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="h-64 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transform hover:scale-105 transition duration-500"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-gray-800 mb-2 hover:text-indigo-600">{product.name}</h3>
        </Link>
        <div className="flex justify-between items-center">
          <p className="text-indigo-600 font-bold">${product.price.toFixed(2)}</p>
          <button 
            onClick={() => addToCart(product)}
            className="bg-indigo-500 text-white p-2 rounded-full hover:bg-indigo-600 transition duration-300"
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
        <div className="mt-2 text-sm text-gray-500">
          {product.sizes.join(', ')} • {product.colors.length} colors
        </div>
      </div>
    </div>
  );
};

export default ProductCard;