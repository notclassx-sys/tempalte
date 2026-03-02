import React, { useState } from 'react';
import { restaurantData } from '../data/restaurantData';
import './Menu.css';

const Menu = () => {
    const [filter, setFilter] = useState('all');

    const allItems = restaurantData.menu.flatMap(cat =>
        cat.items.map(item => ({ ...item, category: cat.category }))
    );

    const filteredItems = filter === 'all'
        ? allItems
        : allItems.filter(item => item.type === filter);

    return (
        <section id="menu" className="menu section-padding container">
            <div className="section-title">
                <h2 className="reveal">Royal Menu</h2>
                <div className="title-underline"></div>
            </div>

            <div className="menu-filters reveal">
                <button
                    className={filter === 'all' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFilter('all')}
                >All</button>
                <button
                    className={filter === 'veg' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFilter('veg')}
                >Veg Only</button>
                <button
                    className={filter === 'non-veg' ? 'filter-btn active' : 'filter-btn'}
                    onClick={() => setFilter('non-veg')}
                >Non-Veg</button>
            </div>

            <div className="menu-grid dynamic-grid">
                {filteredItems.map((item, i) => (
                    <div key={i} className="menu-item reveal">
                        <div className="item-header">
                            <h4>{item.name}</h4>
                            <span className="price">{item.price}</span>
                        </div>
                        <p>{item.desc}</p>
                        <div className="item-footer">
                            <span className={`type-tag ${item.type}`}>{item.type}</span>
                            {item.tag && <span className="item-tag">{item.tag}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Menu;
