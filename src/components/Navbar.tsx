import React from 'react';
import { Search, ShoppingBag, Menu, User } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#FDFCF8]/80 backdrop-blur-md border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu */}
          <div className="flex md:hidden">
            <button className="text-[#1A1A1A] p-2">
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex space-x-8 text-[11px] uppercase tracking-[0.15em] text-[#1A1A1A]">
            <Link to="/collection" className="hover:opacity-60 transition-opacity">The Collection</Link>
            <Link to="/curated" className="hover:opacity-60 transition-opacity">Curated Edits</Link>
            <Link to="/heritage" className="hover:opacity-60 transition-opacity">Our Heritage</Link>
          </div>

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link to="/" className="text-2xl font-serif tracking-tight text-[#1A1A1A]">
              Elysian Elegance
            </Link>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6 text-[#1A1A1A]">
            <button className="hover:opacity-60 transition-opacity hidden sm:block">
              <Search size={18} strokeWidth={1.2} />
            </button>
            <button className="hover:opacity-60 transition-opacity">
              <User size={18} strokeWidth={1.2} />
            </button>
            <button className="hover:opacity-60 transition-opacity relative">
              <ShoppingBag size={18} strokeWidth={1.2} />
              <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
