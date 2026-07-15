function SortDropdown({ sortBy, order, onChange }) {
  const options = [
    { label: 'Newest First', value: 'createdAt-DESC' },
    { label: 'Oldest First', value: 'createdAt-ASC' },
    { label: 'Price: Low to High', value: 'pricePerNight-ASC' },
    { label: 'Price: High to Low', value: 'pricePerNight-DESC' },
    { label: 'Rating: High to Low', value: 'starRating-DESC' },
    { label: 'Rating: Low to High', value: 'starRating-ASC' },
    { label: 'Name: A-Z', value: 'name-ASC' },
    { label: 'Name: Z-A', value: 'name-DESC' }
  ];

  const currentValue = `${sortBy}-${order}`;

  const handleChange = (e) => {
    const [newSortBy, newOrder] = e.target.value.split('-');
    onChange({ sortBy: newSortBy, order: newOrder });
  };

  return (
    <div className="d-flex align-items-center gap-2">
      <label className="text-nowrap text-muted small">Sort by:</label>
      <select className="form-select form-select-sm" value={currentValue} onChange={handleChange}>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

export default SortDropdown;
