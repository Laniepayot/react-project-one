// src/App.jsx

import React from 'react';
import Navbar from './components/Navbar'; // Your custom Navbar
import Landing from './components/Landing'; // The main Landing content

function App() {
  return (
    // The main App component now only holds the structural layout
    <>
      <Navbar />
      <Landing />
    </>
  );
}

export default App;