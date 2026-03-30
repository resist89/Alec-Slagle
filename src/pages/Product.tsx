import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Truck, RotateCcw, ChevronRight, ChevronLeft } from 'lucide-react';

const productData = {
  '1': {
    name: 'The Hamptons Linen Blazer',
    price: '$185.00',
    category: 'Outerwear',
    description: 'An essential for the coastal elite. This blazer is meticulously tailored from premium European linen, offering a structured yet breathable silhouette that transitions effortlessly from a morning meeting to a sunset soirée.',
    details: [
      '100% Premium European Linen',
      'Hand-finished lapels',
      'Mother of pearl buttons',
      'Breathable silk-blend lining',
      'Tailored fit'
    ],
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1594932224828-b4b059b6f684?auto=format&fit=crop&q=80&w=1200'
    ]
  }
};

export default function Product() {
  const { id } = useParams();
  const product = productData[id as keyof typeof productData] || productData['1'];
  const [selectedSize, setSelectedSize] = useState('S');
  const [currentImage, setCurrentImage] = useState(0);

  return (
    <main className="bg-[#FDFCF8] min-h-screen pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-[#999] mb-12">
          <a href="/" className="hover:text-[#1A1A1A]">Home</a>
          <ChevronRight size={10} />
          <a href="/collection" className="hover:text-[#1A1A1A]">Collection</a>
          <ChevronRight size={10} />
          <span className="text-[#1A1A1A]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Image Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[3/4] bg-[#F5F5F5] overflow-hidden">
              <img
                src={product.images[currentImage]}
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setCurrentImage((prev) => (prev === 0 ? 1 : 0))}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>
              <button
                onClick={() => setCurrentImage((prev) => (prev === 0 ? 1 : 0))}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {product.images.map((img, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentImage(idx)}
                  className={`aspect-[3/4] cursor-pointer border-2 transition-all ${currentImage === idx ? 'border-[#1A1A1A]' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-8">
              <div>
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#8E8E8E] mb-2 block">{product.category}</span>
                <h1 className="text-4xl font-serif italic text-[#1A1A1A] mb-4">{product.name}</h1>
                <div className="flex items-center space-x-4 mb-6">
                  <p className="text-2xl text-[#1A1A1A]">{product.price}</p>
                  <div className="flex items-center text-[#D4AF37]">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    <span className="ml-2 text-[11px] text-[#999] uppercase tracking-widest">(24 Reviews)</span>
                  </div>
                </div>
                <p className="text-[#666] text-[15px] leading-relaxed tracking-wide">
                  {product.description}
                </p>
              </div>

              {/* Size Selection */}
              <div className="space-y-4">
                <div className="flex justify-between items-center text-[11px] uppercase tracking-[0.2em]">
                  <span className="font-semibold">Select Size</span>
                  <button className="text-[#999] underline underline-offset-4 hover:text-[#1A1A1A]">Size Guide</button>
                </div>
                <div className="flex gap-3">
                  {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center text-[11px] border transition-all ${selectedSize === size ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'border-[#E5E5E5] text-[#1A1A1A] hover:border-[#1A1A1A]'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-4">
                <button className="w-full py-5 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.3em] hover:bg-[#333] transition-colors">
                  Acquire for Wardrobe
                </button>
                <div className="flex items-center justify-center space-x-2 text-[10px] text-[#999] uppercase tracking-widest">
                  <ShieldCheck size={14} />
                  <span>Secure Checkout Guaranteed</span>
                </div>
              </div>

              {/* Details Accordion */}
              <div className="border-t border-[#E5E5E5] pt-8 space-y-6">
                <div>
                  <h4 className="text-[11px] uppercase tracking-[0.2em] font-semibold mb-4 text-[#1A1A1A]">Composition & Care</h4>
                  <ul className="space-y-2 text-[13px] text-[#666]">
                    {product.details.map((detail, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1 h-1 bg-[#D4AF37] rounded-full"></span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="flex items-start space-x-3">
                    <Truck size={18} strokeWidth={1.2} className="text-[#1A1A1A]" />
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.15em] font-semibold">Complimentary Shipping</h5>
                      <p className="text-[11px] text-[#999]">On all orders over $250</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <RotateCcw size={18} strokeWidth={1.2} className="text-[#1A1A1A]" />
                    <div>
                      <h5 className="text-[10px] uppercase tracking-[0.15em] font-semibold">Elegant Returns</h5>
                      <p className="text-[11px] text-[#999]">30-day return window</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
