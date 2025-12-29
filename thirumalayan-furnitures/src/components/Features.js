import React from 'react';
import './Features.css';

const Features = () => {
    const features = [
        {
            icon: '🏆',
            title: 'High Quality Wood',
            description: 'We use premium quality timber to ensure durability and elegance in every piece.'
        },
        {
            icon: '🎨',
            title: 'Custom Designs',
            description: 'Tailored furniture designs that perfectly match your style and space requirements.'
        },
        {
            icon: '💰',
            title: 'Affordable Prices',
            description: 'Get the best value for your money with our competitive and transparent pricing.'
        }
    ];

    return (
        <section className="features-section container" id="features">
            <div className="features-header">
                <h2>Why Choose Us</h2>
                <div className="underline"></div>
            </div>
            <div className="features-grid">
                {features.map((feature, index) => (
                    <div className="feature-card" key={index}>
                        <div className="feature-icon">{feature.icon}</div>
                        <h3>{feature.title}</h3>
                        <p>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Features;
