import React, { useState, useEffect } from 'react';
import { restaurantData } from '../data/restaurantData';
import './Status.css';

const Status = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const checkStatus = () => {
            const now = new Date();
            const hours = now.getHours();
            const open = restaurantData.info.openTime24;
            const close = restaurantData.info.closeTime24;

            setIsOpen(hours >= open && hours < close);
        };

        checkStatus();
        const timer = setInterval(checkStatus, 60000); // Check every minute
        return () => clearInterval(timer);
    }, []);

    return (
        <div className={`status-indicator ${isOpen ? 'open' : 'closed'}`}>
            <span className="dot"></span>
            <span className="text">{isOpen ? 'Currently Open' : 'Currently Closed'}</span>
        </div>
    );
};

export default Status;
