
import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-content">
                    {/* Column 1: Brand & About */}
                    <div className="footer-col brand-col">
                        <h3 className="footer-logo">Thirumalayan <span>Furnitures</span></h3>
                        <p className="footer-about">
                            Crafting premium furniture with elegance and durability. We bring your dream interiors to life with our expert craftsmanship.
                        </p>
                        <div style={{ marginTop: '20px' }}>
                            <h5 style={{ color: 'var(--primary-orange)', marginBottom: '5px', fontSize: '1rem' }}>Master Carpenters</h5>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                <div style={{ color: 'white', fontWeight: '500' }}>
                                    <div>Mr.K.Kalidass</div>
                                    <a href="tel:+919345756831" className="carpenter-link" style={{ color: 'white', textDecoration: 'none', display: 'block', marginTop: '2px' }}>
                                        Call : +91 9345756831
                                    </a>
                                </div>
                                <div style={{ color: 'white', fontWeight: '500' }}>
                                    <div>Mr.K.Naganathan</div>
                                    <a href="tel:+919698433576" className="carpenter-link" style={{ color: 'white', textDecoration: 'none', display: 'block', marginTop: '2px' }}>
                                        Call : +91 9698433576
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col links-col">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#works">Recent Works</a></li>
                            <li><a href="#reviews">Testimonials</a></li>
                            <li><a href="#contact-area">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div className="footer-col contact-col">
                        <h4>Get In Touch</h4>
                        <ul>
                            <li>
                                <span className="icon">📞</span>
                                <div>
                                    <span>+91 9345994347</span>
                                </div>
                            </li>
                            <li>
                                <span className="icon">✉</span>
                                <div>
                                    <span>info@thirumalayanfurnitures.com</span>
                                </div>
                            </li>
                            <li>
                                <span className="icon">📍</span>
                                <div>
                                    <span>1/23 - C Mullainagar, FirstStreet, Kattuparamakudi, Paramakudi - 623707</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="footer-bottom">
                <p>&copy; 2025 Thirumalayan Furnitures. All Rights Reserved.</p>
                <p className="developed-by">Developed By <span className="dev-name">Thavamani</span></p>
            </div>
        </footer>
    );
};

export default Footer;
