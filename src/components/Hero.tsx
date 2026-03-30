import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1539109132314-34a9c615129c?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Coastal Lifestyle"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-[#FDFCF8] text-[12px] uppercase tracking-[0.4em] mb-6 block">
            Spring Debut 2026
          </span>
          <h1 className="text-[#FDFCF8] text-5xl md:text-7xl font-serif italic mb-8 max-w-3xl mx-auto leading-tight">
            Effortless Grace, <br /> Timeless Heritage.
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/collection"
              className="bg-[#FDFCF8] text-[#1A1A1A] px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-[#1A1A1A] hover:text-[#FDFCF8] transition-all duration-500 w-full sm:w-auto"
            >
              Explore the Collection
            </Link>
            <Link
              to="/curated"
              className="border border-[#FDFCF8] text-[#FDFCF8] px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-[#FDFCF8] hover:text-[#1A1A1A] transition-all duration-500 w-full sm:w-auto backdrop-blur-sm"
            >
              The Curated Edit
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
