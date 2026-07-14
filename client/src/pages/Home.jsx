import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 text-center">
          <h1 className="display-4">Welcome to Hotel Booking Platform</h1>
          <p className="lead">Your perfect stay starts here</p>
          <Link to="/hotels" className="btn btn-primary btn-lg">Explore Hotels</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;