// src/components/Landing.jsx

import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Building, Users } from 'lucide-react';
import '../Landing.css'; 

// 1. IMPORT YOUR LOCAL IMAGE:
import lanieBgImage from '../assets/lanie_bg.png'; 

// --- 1. DATA ---
const serviceCards = [
    {
        title: "Buy a home",
        description: "A real estate agent can provide you with a clear breakdown of costs so that you can avoid surprise expenses.",
        buttonText: "Find a local agent",
        link: "#",
        icon: Users,
        imagePlaceholder: "https://placehold.co/200x150/e0f2fe/0369a1?text=Buy+Icon",
    },
    {
        title: "Rent a home",
        description: "We're creating a seamless online experience - from shopping on the largest rental network, to applying, to paying rent.",
        buttonText: "Find rentals",
        link: "#",
        icon: Building,
        imagePlaceholder: "https://placehold.co/200x150/dbeafe/1e40af?text=Rent+Icon",
    },
    {
        title: "Sell a home",
        description: "No matter what path you take to sell your home, we can help you navigate a successful sale.",
        buttonText: "See your options",
        link: "#",
        icon: DollarSign,
        imagePlaceholder: "https://placehold.co/200x150/f0fdf4/15803d?text=Sell+Icon",
    },
];

// --- 2. COMPONENTS ---

const SearchInput = () => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Simulated search for:", query);
        console.log("Search initiated successfully.");
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            className="search-form-container" 
        >
            <MapPin className="search-pin-icon" /> 
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Enter an address, neighborhood, city, or ZIP code"
                className="search-input-field" 
                aria-label="Search real estate"
            />
            <button
                type="submit"
                className="search-button" 
                aria-label="Search"
            >
                <Search className="search-icon" /> 
            </button>
        </form>
    );
};

const ServiceCard = ({ title, description, buttonText, link, icon: Icon, imagePlaceholder }) => (
    <div className="service-card-container"> 
        
        <div className="service-image-wrapper"> 
            <img 
                src={imagePlaceholder} 
                alt={`${title} illustration`} 
                className="service-image" 
            />
        </div>

        <h3 className="service-title">{title}</h3> 
        <p className="service-description">{description}</p> 
        
        <a 
            href={link} 
            className="service-button-link" 
        >
            {buttonText}
        </a>
    </div>
);

// --- 3. MAIN LANDING COMPONENT ---
const Landing = () => {
    return (
        <div className="landing-page-wrapper"> 
            
            {/* --- Hero Section with Search Bar --- */}
            <header className="hero-section">
                {/* Background Image Placeholder */}
                <div className="hero-background-image-wrapper">
                    <img 
                        // 2. USE THE IMPORTED VARIABLE HERE:
                        src={lanieBgImage} 
                        alt="Background of a suburban home" 
                        className="hero-background-image" 
                    />
                </div>

                <div className="hero-content"> 
                    <h2 className="hero-title"> 
                         <span className="hero-subtitle">



                         </span>
                    </h2>
                    <SearchInput />
                </div>
            </header>
            
            {/* --- Main Services Cards Section --- */}
            <section className="services-section-wrapper"> 
                <div className="services-cards-container"> 
                    <h2 className="sr-only">Our Core Services</h2>
                    <div className="services-grid"> 
                        {serviceCards.map((card, index) => (
                            <ServiceCard 
                                key={index}
                                title={card.title}
                                description={card.description}
                                buttonText={card.buttonText}
                                link={card.link}
                                icon={card.icon}
                                imagePlaceholder={card.imagePlaceholder}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* --- Footer (Simple Placeholder) --- */}
            <footer className="page-footer"> 
                <div className="footer-content"> 
                    <p>&copy; 2025 Real Estate. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Landing;