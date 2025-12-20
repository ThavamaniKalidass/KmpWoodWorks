
import React from 'react';
import './Testimonials.css';
import u1 from '../assets/user1.jpg';
import u2 from '../assets/user2.jpg';
import u3 from '../assets/user3.jpg';

const Testimonials = () => {
    const clients = [
        {
            name: "Thavamani K",
            text: "Amazing craftsmanship and great service! Highly recommended!",
            role: "Home Owner",
            img: u1
        },
        {
            name: "Mohamad abusayath S",
            text: "Beautiful furniture and excellent experience!",
            role: "Interior Designer",
            img: u2
        },
        {
            name: "Kamalnath K",
            text: "Very professional and timely delivery. Love our new furniture!",
            role: "Business Owner",
            img: u3
        }
    ];

    return (
        <section className="testimonials-section" id="reviews">
            <div className="section-header">
                <h2>Happy Clients</h2>
                <div className="underline"></div>
                <p className="section-subtitle">What Our Customers Say</p>
            </div>

            <div className="testimonials-grid container">
                {clients.map((client, index) => (
                    <div className="testimonial-card" key={index}>
                        <div className="client-header">
                            <div className="client-img-circle">
                                <img src={client.img} alt={client.name} />
                            </div>
                            <div className="client-info">
                                <h3>{client.name}</h3>
                                <div className="stars">★★★★★</div>
                            </div>
                        </div>
                        <p className="client-review">"{client.text}"</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
