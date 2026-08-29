import React, { useState, useEffect } from 'react';
import { machineryAPI } from '../services/api';
import './MyMachineries.css';

const MyMachineries = () => {
  const [machineries, setMachineries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMachineries();
  }, []);

  const fetchMachineries = async () => {
    try {
      setLoading(true);
      const response = await machineryAPI.getUserMachineries();
      if (response.data.success) {
        setMachineries(response.data.machineries);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      console.error('Error fetching machineries:', err);
      setError(err.response?.data?.message || 'Error fetching machineries');
    } finally {
      setLoading(false);
    }
  };

  const deleteMachinery = async (machineryId) => {
    if (!window.confirm('Are you sure you want to delete this machinery?')) {
      return;
    }

    try {
      const response = await machineryAPI.deleteMachinery(machineryId);
      if (response.data.success) {
        alert('Machinery deleted successfully!');
        fetchMachineries(); // Refresh the list
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      console.error('Error deleting machinery:', err);
      alert(err.response?.data?.message || 'Error deleting machinery');
    }
  };

  const getAvailabilityColor = (isAvailable) => {
    return isAvailable ? '#4caf50' : '#ff9800';
  };

  if (loading) {
    return <div className="my-machineries-container"><h2>Loading your machineries...</h2></div>;
  }

  return (
    <div className="my-machineries-container">
      <div className="my-machineries-header">
        <h1>🏭 My Added Equipment</h1>
        <p>Manage all your added machinery and equipment</p>
      </div>

      {error && <div className="my-machineries-error">{error}</div>}

      {machineries.length === 0 ? (
        <div className="my-machineries-empty">
          <p>You haven't added any equipment yet.</p>
          <a href="/add-machinery" className="btn-add-machinery">+ Add New Equipment</a>
        </div>
      ) : (
        <div className="machineries-grid">
          {machineries.map((machinery) => (
            <div key={machinery.id} className="machinery-card">
              <div className="machinery-header">
                <h3>{machinery.name}</h3>
                <span
                  className="availability-badge"
                  style={{ backgroundColor: getAvailabilityColor(machinery.isAvailable) }}
                >
                  {machinery.isAvailable ? '✓ Available' : '⊗ Rented'}
                </span>
              </div>

              {machinery.imagePath && (
                <img
                  src={`http://localhost:5000${machinery.imagePath}`}
                  alt={machinery.name}
                  className="machinery-image"
                />
              )}

              <div className="machinery-details">
                <div className="detail-row">
                  <label>Category:</label>
                  <span>{machinery.Category?.name || 'N/A'}</span>
                </div>

                <div className="detail-row">
                  <label>Description:</label>
                  <span>{machinery.description || 'N/A'}</span>
                </div>

                <div className="detail-row">
                  <label>Rent Per Hour:</label>
                  <span className="price">${machinery.rentPerHour}</span>
                </div>

                <div className="detail-row">
                  <label>Status:</label>
                  <span>
                    {machinery.isAvailable ? (
                      <span style={{ color: '#4caf50', fontWeight: 'bold' }}>Available for Rent</span>
                    ) : (
                      <span style={{ color: '#ff9800', fontWeight: 'bold' }}>Currently Rented</span>
                    )}
                  </span>
                </div>
              </div>

              <div className="machinery-actions">
                <button
                  className="btn-delete"
                  onClick={() => deleteMachinery(machinery.id)}
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyMachineries;
