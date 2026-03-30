import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#FDFCF8] pt-20 pb-10 border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-xl font-serif mb-6">Elysian Elegance</h3>
            <p className="text-[13px] text-[#666] leading-relaxed mb-6">
              Timeless silhouettes for the modern woman. Understated wealth, defined by grace.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">The Collection</h4>
            <ul className="space-y-4 text-[13px] text-[#666]">
              <li><Link to="/collection" className="hover:text-[#1A1A1A] transition-colors">New Debuts</Link></li>
              <li><Link to="/collection" className="hover:text-[#1A1A1A] transition-colors">The Signature Edit</Link></li>
              <li><Link to="/collection" className="hover:text-[#1A1A1A] transition-colors">Coastal Essentials</Link></li>
              <li><Link to="/collection" className="hover:text-[#1A1A1A] transition-colors">Evening Attire</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">Client Services</h4>
            <ul className="space-y-4 text-[13px] text-[#666]">
              <li><Link to="/contact" className="hover:text-[#1A1A1A] transition-colors">Concierge</Link></li>
              <li><Link to="/shipping" className="hover:text-[#1A1A1A] transition-colors">Shipping & Delivery</Link></li>
              <li><Link to="/returns" className="hover:text-[#1A1A1A] transition-colors">Returns & Exchanges</Link></li>
              <li><Link to="/faq" className="hover:text-[#1A1A1A] transition-colors">Private FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-6">Connect</h4>
            <ul className="space-y-4 text-[13px] text-[#666]">
              <li><a href="#" className="hover:text-[#1A1A1A] transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-[#1A1A1A] transition-colors">Pinterest</a></li>
              <li><a href="#" className="hover:text-[#1A1A1A] transition-colors">Journal</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E5E5E5] pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-[#999]">
            © 2026 Elysian Elegance. All Rights Reserved.
          </p>
          <div className="flex space-x-8 text-[10px] uppercase tracking-widest text-[#999]">
            <Link to="/privacy" className="hover:text-[#1A1A1A]">Privacy</Link>
            <Link to="/terms" className="hover:text-[#1A1A1A]">Terms</Link>
            <Link to="/accessibility" className="hover:text-[#1A1A1A]">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
