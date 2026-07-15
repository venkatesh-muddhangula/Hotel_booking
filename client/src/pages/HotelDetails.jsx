import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import hotelService from '../services/hotelService';
import Spinner from '../components/Spinner';
import DeleteModal from '../components/DeleteModal';
import Toast from '../components/Toast';
import ImageManager from '../components/ImageManager';

function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const fetchHotel = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await hotelService.getById(id);
      setHotel(result.data.hotel);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load hotel details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotel();
  }, [id]);

  const handleDelete = async () => {
    try {
      setDeleting(true);
      await hotelService.remove(id);
      setToast({ message: 'Hotel deleted successfully', type: 'success' });
      setTimeout(() => navigate('/hotels'), 1500);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to delete hotel', type: 'error' });
      setShowDelete(false);
    } finally {
      setDeleting(false);
    }
  };

  const handleImagesChanged = () => {
    fetchHotel();
    setActiveImageIndex(0);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i key={i} className={`bi ${i <= rating ? 'bi-star-fill text-warning' : 'bi-star text-muted'} fs-5`}></i>
      );
    }
    return stars;
  };

  if (loading) return <Spinner text="Loading hotel details..." />;

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
        <Link to="/hotels" className="btn btn-outline-primary">
          <i className="bi bi-arrow-left me-1"></i>Back to Hotels
        </Link>
      </div>
    );
  }

  if (!hotel) return null;

  const images = hotel.images || [];
  const sortedImages = [...images].sort((a, b) => {
    if (a.isPrimary) return -1;
    if (b.isPrimary) return 1;
    return a.sortOrder - b.sortOrder;
  });

  return (
    <div className="container py-4">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><Link to="/">Home</Link></li>
          <li className="breadcrumb-item"><Link to="/hotels">Hotels</Link></li>
          <li className="breadcrumb-item active">{hotel.name}</li>
        </ol>
      </nav>

      <div className="card shadow-sm">
        <div className="row g-0">
          <div className="col-md-5">
            {sortedImages.length > 0 ? (
              <div>
                <img
                  src={sortedImages[activeImageIndex]?.imageUrl}
                  alt={sortedImages[activeImageIndex]?.caption || hotel.name}
                  className="w-100"
                  style={{ height: '350px', objectFit: 'cover' }}
                />
                {sortedImages.length > 1 && (
                  <div className="d-flex gap-1 p-2 overflow-auto">
                    {sortedImages.map((img, idx) => (
                      <img
                        key={img.id}
                        src={img.imageUrl}
                        alt={img.caption || `Photo ${idx + 1}`}
                        className={`rounded cursor-pointer border ${idx === activeImageIndex ? 'border-primary border-2' : 'border-secondary'}`}
                        style={{ width: '60px', height: '45px', objectFit: 'cover', cursor: 'pointer', opacity: idx === activeImageIndex ? 1 : 0.7 }}
                        onClick={() => setActiveImageIndex(idx)}
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div
                className="bg-secondary bg-opacity-25 d-flex align-items-center justify-content-center h-100"
                style={{ minHeight: '300px' }}
              >
                <i className="bi bi-building text-muted" style={{ fontSize: '5rem' }}></i>
              </div>
            )}
          </div>
          <div className="col-md-7">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h2 className="card-title mb-0">{hotel.name}</h2>
                {isAdmin && (
                  <div className="btn-group">
                    <Link to={`/hotels/${hotel.id}/edit`} className="btn btn-outline-secondary btn-sm">
                      <i className="bi bi-pencil me-1"></i>Edit
                    </Link>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => setShowDelete(true)}>
                      <i className="bi bi-trash me-1"></i>Delete
                    </button>
                  </div>
                )}
              </div>

              {hotel.starRating && (
                <div className="mb-3">{renderStars(hotel.starRating)}</div>
              )}

              <p className="text-muted mb-3">
                <i className="bi bi-geo-alt-fill me-1"></i>
                {hotel.address && `${hotel.address}, `}
                {hotel.city}
                {hotel.country && `, ${hotel.country}`}
              </p>

              {hotel.pricePerNight != null && (
                <div className="mb-3">
                  <span className="fs-3 fw-bold text-primary">${Number(hotel.pricePerNight).toFixed(2)}</span>
                  <small className="text-muted"> / night</small>
                </div>
              )}

              {hotel.description && (
                <div className="mb-3">
                  <h5>About</h5>
                  <p className="card-text">{hotel.description}</p>
                </div>
              )}

              {hotel.amenities && hotel.amenities.length > 0 && (
                <div>
                  <h5>Amenities</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {hotel.amenities.map((amenity, idx) => (
                      <span key={idx} className="badge bg-light text-dark border">
                        <i className="bi bi-check-circle-fill text-success me-1"></i>
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isAdmin && (
        <div className="mt-4">
          <ImageManager hotelId={hotel.id} images={sortedImages} onImagesChanged={handleImagesChanged} />
        </div>
      )}

      <div className="mt-3">
        <Link to="/hotels" className="btn btn-outline-primary">
          <i className="bi bi-arrow-left me-1"></i>Back to Hotels
        </Link>
      </div>

      <DeleteModal
        show={showDelete}
        title="Delete Hotel"
        message={`Are you sure you want to delete "${hotel.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        loading={deleting}
      />

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}

export default HotelDetails;
