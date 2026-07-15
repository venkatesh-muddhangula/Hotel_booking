import { useState } from 'react';

function FilterSidebar({ filters, onApply, onClear }) {
  const [localFilters, setLocalFilters] = useState({
    city: filters.city || '',
    minPrice: filters.minPrice || '',
    maxPrice: filters.maxPrice || '',
    minRating: filters.minRating || ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLocalFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApply = (e) => {
    e.preventDefault();
    const cleaned = {};
    if (localFilters.city.trim()) cleaned.city = localFilters.city.trim();
    if (localFilters.minPrice) cleaned.minPrice = localFilters.minPrice;
    if (localFilters.maxPrice) cleaned.maxPrice = localFilters.maxPrice;
    if (localFilters.minRating) cleaned.minRating = localFilters.minRating;
    onApply(cleaned);
  };

  const handleClear = () => {
    setLocalFilters({ city: '', minPrice: '', maxPrice: '', minRating: '' });
    onClear();
  };

  const hasFilters = localFilters.city || localFilters.minPrice || localFilters.maxPrice || localFilters.minRating;

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white d-flex justify-content-between align-items-center">
        <h6 className="mb-0">
          <i className="bi bi-funnel me-1"></i>Filters
        </h6>
        {hasFilters && (
          <button className="btn btn-link btn-sm text-danger p-0" onClick={handleClear}>
            Clear All
          </button>
        )}
      </div>
      <div className="card-body">
        <form onSubmit={handleApply}>
          <div className="mb-3">
            <label className="form-label small fw-semibold">City</label>
            <input
              type="text"
              className="form-control form-control-sm"
              name="city"
              value={localFilters.city}
              onChange={handleChange}
              placeholder="Filter by city..."
            />
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold">Price Range ($)</label>
            <div className="d-flex gap-2">
              <input
                type="number"
                className="form-control form-control-sm"
                name="minPrice"
                value={localFilters.minPrice}
                onChange={handleChange}
                placeholder="Min"
                min="0"
              />
              <span className="align-self-center text-muted">-</span>
              <input
                type="number"
                className="form-control form-control-sm"
                name="maxPrice"
                value={localFilters.maxPrice}
                onChange={handleChange}
                placeholder="Max"
                min="0"
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold">Minimum Rating</label>
            <select
              className="form-select form-select-sm"
              name="minRating"
              value={localFilters.minRating}
              onChange={handleChange}
            >
              <option value="">Any Rating</option>
              {[1, 2, 3, 4, 5].map(n => (
                <option key={n} value={n}>{'★'.repeat(n)} & Up</option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary btn-sm w-100">
            <i className="bi bi-funnel-fill me-1"></i>Apply Filters
          </button>
        </form>
      </div>
    </div>
  );
}

export default FilterSidebar;
