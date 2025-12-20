
import React from 'react';
import './Services.css';

const Services = () => {
    return (
        <section className="services-section container" id="about">
            <div className="services-header">
                <h2>Our Services</h2>
                <div className="underline"></div>
            </div>

            <div className="services-grid">
                <div className="service-card">
                    <span className="service-icon">🏠</span>
                    <span>Custom Furniture</span>
                </div>
                <div className="service-card">
                    <span className="service-icon">🍳</span>
                    <span>Modular Kitchens</span>
                </div>
                <div className="service-card">
                    <span className="service-icon">🛋</span>
                    <span>Interior Solutions</span>
                </div>
                <div className="service-card">
                    <span className="service-icon">🪚</span>
                    <span>Furniture Repair</span>
                </div>
            </div>
        </section>
    );
};

export default Services;
