import HotelCard from './HotelCard';
import SkeletonCard from './SkeletonCard';

function HotelGrid({ hotels, loading, onDelete }) {
  if (loading) {
    return (
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {[...Array(6)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!hotels || hotels.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-building text-muted" style={{ fontSize: '4rem' }}></i>
        <h4 className="text-muted mt-3">No Hotels Found</h4>
        <p className="text-muted">There are no hotels available at the moment.</p>
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {hotels.map(hotel => (
        <HotelCard key={hotel.id} hotel={hotel} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default HotelGrid;
