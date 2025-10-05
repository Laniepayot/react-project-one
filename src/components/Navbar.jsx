// src/components/Navbar.jsx

import React from 'react';
import './Navbar.css'; // Imports the corresponding styles
import { MapPin } from 'lucide-react'; // Icon import

function Navbar() {
  return (
    // Use the main container class for the horizontal style
    <nav className="navbar-container"> 
      
      {/* 1. Left Side: Links Group 1 */}
      <div className="navbar-left-links">
        <a href="#buy" className="nav-link">Buy</a>
        <a href="#sell" className="nav-link">Sell</a>
        <a href="#agent" className="nav-link">Find an Agent</a>
      </div>
      
      {/* 2. Center: Logo/Brand */}
      <div className="navbar-logo-center">
        <h1 className="logo-text">
          <MapPin style={{ height: '1.5rem', width: '1.5rem', marginRight: '5px' }} /> 
          KALIDAD REALTY & SERVICES
        </h1>
      </div>
      
      {/* 3. Right Side: Links Group 2 and Sign In Button */}
      <div className="navbar-right-menu">
        <a href="#manage" className="nav-link">Manage rentals</a>
        <a href="#help" className="nav-link">Get Help</a>

        {/* The Sign In button */}
        <a 
          href="#" 
          className="navbar-signin-button"
        >
          Sign in
        </a>
      </div>
    </nav>
  );
}

export default Navbar;