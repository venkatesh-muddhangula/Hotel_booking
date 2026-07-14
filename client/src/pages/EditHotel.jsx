import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import hotelService from '../services/hotelService';
import HotelForm from '../components/HotelForm';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';

function EditHotel() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [hotel, setHotel] = useState(null);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        setFetchLoading(true);
        setFetchError(null);
        const result = await hotelService.getById(id);
        setHotel(result.data.hotel);
      } catch (err) {
        setFetchError(err.response?.data?.message || 'Failed to load hotel');
      } finally {
        setFetchLoading(false);
      }
    };
    fetchHotel();
  }, [id]);

  const handleSubmit = async (data) => {
    try {
      setSubmitLoading(true);
      setSubmitError(null);
      await hotelService.update(id, data);
      setToast({ message: 'Hotel updated successfully!', type: 'success' });
      setTimeout(() => navigate(`/hotels/${id}`), 1500);
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update hotel';
      setSubmitError(msg);
    } finally {
      setSubmitLoading(false);
    }
  };

  if (fetchLoading) return <Spinner text="Loading hotel..." />;

  if (fetchError) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {fetchError}
        </div>
        <Link to="/hotels" className="btn btn-outline-primary">
          <i className="bi bi-arrow-left me-1"></i>Back to Hotels
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/hotels">Hotels</Link></li>
          <li className="breadcrumb-item"><Link to={`/hotels/${id}`}>{hotel?.name}</Link></li>
          <li className="breadcrumb-item active">Edit</li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="card-header bg-white">
          <h3 className="mb-0">
            <i className="bi bi-pencil-square me-2"></i>Edit Hotel
          </h3>
        </div>
        <div className="card-body p-4">
          <HotelForm
            hotel={hotel}
            onSubmit={handleSubmit}
            loading={submitLoading}
            error={submitError}
          />
        </div>
      </div>

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

export default EditHotel;
