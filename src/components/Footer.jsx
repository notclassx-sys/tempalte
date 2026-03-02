import React from 'react';
import { restaurantData } from '../data/restaurantData';
import './Footer.css';

const Footer = () => {
    const { info } = restaurantData;

    return (
        <footer id="contact" className="footer">
            <div className="container footer-grid">
                <div className="footer-info">
                    <h2 className="font-royal">{info.name}</h2>
                    <p>{info.tagline}. Quality food, quick service, and a royal vibe for your family.</p>
                    <div className="contact-details">
                        <p>📞 {info.phone}</p>
                        <p>📍 {info.address}</p>
                        <p>⏰ Open: {info.openingHours}</p>
                    </div>
                </div>

                <div className="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#menu">Menu</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#booking">Book Table</a></li>
                    </ul>
                </div>

                <div className="footer-map">
                    <h4>Find Us</h4>
                    <div className="map-container">
                        <iframe
                            title="Google Map"
                            src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${info.locationQuery}`}
                            width="100%"
                            height="200"
                            style={{ border: 0, borderRadius: '10px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                        {/* Note: In a real app, you'd use a real API key or the standard non-API embed link */}
                        <iframe
                            title="Google Map Static"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3587.3813337965415!2d78.2613883!3d25.9619444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3977053e34b9795d%3A0xc6ad50cb071e6be1!2sSamrat+Family+Restaurant!5e0!3m2!1sen!2sin!4v1709400000000!5m2!1sen!2sin"
                            width="100%"
                            height="200"
                            style={{ border: 0, borderRadius: '10px', marginTop: '-200px', position: 'relative', zIndex: 1 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>
                    </div>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} {restaurantData.info.fullName}. All Rights Reserved.</p>
                <p>Premium Dynamic Website</p>
            </div>
        </footer>
    );
};

export default Footer;
