import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import HotelListing from './pages/HotelListing';
import HotelDetails from './pages/HotelDetails';
import AddHotel from './pages/AddHotel';
import EditHotel from './pages/EditHotel';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/hotels" element={<HotelListing />} />
              <Route path="/hotels/:id" element={<HotelDetails />} />
              <Route
                path="/hotels/new"
                element={<ProtectedRoute requiredRole="admin"><AddHotel /></ProtectedRoute>}
              />
              <Route
                path="/hotels/:id/edit"
                element={<ProtectedRoute requiredRole="admin"><EditHotel /></ProtectedRoute>}
              />
              {/* Protected routes — uncomment when pages are ready */}
              {/*
              <Route
                path="/bookings"
                element={<ProtectedRoute><Bookings /></ProtectedRoute>}
              />
              <Route
                path="/profile"
                element={<ProtectedRoute><Profile /></ProtectedRoute>}
              />
              <Route
                path="/admin"
                element={<ProtectedRoute requiredRole="admin"><AdminPanel /></ProtectedRoute>}
              />
              */}
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
