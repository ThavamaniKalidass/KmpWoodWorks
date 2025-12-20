import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecentWorks from './components/RecentWorks';
import Testimonials from './components/Testimonials';
import ContactCard from './components/ContactCard';
import Services from './components/Services';
import Footer from './components/Footer';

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
        <RecentWorks />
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
