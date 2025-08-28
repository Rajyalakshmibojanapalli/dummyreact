import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchProducts } from '../services/api';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ category: '', minPrice: '', maxPrice: '' });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts(filters);
        setProducts(data);
        
        // Extract unique categories
        const uniqueCategories = [...new Set(data.map(product => product.category))];
        setCategories(uniqueCategories);
      } catch (error) {
        console.error("Failed to load products:", error);
      } finally {
        setLoading(false);
      }
    };
    
    loadProducts();
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col md:flex-row">
      <aside className="w-full md:w-1/4 pr-0 md:pr-6 mb-6 md:mb-0">
        <div className="border rounded-lg p-4">
          <h2 className="text-xl font-semibold mb-4">Filters</h2>
          
          <div className="mb-4">
            <label className="block mb-2">Category</label>
            <select 
              name="category" 
              value={filters.category} 
              onChange={handleFilterChange}
              className="w-full border rounded p-2"
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div className="mb-4">
            <label className="block mb-2">Price Range</label>
            <div className="flex items-center">
              <input 
                type="number" 
                name="minPrice" 
                placeholder="Min" 
                value={filters.minPrice} 
                onChange={handleFilterChange}
                className="w-1/2 border rounded p-2 mr-2"
              />
              <span>-</span>
              <input 
                type="number" 
                name="maxPrice" 
                placeholder="Max" 
                value={filters.maxPrice} 
                onChange={handleFilterChange}
                className="w-1/2 border rounded p-2 ml-2"
              />
            </div>
          </div>
        </div>
      </aside>

      <main className="w-full md:w-3/4">
        <h1 className="text-2xl font-bold mb-6">All Products</h1>
        
        {loading ? (
          <div className="flex justify-center">
            <p>Loading products...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map(product => (
              <div key={product.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">{product.category}</p>
                  <p className="text-gray-700 mb-2">${product.price.toFixed(2)}</p>
                  <div className="flex justify-between">
                    <Link to={`/products/${product.id}`} className="text-blue-600 hover:underline">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default ProductsPage;