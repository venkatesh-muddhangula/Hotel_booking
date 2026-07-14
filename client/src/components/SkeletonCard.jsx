function SkeletonCard() {
  return (
    <div className="col">
      <div className="card h-100" aria-hidden="true">
        <div className="card-img-top placeholder-glow bg-secondary" style={{ height: '200px' }}></div>
        <div className="card-body">
          <h5 className="card-title placeholder-glow">
            <span className="placeholder col-6"></span>
          </h5>
          <p className="card-text placeholder-glow">
            <span className="placeholder col-7"></span>
            <span className="placeholder col-4"></span>
            <span className="placeholder col-4"></span>
          </p>
        </div>
        <div className="card-footer placeholder-glow">
          <span className="placeholder col-3"></span>
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
