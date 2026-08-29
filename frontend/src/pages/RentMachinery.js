import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { machineryAPI, rentalAPI } from '../services/api';
import '../styles/RentMachinery.css';

const RentMachinery = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [machinery, setMachinery] = useState(null);
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
  });
  const [calculation, setCalculation] = useState({
    hours: 0,
    cost: 0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch machinery details
  useEffect(() => {
    const fetchMachinery = async () => {
      try {
        const response = await machineryAPI.getAllMachinery();
        const foundMachinery = response.data.machinery.find(
          (m) => m.id === parseInt(id)
        );
        if (foundMachinery) {
          setMachinery(foundMachinery);
        } else {
          setError('Machinery not found');
        }
      } catch (err) {
        setError('Error loading machinery details');
        console.error(err);
      }
    };
    fetchMachinery();
  }, [id]);

  // Calculate hours and cost when dates change
  useEffect(() => {
    if (formData.startTime && formData.endTime && machinery) {
      const start = new Date(formData.startTime);
      const end = new Date(formData.endTime);

      if (end <= start) {
        setError('End time must be after start time');
        setCalculation({ hours: 0, cost: 0 });
        return;
      }

      const hours = (end - start) / (1000 * 60 * 60);
      const cost = hours * machinery.rentPerHour;

      setCalculation({
        hours: parseFloat(hours.toFixed(2)),
        cost: parseFloat(cost.toFixed(2)),
      });
      setError('');
    }
  }, [formData.startTime, formData.endTime, machinery]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      if (!formData.startTime || !formData.endTime) {
        setError('Please select both start and end times');
        setLoading(false);
        return;
      }

      const response = await rentalAPI.createRental({
        machineryId: parseInt(id),
        startTime: new Date(formData.startTime),
        endTime: new Date(formData.endTime),
      });

      if (response.data.success) {
        setSuccess('Rental booked successfully! Redirecting to dashboard...');
        setTimeout(() => {
          navigate('/');
        }, 1500);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Error booking machinery. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (!machinery) {
    return (
      <div className="rent-machinery-container">
        <div className="loading">{loading ? 'Loading...' : error || 'Machinery not found'}</div>
      </div>
    );
  }

  return (
    <div className="rent-machinery-container">
      <div className="rent-machinery-card">
        <h1>Rent Machinery</h1>

        <div className="machinery-details-section">
          {machinery.imagePath && (
            <img
              src={`http://localhost:5000${machinery.imagePath}`}
              alt={machinery.name}
              className="machinery-image"
            />
          )}
          {!machinery.imagePath && <div className="no-image">No Image</div>}

          <div className="details">
            <h2>{machinery.name}</h2>
            <p className="description">{machinery.description}</p>

            <div className="info-section">
              <div className="info-item">
                <span className="label">Category:</span>
                <span className="value">{machinery.Category?.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Owner:</span>
                <span className="value">{machinery.owner?.name}</span>
              </div>
              <div className="info-item highlighted">
                <span className="label">Hourly Rate:</span>
                <span className="value">₹{machinery.rentPerHour}/hour</span>
              </div>
            </div>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="startTime">Start Date & Time *</label>
            <input
              type="datetime-local"
              id="startTime"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
              disabled={loading}
              min={new Date().toISOString().slice(0, 16)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="endTime">End Date & Time *</label>
            <input
              type="datetime-local"
              id="endTime"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
              disabled={loading}
              min={formData.startTime || new Date().toISOString().slice(0, 16)}
            />
          </div>

          {calculation.hours > 0 && (
            <div className="calculation-section">
              <div className="calc-item">
                <span className="label">Total Hours:</span>
                <span className="value">{calculation.hours} hours</span>
              </div>
              <div className="calc-item highlighted">
                <span className="label">Total Cost:</span>
                <span className="value">₹{calculation.cost}</span>
              </div>
            </div>
          )}

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RentMachinery;
