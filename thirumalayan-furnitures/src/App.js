import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { API_BASE_URL } from './config';
import './App.css';

// User Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentWorks from './components/RecentWorks';
import Testimonials from './components/Testimonials';
import ContactCard from './components/ContactCard';
import Services from './components/Services';
import About from './components/About';
import Features from './components/Features';
import Footer from './components/Footer';


// Admin Components
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import ManageWorks from './components/admin/ManageWorks';

function App() {

  // Track Visit Logic (Only on user pages)
  const TrackVisit = () => {
    React.useEffect(() => {
      const trackVisit = async () => {
        try {
          if (!sessionStorage.getItem('visitLogged')) {
            await fetch(`${API_BASE_URL}/api/track-visit`, { method: 'POST' }); // Update to localhost for dev
            sessionStorage.setItem('visitLogged', 'true');
          }
        } catch (err) {
          console.error('Tracking error:', err);
        }
      };
      trackVisit();
    }, []);
    return null;
  };

  // Fade In logic
  React.useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.fade-in-section');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    }
  });

  return (
    <div className="App">
      <Router>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="works" element={<ManageWorks />} />
          </Route>

          {/* Public User Route - Home Page */}
          <Route path="/" element={
            <>
              <TrackVisit />
              <Navbar />
              <div className="fade-in-section"><Hero /></div>
              <div className="fade-in-section"><About /></div>

              <div className="fade-in-section"><RecentWorks /></div>
              <div className="fade-in-section"><Features /></div>
              <div className="client-contact-section container fade-in-section" id="contact-area">
                <div className="client-area"><Testimonials /></div>
                <div className="contact-area" id="contact-details"><ContactCard /></div>
              </div>
              <div className="fade-in-section"><Services /></div>
              <div className="fade-in-section"><Footer /></div>
            </>
          } />

          {/* Catch all redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </Router>
    </div>
  );
}

export default App;
