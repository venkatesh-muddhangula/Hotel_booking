import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import hotelService from '../services/hotelService';
import HotelGrid from '../components/HotelGrid';
import DeleteModal from '../components/DeleteModal';
import Toast from '../components/Toast';
import Pagination from '../components/Pagination';
import SearchBar from '../components/SearchBar';
import FilterSidebar from '../components/FilterSidebar';
import SortDropdown from '../components/SortDropdown';

function HotelListing() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [hotels, setHotels] = useState([]);
  const [pagination, setPagination] = useState({ total: 0, page: 1, limit: 6, totalPages: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState('DESC');
  const [currentPage, setCurrentPage] = useState(1);

  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const params = {
        page: currentPage,
        limit: 6,
        sortBy,
        order
      };
      if (search) params.search = search;
      if (filters.city) params.city = filters.city;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.minRating) params.minRating = filters.minRating;

      const result = await hotelService.getAll(params);
      setHotels(result.data.hotels);
      setPagination(result.data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load hotels');
    } finally {
      setLoading(false);
    }
  }, [currentPage, search, filters, sortBy, order]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  const handleSearch = (query) => {
    setSearch(query);
    setCurrentPage(1);
  };

  const handleFilterApply = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleFilterClear = () => {
    setFilters({});
    setCurrentPage(1);
  };

  const handleSortChange = ({ sortBy: newSortBy, order: newOrder }) => {
    setSortBy(newSortBy);
    setOrder(newOrder);
    setCurrentPage(1);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await hotelService.remove(deleteTarget.id);
      setToast({ message: `"${deleteTarget.name}" has been deleted.`, type: 'success' });
      setDeleteTarget(null);
      fetchHotels();
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to delete hotel', type: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  const activeFilterCount = Object.keys(filters).length + (search ? 1 : 0);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="mb-1">Hotels</h1>
          {!loading && (
            <p className="text-muted mb-0">
              {pagination.total} hotel{pagination.total !== 1 ? 's' : ''} found
              {activeFilterCount > 0 && (
                <span className="badge bg-primary ms-2">{activeFilterCount} filter{activeFilterCount !== 1 ? 's' : ''} active</span>
              )}
            </p>
          )}
        </div>
        {isAdmin && (
          <Link to="/hotels/new" className="btn btn-primary">
            <i className="bi bi-plus-lg me-1"></i>Add Hotel
          </Link>
        )}
      </div>

      <SearchBar value={search} onSearch={handleSearch} />

      <div className="row">
        <div className="col-lg-3 mb-4">
          <FilterSidebar
            filters={filters}
            onApply={handleFilterApply}
            onClear={handleFilterClear}
          />
        </div>
        <div className="col-lg-9">
          <div className="d-flex justify-content-end mb-3">
            <SortDropdown sortBy={sortBy} order={order} onChange={handleSortChange} />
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
            hotels={hotels}
            loading={loading}
            onDelete={(hotel) => setDeleteTarget(hotel)}
          />

          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>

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
