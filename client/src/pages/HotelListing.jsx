import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import hotelService from '../services/hotelService';
import HotelGrid from '../components/HotelGrid';
import DeleteModal from '../components/DeleteModal';
import Toast from '../components/Toast';
import Pagination from '../components/Pagination';

const HOTELS_PER_PAGE = 6;

function HotelListing() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await hotelService.getAll();
      setHotels(result.data.hotels);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load hotels');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await hotelService.remove(deleteTarget.id);
      setHotels(prev => prev.filter(h => h.id !== deleteTarget.id));
      setToast({ message: `"${deleteTarget.name}" has been deleted.`, type: 'success' });
      setDeleteTarget(null);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to delete hotel', type: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  const totalPages = Math.ceil(hotels.length / HOTELS_PER_PAGE);
  const paginatedHotels = hotels.slice(
    (currentPage - 1) * HOTELS_PER_PAGE,
    currentPage * HOTELS_PER_PAGE
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Hotels</h1>
          {!loading && <p className="text-muted mb-0">{hotels.length} hotel{hotels.length !== 1 ? 's' : ''} found</p>}
        </div>
        {isAdmin && (
          <Link to="/hotels/new" className="btn btn-primary">
            <i className="bi bi-plus-lg me-1"></i>Add Hotel
          </Link>
        )}
      </div>

      {error && (
        <div className="alert alert-danger d-flex align-items-center" role="alert">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
          <button className="btn btn-outline-danger btn-sm ms-auto" onClick={fetchHotels}>
            <i className="bi bi-arrow-clockwise me-1"></i>Retry
          </button>
        </div>
      )}

      <HotelGrid
        hotels={paginatedHotels}
        loading={loading}
        onDelete={(hotel) => setDeleteTarget(hotel)}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      <DeleteModal
        show={!!deleteTarget}
        title="Delete Hotel"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default HotelListing;
