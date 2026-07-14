import { useState, useEffect } from 'react';

const AMENITY_OPTIONS = [
  'WiFi', 'Pool', 'Spa', 'Gym', 'Restaurant', 'Bar',
  'Room Service', 'Parking', 'Airport Shuttle', 'Pet Friendly',
  'Business Center', 'Laundry', 'Air Conditioning', 'Balcony'
];

const initialFormData = {
  name: '',
  description: '',
  city: '',
  country: '',
  address: '',
  starRating: '',
  pricePerNight: '',
  amenities: []
};

function HotelForm({ hotel, onSubmit, loading = false, error = null }) {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (hotel) {
      setFormData({
        name: hotel.name || '',
        description: hotel.description || '',
        city: hotel.city || '',
        country: hotel.country || '',
        address: hotel.address || '',
        starRating: hotel.starRating || '',
        pricePerNight: hotel.pricePerNight ?? '',
        amenities: hotel.amenities || []
      });
    }
  }, [hotel]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Hotel name is required';
    if (formData.name.length > 100) newErrors.name = 'Hotel name must be at most 100 characters';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (formData.city.length > 100) newErrors.city = 'City must be at most 100 characters';
    if (formData.description.length > 2000) newErrors.description = 'Description must be at most 2000 characters';
    if (formData.starRating && (formData.starRating < 1 || formData.starRating > 5)) {
      newErrors.starRating = 'Star rating must be between 1 and 5';
    }
    if (formData.pricePerNight !== '' && Number(formData.pricePerNight) < 0) {
      newErrors.pricePerNight = 'Price must be a positive number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleAmenityToggle = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submitData = { ...formData };
    if (submitData.starRating) submitData.starRating = Number(submitData.starRating);
    if (submitData.pricePerNight !== '') submitData.pricePerNight = Number(submitData.pricePerNight);
    else delete submitData.pricePerNight;
    if (!submitData.starRating) delete submitData.starRating;

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      <div className="row g-3">
        <div className="col-md-6">
          <label htmlFor="name" className="form-label">Hotel Name *</label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter hotel name"
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="city" className="form-label">City *</label>
          <input
            type="text"
            className={`form-control ${errors.city ? 'is-invalid' : ''}`}
            id="city"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter city"
          />
          {errors.city && <div className="invalid-feedback">{errors.city}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="country" className="form-label">Country</label>
          <input
            type="text"
            className="form-control"
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            placeholder="Enter country"
          />
        </div>

        <div className="col-md-6">
          <label htmlFor="address" className="form-label">Address</label>
          <input
            type="text"
            className="form-control"
            id="address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter address"
          />
        </div>

        <div className="col-12">
          <label htmlFor="description" className="form-label">Description</label>
          <textarea
            className={`form-control ${errors.description ? 'is-invalid' : ''}`}
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="3"
            placeholder="Describe the hotel..."
          ></textarea>
          {errors.description && <div className="invalid-feedback">{errors.description}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="starRating" className="form-label">Star Rating</label>
          <select
            className={`form-select ${errors.starRating ? 'is-invalid' : ''}`}
            id="starRating"
            name="starRating"
            value={formData.starRating}
            onChange={handleChange}
          >
            <option value="">Select rating</option>
            {[1, 2, 3, 4, 5].map(n => (
              <option key={n} value={n}>{'★'.repeat(n)} ({n} Star{n > 1 ? 's' : ''})</option>
            ))}
          </select>
          {errors.starRating && <div className="invalid-feedback">{errors.starRating}</div>}
        </div>

        <div className="col-md-6">
          <label htmlFor="pricePerNight" className="form-label">Price Per Night ($)</label>
          <input
            type="number"
            className={`form-control ${errors.pricePerNight ? 'is-invalid' : ''}`}
            id="pricePerNight"
            name="pricePerNight"
            value={formData.pricePerNight}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
          {errors.pricePerNight && <div className="invalid-feedback">{errors.pricePerNight}</div>}
        </div>

        <div className="col-12">
          <label className="form-label">Amenities</label>
          <div className="d-flex flex-wrap gap-2">
            {AMENITY_OPTIONS.map(amenity => (
              <button
                key={amenity}
                type="button"
                className={`btn btn-sm ${formData.amenities.includes(amenity) ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => handleAmenityToggle(amenity)}
              >
                {formData.amenities.includes(amenity) && <i className="bi bi-check-lg me-1"></i>}
                {amenity}
              </button>
            ))}
          </div>
        </div>

        <div className="col-12">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-lg me-1"></i>
                {hotel ? 'Update Hotel' : 'Create Hotel'}
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

export default HotelForm;
