import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Product from './pages/Product';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#FDFCF8] font-sans text-[#1A1A1A] selection:bg-[#D4AF37] selection:text-white">
        <AnnouncementBar />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/collection" element={<Home />} />
          <Route path="/curated" element={<Home />} />
          <Route path="/heritage" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}
