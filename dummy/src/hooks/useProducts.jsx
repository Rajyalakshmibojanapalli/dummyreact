// src/hooks/useProduct.js
import { useState, useEffect } from 'react';
import { fetchProductById } from '../services/api';

export function useProducts(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!productId) {
          setProduct(null);
          return;
        }
        
        const data = await fetchProductById(productId);
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    getProduct();
  }, [productId]);

  return { product, loading, error };
}