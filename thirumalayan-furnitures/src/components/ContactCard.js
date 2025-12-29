import React, { useState } from 'react';
import './ContactCard.css';

const ContactCard = () => {
    const [showOptions, setShowOptions] = useState(false);

    return (
        <div className="contact-card-wrapper">
            <div className="contact-card-header">
                {/* Placeholder for alignment if needed, or just part of the card */}
            </div>
            <div className="contact-card-box sparkle-overlay">
                <h3>Get in Touch</h3>
                <div className="contact-details">
                    <div className="contact-row">
                        <span className="icon">📞</span>
                        <span>+91 9345756831</span>
                    </div>
                    <div className="contact-row">
                        <span className="icon">✉</span>
                        <span>thirumalayanfurnitures@gmail.com</span>
                    </div>
                    <div className="contact-row">
                        <span className="icon">📍</span>
                        <span>Paramakudi, Ramanathapuram Dist - 623707<br />Tamilnadu, India.</span>
                    </div>
                </div>

                {!showOptions ? (
                    <button onClick={() => setShowOptions(true)} className="btn btn-message">
                        Send Message
                    </button>
                ) : (
                    <div className="contact-options-container">
                        <a href="mailto:thirumalayanfurnitures@gmail.com?subject=Inquiry from Website&body=Hello, I would like to know more about your furniture services." className="btn btn-option btn-email">
                            📧 Email
                        </a>
                        <a href="https://wa.me/919345756831?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20your%20services." target="_blank" rel="noopener noreferrer" className="btn btn-option btn-whatsapp">
                            💬 WhatsApp
                        </a>
                        <button onClick={() => setShowOptions(false)} className="btn-close-options">
                            Cancel
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ContactCard;
