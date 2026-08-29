import React, { useState, useEffect } from 'react';
import { machineryAPI } from '../services/api';
import '../styles/MachineryList.css';

const MachineryList = () => {
  const [machinery, setMachinery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    categoryId: '',
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchMachinery();
    fetchCategories();
  }, [filters.categoryId]);

  const fetchMachinery = async () => {
    try {
      setLoading(true);
      const response = await machineryAPI.getAllMachinery(
        filters.categoryId || undefined
      );
      setMachinery(response.data.machinery);
    } catch (err) {
      setError('Error loading machinery list');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await machineryAPI.getCategories();
      setCategories(response.data.categories);
    } catch (err) {
      console.error('Error loading categories:', err);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="machinery-list-container">
      <h1>Available Machinery</h1>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <label htmlFor="categoryId">Filter by Category:</label>
          <select
            id="categoryId"
            name="categoryId"
            value={filters.categoryId}
            onChange={handleFilterChange}
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading machinery...</div>
      ) : machinery.length === 0 ? (
        <div className="no-data">
          <p>No machinery available</p>
        </div>
      ) : (
        <div className="machinery-list">
          {machinery.map((item) => (
            <div key={item.id} className="machinery-list-item">
              {item.imagePath && (
                <img
                  src={`http://localhost:5000${item.imagePath}`}
                  alt={item.name}
                  className="item-image"
                />
              )}
              {!item.imagePath && <div className="no-image">No Image</div>}

              <div className="item-details">
                <h3>{item.name}</h3>
                <p className="description">{item.description}</p>

                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Category:</span>
                    <span className="value">{item.Category?.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Rent per Hour:</span>
                    <span className="value">₹{item.rentPerHour}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Owner:</span>
                    <span className="value">{item.owner?.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Status:</span>
                    <span className={`status ${item.isAvailable ? 'available' : 'rented'}`}>
                      {item.isAvailable ? 'Available' : 'Rented'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MachineryList;
