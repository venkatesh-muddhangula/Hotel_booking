import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import hotelService from '../services/hotelService';
import HotelForm from '../components/HotelForm';
import Toast from '../components/Toast';

function AddHotel() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await hotelService.create(data);
      setToast({ message: 'Hotel created successfully!', type: 'success' });
      setTimeout(() => navigate(`/hotels/${result.data.hotel.id}`), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create hotel';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/hotels">Hotels</Link></li>
          <li className="breadcrumb-item active">Add Hotel</li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h3 className="mb-0">
            <i className="bi bi-plus-circle me-2"></i>Add New Hotel
          </h3>
        </div>
        <div className="card-body p-4">
          <HotelForm onSubmit={handleSubmit} loading={loading} error={error} />
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

export default AddHotel;
