import React from 'react';
import { restaurantData } from '../data/restaurantData';
import Status from './Status';
import './Hero.css';

const Hero = () => {
    const { hero, info } = restaurantData;

    return (
        <section id="home" className="hero" style={{ backgroundImage: `url(${hero.bgImage})` }}>
            <div className="hero-overlay"></div>
            <div className="hero-content container">
                <div className="reveal active">
                    <Status />
                </div>
                <h1 className="reveal active">{hero.title}</h1>
                <p className="reveal active">{hero.subtitle}</p>
                <div className="hero-btns reveal active">
                    <a href="#menu" className="btn-primary">Explore Menu</a>
                    <a href="#booking" className="btn-secondary">Book Now</a>
                </div>
            </div>
            <div className="scroll-indicator">
                <div className="mouse"></div>
            </div>
        </section>
    );
};

export default Hero;
