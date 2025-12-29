import React from 'react';
import './About.css';
import aboutVideo from '../assets/about_video.mp4';

const About = () => {
    return (
        <section className="about-section fade-in-section" id="about">
            <div className="container">
                <div className="section-header">
                    <h2>About Us</h2>
                    <div className="underline"></div>
                </div>

                <div className="about-content">
                    <div className="about-text">
                        <h3>Transforming Spaces since 2004</h3>
                        <p>
                            Welcome to <strong>KMP Wood Works</strong>, where craftsmanship meets elegance.
                            We are dedicated to creating stunning, functional spaces that reflect your unique style.
                        </p>
                        <p>
                            Based in Paramakudi, we specialize in Modular Kitchens, PVC Cupboards, Modern Showcases,
                            and exquisite Wood Work. Our mission is to deliver durable, high-quality furniture that
                            makes your house feel like a home.
                        </p>

                        <div className="about-features">
                            <div className="feature-item">
                                <span className="feature-icon">✨</span>
                                <div>
                                    <h4>Premium Quality</h4>
                                    <p>Finest materials and finish.</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <span className="feature-icon">🛠️</span>
                                <div>
                                    <h4>Expert Craftsmanship</h4>
                                    <p>Skilled artisans at work.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="about-video-wrapper">
                        <video
                            className="about-video"
                            autoPlay
                            loop
                            muted
                            playsInline

                        >
                            <source src={aboutVideo} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                        <div className="video-overlay"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
