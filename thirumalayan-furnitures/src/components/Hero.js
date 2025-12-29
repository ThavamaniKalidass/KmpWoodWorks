import React from 'react';
import './Hero.css';
import heroImg from '../assets/carpenter_final.png';

const Hero = () => {
    return (
        <header className="hero-section sparkle-overlay" id="home">
            <div className="hero-content container">
                <div className="hero-text-block">
                    <h1>
                        Crafting <span className="highlight-text">Comfort</span><br />
                        for <span className="highlight-text">Your Home</span>
                    </h1>
                    <p className="hero-subtitle">
                        Quality Furniture for Every Space
                    </p>

                    <div className="hero-cta">
                        <a href="#works" className="btn btn-primary">View Gallery</a>
                        <a href="#contact-area" className="btn btn-secondary">Contact Us</a>
                    </div>
                </div>

                <div className="hero-image-block">
                    {/* Placeholder for the sofa image */}
                    <div className="image-placeholder-sofa">
                        <img src={heroImg} alt="Modern Sota" />
                    </div>
                </div>
            </div>

            {/* Decorative Wave at Bottom */}
            <div className="custom-shape-divider-bottom-167890">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
                </svg>
            </div>
        </header>
    );
};

export default Hero;
