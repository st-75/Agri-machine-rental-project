import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { machineryAPI } from '../services/api';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [totalCount, setTotalCount] = useState(0);
  const [categories, setCategories] = useState([]);
  const [machinery, setMachinery] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const isLoggedIn = !!localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [countRes, categoriesRes, machineryRes] = await Promise.all([
        machineryAPI.getMachineryCount(),
        machineryAPI.getCategories(),
        machineryAPI.getAllMachinery(),
      ]);

      setTotalCount(countRes.data.totalAvailable);
      setCategories(categoriesRes.data.categories);
      setMachinery(machineryRes.data.machinery);
    } catch (err) {
      setError('Error loading dashboard data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryFilter = async (categoryId) => {
    try {
      setSelectedCategory(categoryId);
      setLoading(true);

      if (categoryId === null) {
        const res = await machineryAPI.getAllMachinery();
        setMachinery(res.data.machinery);
      } else {
        const res = await machineryAPI.getMachineryByCategory(categoryId);
        setMachinery(res.data.machinery);
      }
    } catch (err) {
      setError('Error filtering machinery');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRent = (machineId) => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }
    navigate(`/rent/${machineId}`);
  };

  return (
    <div className="dashboard-container">
      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card">
          <h2>Total Available Machinery</h2>
          <p className="stat-number">{totalCount}</p>
          <span className="stat-label">machines ready to rent</span>
        </div>
      </div>

      {/* Categories Section */}
      <div className="categories-section">
        <h2>Filter by Category</h2>
        <div className="categories-list">
          <button
            className={`category-btn ${selectedCategory === null ? 'active' : ''}`}
            onClick={() => handleCategoryFilter(null)}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
              onClick={() => handleCategoryFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Machinery Grid */}
      <div className="machinery-section">
        <h2>Available Machinery</h2>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
          <div className="loading">Loading machinery...</div>
        ) : machinery.length === 0 ? (
          <div className="no-data">
            <p>No machinery available with this filter</p>
          </div>
        ) : (
          <div className="machinery-grid">
            {machinery.map((item) => (
              <div key={item.id} className="machinery-card">
                {item.imagePath && (
                  <img
                    src={`http://localhost:5000${item.imagePath}`}
                    alt={item.name}
                    className="machinery-image"
                  />
                )}
                {!item.imagePath && <div className="no-image">No Image</div>}

                <div className="machinery-content">
                  <h3>{item.name}</h3>
                  <p className="description">{item.description}</p>

                  <div className="machinery-details">
                    <span className="category">{item.Category?.name}</span>
                    <span className="price">₹{item.rentPerHour}/hour</span>
                  </div>

                  <div className="machinery-owner">
                    <span className="owner-label">Owner:</span>
                    <span className="owner-name">{item.owner?.name}</span>
                  </div>

                  <button
                    className="rent-btn"
                    onClick={() => handleRent(item.id)}
                    disabled={!item.isAvailable}
                  >
                    {item.isAvailable ? 'Rent Now' : 'Not Available'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
