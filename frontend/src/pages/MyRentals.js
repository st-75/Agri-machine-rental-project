import React, { useState, useEffect } from 'react';
import { rentalAPI } from '../services/api';
import './MyRentals.css';

const MyRentals = () => {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRentals();
  }, []);

  const fetchRentals = async () => {
    try {
      setLoading(true);
      const response = await rentalAPI.getUserRentals();
      if (response.data.success) {
        setRentals(response.data.rentals);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      console.error('Error fetching rentals:', err);
      setError(err.response?.data?.message || 'Error fetching rentals');
    } finally {
      setLoading(false);
    }
  };

  const completeRental = async (rentalId) => {
    try {
      const response = await rentalAPI.completeRental(rentalId);
      if (response.data.success) {
        alert('Rental completed successfully!');
        fetchRentals(); // Refresh the list
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      console.error('Error completing rental:', err);
      alert(err.response?.data?.message || 'Error completing rental');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  const getStatusColor = (status) => {
    return status === 'Completed' ? '#4caf50' : '#ff9800';
  };

  if (loading) {
    return <div className="my-rentals-container"><h2>Loading your rentals...</h2></div>;
  }

  return (
    <div className="my-rentals-container">
      <div className="my-rentals-header">
        <h1>📦 My Rented Equipment</h1>
        <p>Manage and track all your rental equipment</p>
      </div>

      {error && <div className="my-rentals-error">{error}</div>}

      {rentals.length === 0 ? (
        <div className="my-rentals-empty">
          <p>You haven't rented any equipment yet.</p>
          <a href="/machinery-list" className="btn-browse">Browse Available Equipment</a>
        </div>
      ) : (
        <div className="rentals-grid">
          {rentals.map((rental) => (
            <div key={rental.id} className="rental-card">
              <div className="rental-header">
                <h3>{rental.Machinery.name}</h3>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(rental.status) }}
                >
                  {rental.status}
                </span>
              </div>

              {rental.Machinery.imagePath && (
                <img
                  src={`http://localhost:5000${rental.Machinery.imagePath}`}
                  alt={rental.Machinery.name}
                  className="rental-image"
                />
              )}

              <div className="rental-details">
                <div className="detail-row">
                  <label>Category:</label>
                  <span>{rental.Machinery?.Category?.name || 'N/A'}</span>
                </div>

                <div className="detail-row">
                  <label>Description:</label>
                  <span>{rental.Machinery?.description || 'N/A'}</span>
                </div>

                <div className="detail-row">
                  <label>Owner:</label>
                  <span>{rental.Machinery?.owner?.name || 'N/A'} ({rental.Machinery?.owner?.email || 'N/A'})</span>
                </div>

                <div className="detail-row">
                  <label>Start Date:</label>
                  <span>{formatDate(rental.startTime)}</span>
                </div>

                <div className="detail-row">
                  <label>End Date:</label>
                  <span>{formatDate(rental.endTime)}</span>
                </div>

                <div className="detail-row">
                  <label>Duration:</label>
                  <span>{rental.totalHours} hours</span>
                </div>

                <div className="detail-row">
                  <label>Rate:</label>
                  <span>${rental.Machinery?.rentPerHour || 'N/A'}/hour</span>
                </div>

                <div className="detail-row total-cost">
                  <label>Total Cost:</label>
                  <span>${parseFloat(rental.totalCost)?.toFixed(2) || 'N/A'}</span>
                </div>
              </div>

              {rental.status === 'Active' && (
                <button
                  className="btn-complete"
                  onClick={() => completeRental(rental.id)}
                >
                  ✓ Complete Rental
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRentals;
