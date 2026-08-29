import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { machineryAPI } from '../services/api';
import '../styles/AddMachinery.css';

const AddMachinery = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    categoryId: '',
    rentPerHour: '',
    image: null,
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  // Fetch categories on mount
  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await machineryAPI.getCategories();
        setCategories(response.data.categories);
      } catch (err) {
        setError('Error loading categories');
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size must be less than 5MB');
        return;
      }

      setFormData((prev) => ({
        ...prev,
        image: file,
      }));

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate form
      if (!formData.name || !formData.categoryId || !formData.rentPerHour) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      if (parseFloat(formData.rentPerHour) <= 0) {
        setError('Rent per hour must be greater than 0');
        setLoading(false);
        return;
      }

      // Create form data for file upload
      const uploadFormData = new FormData();
      uploadFormData.append('name', formData.name);
      uploadFormData.append('description', formData.description);
      uploadFormData.append('categoryId', formData.categoryId);
      uploadFormData.append('rentPerHour', formData.rentPerHour);
      if (formData.image) {
        uploadFormData.append('image', formData.image);
      }

      const response = await machineryAPI.addMachinery(uploadFormData);

      if (response.data.success) {
        setSuccess('Machinery added successfully! Redirecting...');
        setTimeout(() => {
          navigate('/machinery-list');
        }, 1500);
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Error adding machinery. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-machinery-container">
      <div className="add-machinery-card">
        <h1>Add Your Machinery</h1>
        <p className="subtitle">List your agricultural machinery for rent</p>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Machinery Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Mahindra Tractor"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your machinery condition, features, etc."
              rows="4"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="categoryId">Category *</label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              disabled={loading}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="rentPerHour">Rent Per Hour (₹) *</label>
            <input
              type="number"
              id="rentPerHour"
              name="rentPerHour"
              value={formData.rentPerHour}
              onChange={handleChange}
              placeholder="Enter hourly rent amount"
              step="0.01"
              min="0"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Machinery Image</label>
            <input
              type="file"
              id="image"
              name="image"
              onChange={handleImageChange}
              accept="image/*"
              disabled={loading}
            />
            <p className="file-help">Maximum file size: 5MB. Formats: JPG, PNG, GIF, WebP</p>

            {imagePreview && (
              <div className="image-preview">
                <img src={imagePreview} alt="Preview" />
              </div>
            )}
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? 'Adding Machinery...' : 'Add Machinery'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddMachinery;
