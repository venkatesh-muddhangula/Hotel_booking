import { useState, useRef } from 'react';
import hotelService from '../services/hotelService';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_SIZE = 5 * 1024 * 1024;
const MAX_IMAGES = 10;

function ImageManager({ hotelId, images = [], onImagesChanged }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [previews, setPreviews] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files || []);
    setError(null);

    const remaining = MAX_IMAGES - images.length;
    if (files.length > remaining) {
      setError(`Can only add ${remaining} more image${remaining !== 1 ? 's' : ''} (max ${MAX_IMAGES}).`);
      return;
    }

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setError('Only JPEG, PNG, and WebP images are allowed.');
        return;
      }
      if (file.size > MAX_SIZE) {
        setError(`"${file.name}" exceeds the 5MB size limit.`);
        return;
      }
    }

    setSelectedFiles(files);
    const previewUrls = files.map(file => ({
      name: file.name,
      url: URL.createObjectURL(file)
    }));
    setPreviews(previewUrls);
  };

  const clearSelection = () => {
    setSelectedFiles([]);
    previews.forEach(p => URL.revokeObjectURL(p.url));
    setPreviews([]);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;
    try {
      setUploading(true);
      setError(null);
      await hotelService.uploadImages(hotelId, selectedFiles);
      clearSelection();
      onImagesChanged();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload images');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (imageId) => {
    try {
      setError(null);
      await hotelService.deleteImage(hotelId, imageId);
      onImagesChanged();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete image');
    }
  };

  const handleSetPrimary = async (imageId) => {
    try {
      setError(null);
      await hotelService.setPrimaryImage(hotelId, imageId);
      onImagesChanged();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to set primary image');
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-white">
        <h5 className="mb-0">
          <i className="bi bi-images me-2"></i>
          Manage Images ({images.length}/{MAX_IMAGES})
        </h5>
      </div>
      <div className="card-body">
        {error && (
          <div className="alert alert-danger alert-dismissible">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>{error}
            <button type="button" className="btn-close" onClick={() => setError(null)}></button>
          </div>
        )}

        {images.length < MAX_IMAGES && (
          <div className="mb-4">
            <div className="d-flex align-items-center gap-2 mb-2">
              <input
                ref={fileInputRef}
                type="file"
                className="form-control form-control-sm"
                accept=".jpg,.jpeg,.png,.webp"
                multiple
                onChange={handleFileSelect}
              />
              {selectedFiles.length > 0 && (
                <>
                  <button className="btn btn-primary btn-sm text-nowrap" onClick={handleUpload} disabled={uploading}>
                    {uploading ? (
                      <><span className="spinner-border spinner-border-sm me-1"></span>Uploading...</>
                    ) : (
                      <><i className="bi bi-cloud-upload me-1"></i>Upload ({selectedFiles.length})</>
                    )}
                  </button>
                  <button className="btn btn-outline-secondary btn-sm" onClick={clearSelection} disabled={uploading}>
                    <i className="bi bi-x-lg"></i>
                  </button>
                </>
              )}
            </div>
            <small className="text-muted">JPEG, PNG, or WebP. Max 5MB each. Max 5 at a time.</small>

            {previews.length > 0 && (
              <div className="d-flex gap-2 mt-2 flex-wrap">
                {previews.map((p, idx) => (
                  <div key={idx} className="position-relative">
                    <img
                      src={p.url}
                      alt={p.name}
                      className="rounded border"
                      style={{ width: '80px', height: '60px', objectFit: 'cover' }}
                    />
                    <small className="d-block text-center text-truncate" style={{ maxWidth: '80px' }}>{p.name}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {images.length === 0 ? (
          <div className="text-center py-4 text-muted">
            <i className="bi bi-image" style={{ fontSize: '3rem' }}></i>
            <p className="mt-2">No images uploaded yet</p>
          </div>
        ) : (
          <div className="row g-3">
            {images.map(img => (
              <div key={img.id} className="col-6 col-md-4 col-lg-3">
                <div className={`card h-100 ${img.isPrimary ? 'border-primary border-2' : ''}`}>
                  <img
                    src={img.imageUrl}
                    alt={img.caption || 'Hotel image'}
                    className="card-img-top"
                    style={{ height: '120px', objectFit: 'cover' }}
                  />
                  <div className="card-body p-2 text-center">
                    {img.isPrimary && (
                      <span className="badge bg-primary mb-1 d-block">Primary</span>
                    )}
                    <div className="btn-group btn-group-sm">
                      {!img.isPrimary && (
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => handleSetPrimary(img.id)}
                          title="Set as primary"
                        >
                          <i className="bi bi-star"></i>
                        </button>
                      )}
                      <button
                        className="btn btn-outline-danger"
                        onClick={() => handleDelete(img.id)}
                        title="Delete image"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ImageManager;
