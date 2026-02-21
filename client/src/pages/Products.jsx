import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = '/api/products';
      const params = [];
      if (selectedCategory !== 'all') params.push(`category=${selectedCategory}`);
      if (search) params.push(`search=${search}`);
      if (params.length) url += '?' + params.join('&');

      const { data } = await axios.get(url);
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setSearchParams(cat !== 'all' ? { category: cat } : {});
  };

  const categories = [
    { value: 'all', label: 'All', icon: '🛍️' },
    { value: 'gym', label: 'Gym', icon: '💪' },
    { value: 'football', label: 'Football', icon: '⚽' },
    { value: 'essentials', label: 'Essentials', icon: '🩲' },
  ];

  return (
    <div style={{ background: '#1a1a2e', minHeight: '100vh', color: 'white' }}>
      <div className="container py-5">
        <h2 className="fw-bold mb-4">🛒 All Products</h2>

        {/* Search & Filter Bar */}
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <form onSubmit={handleSearch} className="d-flex gap-2">
              <input
                type="text"
                className="form-control"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ background: '#16213e', border: '1px solid #333', color: 'white' }}
              />
              <button type="submit" className="btn text-white px-4" style={{ background: '#e94560' }}>
                <i className="bi bi-search"></i>
              </button>
            </form>
          </div>
          <div className="col-md-6">
            <div className="d-flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  className="btn btn-sm"
                  onClick={() => handleCategoryChange(cat.value)}
                  style={{
                    background: selectedCategory === cat.value ? '#e94560' : '#16213e',
                    color: 'white',
                    border: '1px solid #333',
                    borderRadius: '20px',
                  }}
                >
                  {cat.icon} {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results count */}
        {!loading && (
          <p className="text-secondary mb-3">
            Showing <strong className="text-white">{products.length}</strong> products
            {selectedCategory !== 'all' && ` in ${selectedCategory}`}
          </p>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-border" style={{ color: '#e94560', width: '3rem', height: '3rem' }}></div>
            <p className="text-secondary mt-3">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem' }}>🔍</div>
            <h5 className="text-secondary mt-2">No products found</h5>
            <button onClick={() => { setSearch(''); handleCategoryChange('all'); }} className="btn btn-outline-light mt-2">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="row">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
