import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function getHotelImage(hotel) {
  if (!hotel.images || hotel.images.length === 0) return null;
  const primary = hotel.images.find(img => img.isPrimary);
  return primary || hotel.images[0];
}

function HotelCard({ hotel, onDelete }) {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const image = getHotelImage(hotel);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i
          key={i}
          className={`bi ${i <= rating ? 'bi-star-fill text-warning' : 'bi-star text-muted'}`}
        ></i>
      );
    }
    return stars;
  };

  return (
    <div className="col">
      <div className="card h-100 shadow-sm">
        {image ? (
          <img
            src={image.imageUrl}
            alt={image.caption || hotel.name}
            className="card-img-top"
            style={{ height: '200px', objectFit: 'cover' }}
          />
        ) : (
          <div
            className="card-img-top bg-secondary bg-opacity-25 d-flex align-items-center justify-content-center"
            style={{ height: '200px' }}
          >
            <i className="bi bi-building text-muted" style={{ fontSize: '3rem' }}></i>
          </div>
        )}
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{hotel.name}</h5>
            {hotel.starRating && (
              <div className="ms-2 text-nowrap">{renderStars(hotel.starRating)}</div>
            )}
          </div>
          <p className="card-text text-muted mb-2">
            <i className="bi bi-geo-alt-fill me-1"></i>
            {hotel.city}{hotel.country ? `, ${hotel.country}` : ''}
          </p>
          {hotel.description && (
            <p className="card-text text-truncate">{hotel.description}</p>
          )}
        </div>
        <div className="card-footer bg-white d-flex justify-content-between align-items-center">
          <div>
            {hotel.pricePerNight != null && (
              <span className="fw-bold text-primary fs-5">
                ${Number(hotel.pricePerNight).toFixed(2)}
              </span>
            )}
            {hotel.pricePerNight != null && (
              <small className="text-muted"> / night</small>
            )}
          </div>
          <div className="btn-group">
            <Link to={`/hotels/${hotel.id}`} className="btn btn-outline-primary btn-sm">
              <i className="bi bi-eye me-1"></i>View
            </Link>
            {isAdmin && (
              <>
                <Link to={`/hotels/${hotel.id}/edit`} className="btn btn-outline-secondary btn-sm">
                  <i className="bi bi-pencil me-1"></i>Edit
                </Link>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={() => onDelete?.(hotel)}
                >
                  <i className="bi bi-trash me-1"></i>Delete
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
