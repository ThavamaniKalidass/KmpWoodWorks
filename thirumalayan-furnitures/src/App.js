import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentWorks from './components/RecentWorks';
import Testimonials from './components/Testimonials';
import ContactCard from './components/ContactCard';
import Services from './components/Services';
import About from './components/About';
import Features from './components/Features';
import Footer from './components/Footer';
import WhatsAppAutoOpen from './components/WhatsAppAutoOpen';

function App() {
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

    // Track Visit
    const trackVisit = async () => {
      try {
        if (!sessionStorage.getItem('visitLogged')) {
          await fetch('http://10.38.103.34:5000/api/track-visit', { method: 'POST' });
          sessionStorage.setItem('visitLogged', 'true');
        }
      } catch (err) {
        console.error('Tracking error:', err);
      }
    };
    trackVisit();

    return () => {
      hiddenElements.forEach((el) => observer.unobserve(el));
    }
  }, []);

  return (
    <div className="App">
      <Navbar />
      <div className="fade-in-section">
        <Hero />
      </div>
      <div className="fade-in-section">
        <About />
      </div>

      <WhatsAppAutoOpen />



      <div className="fade-in-section">
        <RecentWorks />
      </div>

      <div className="fade-in-section">
        <Features />
      </div>

      {/* Client & Contact Split Section */}
      <div className="client-contact-section container fade-in-section" id="contact-area">
        <div className="client-area">
          <Testimonials />
        </div>
        <div className="contact-area">
          <ContactCard />
        </div>
      </div>

      <div className="fade-in-section">
        <Services />
      </div>
      <div className="fade-in-section">
        <Footer />
      </div>
    </div>
  );
}

export default App;
