import React from 'react';
import { restaurantData } from '../data/restaurantData';
import './About.css';

const About = () => {
    const { about } = restaurantData;

    return (
        <section id="about" className="about section-padding container">
            <div className="about-grid">
                <div className="about-image reveal">
                    <img src={about.image} alt="Restaurant Vibe" />
                    <div className="experience-badge">
                        <span className="years">{about.experienceYears}</span>
                        <span className="text">Years of Quality</span>
                    </div>
                </div>
                <div className="about-text reveal">
                    <h2 className="font-royal">{about.title}</h2>
                    <p className="lead">{about.lead}</p>
                    <p>{about.description}</p>
                    <div className="about-features">
                        {about.features.map((feature, idx) => (
                            <div key={idx} className="feature">
                                <span className="icon">✓</span>
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
