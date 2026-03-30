import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group cursor-pointer"
    >
      <Link to={`/product/${id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5] mb-4">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-[#FDFCF8]/90 backdrop-blur-sm">
            <button className="w-full py-3 text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A] border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FDFCF8] transition-colors">
              Quick Acquire
            </button>
          </div>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#8E8E8E]">{category}</p>
          <h3 className="text-[14px] font-serif text-[#1A1A1A]">{name}</h3>
          <p className="text-[13px] text-[#1A1A1A]">{price}</p>
        </div>
      </Link>
    </motion.div>
  );
}
