import React from 'react';
import { restaurantData } from '../data/restaurantData';
import './Gallery.css';

const Gallery = () => {
    const { gallery } = restaurantData;

    return (
        <section id="gallery" className="gallery section-padding container">
            <div className="section-title">
                <h2 className="reveal">Glimpse of Samrat</h2>
                <div className="title-underline"></div>
            </div>

            <div className="gallery-grid">
                {gallery.map((img, idx) => (
                    <div key={idx} className="gallery-item reveal">
                        <img src={img} alt={`Gallery ${idx}`} />
                        <div className="gallery-overlay">
                            <span>View Gallery</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Gallery;
