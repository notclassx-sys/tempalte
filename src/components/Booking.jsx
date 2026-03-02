import React, { useState } from 'react';
import './Booking.css';

const Booking = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: '2'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Table booked for ${formData.name} on ${formData.date} at ${formData.time}!`);
    };

    return (
        <section id="booking" className="booking section-padding container">
            <div className="booking-card reveal">
                <div className="booking-content">
                    <h2 className="font-royal">Reserve Your Table</h2>
                    <p>Book your royal dining experience at Samrat Family Restaurant.</p>

                    <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <input
                                    type="date"
                                    name="date"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="form-group">
                                <input
                                    type="time"
                                    name="time"
                                    required
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <select name="guests" onChange={handleChange}>
                                <option value="1">1 Guest</option>
                                <option value="2">2 Guests</option>
                                <option value="3">3 Guests</option>
                                <option value="4">4 Guests</option>
                                <option value="5+">5+ Guests</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-primary w-100">Book Now</button>
                    </form>
                </div>
                <div className="booking-image">
                    <img src="https://images.unsplash.com/photo-1550966841-3ee7adac1668?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Reserver Table" />
                </div>
            </div>
        </section>
    );
};

export default Booking;
