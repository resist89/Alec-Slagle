import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import Newsletter from '../components/Newsletter';
import { motion } from 'motion/react';

const featuredProducts = [
  {
    id: '1',
    name: 'The Hamptons Linen Blazer',
    price: '$185.00',
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '2',
    name: 'Silk Crepe Midi Dress',
    price: '$210.00',
    category: 'Dresses',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '3',
    name: 'Cashmere Blend Knit',
    price: '$145.00',
    category: 'Knitwear',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: '4',
    name: 'Tailored Ivory Trousers',
    price: '$120.00',
    category: 'Bottoms',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800'
  }
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Featured Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#8E8E8E] mb-2 block">Curated Selection</span>
            <h2 className="text-3xl font-serif italic text-[#1A1A1A]">The Seasonal Debut</h2>
          </div>
          <a href="/collection" className="text-[11px] uppercase tracking-[0.2em] border-b border-[#1A1A1A] pb-1 hover:opacity-60 transition-opacity">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Lifestyle Section */}
      <section className="py-24 bg-[#1A1A1A] text-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <img
              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1000"
              alt="Elysian Lifestyle"
              className="w-full aspect-[4/5] object-cover grayscale-[0.2]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="space-y-8"
          >
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#D4AF37]">The Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight italic">
              Quiet Luxury, <br /> Loud Confidence.
            </h2>
            <p className="text-[#BBB] text-[15px] leading-relaxed max-w-md">
              We believe that true elegance doesn't need to shout. Our pieces are designed for the woman who values quality over quantity, and timelessness over trends.
            </p>
            <div className="pt-4">
              <a href="/heritage" className="inline-block border border-[#FDFCF8] px-10 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-[#FDFCF8] hover:text-[#1A1A1A] transition-all duration-500">
                Our Story
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative h-[600px] group overflow-hidden">
            <img src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=800" alt="Dresses" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FDFCF8]">
              <h3 className="text-3xl font-serif italic mb-4">The Dress Edit</h3>
              <a href="/collection" className="text-[10px] uppercase tracking-[0.3em] border-b border-[#FDFCF8] pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Shop Now</a>
            </div>
          </div>
          <div className="relative h-[600px] group overflow-hidden">
            <img src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&q=80&w=800" alt="Knitwear" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FDFCF8]">
              <h3 className="text-3xl font-serif italic mb-4">Signature Knits</h3>
              <a href="/collection" className="text-[10px] uppercase tracking-[0.3em] border-b border-[#FDFCF8] pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Shop Now</a>
            </div>
          </div>
          <div className="relative h-[600px] group overflow-hidden">
            <img src="https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&q=80&w=800" alt="Accessories" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FDFCF8]">
              <h3 className="text-3xl font-serif italic mb-4">Refined Accents</h3>
              <a href="/collection" className="text-[10px] uppercase tracking-[0.3em] border-b border-[#FDFCF8] pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">Shop Now</a>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
