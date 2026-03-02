import React from 'react';
import { restaurantData } from '../data/restaurantData';
import './Testimonials.css';

const Testimonials = () => {
    const { reviews } = restaurantData;

    return (
        <section className="testimonials section-padding">
            <div className="container">
                <div className="section-title">
                    <h2 className="reveal">Guest Stories</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="testimonials-grid">
                    {reviews.map((rev, idx) => (
                        <div key={idx} className="testimonial-card reveal">
                            <div className="rating">{rev.rating}</div>
                            <p>"{rev.text}"</p>
                            <h4>- {rev.name}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
