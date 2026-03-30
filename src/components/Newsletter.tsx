import React from 'react';
import { motion } from 'motion/react';

export default function Newsletter() {
  return (
    <section className="py-24 bg-[#F9F8F4] border-y border-[#E5E5E5]">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-serif italic mb-4 text-[#1A1A1A]">Join the Inner Circle</h2>
          <p className="text-[#666] text-[14px] mb-10 tracking-wide leading-relaxed">
            Receive exclusive access to new debuts, private seasonal sales, <br className="hidden md:block" /> and the latest from our coastal heritage.
          </p>
          <form className="flex flex-col sm:flex-row gap-0 border-b border-[#1A1A1A] pb-2">
            <input
              type="email"
              placeholder="Your Email Address"
              className="bg-transparent flex-grow px-4 py-2 text-[13px] outline-none placeholder:text-[#999] placeholder:uppercase placeholder:tracking-[0.1em]"
              required
            />
            <button
              type="submit"
              className="text-[11px] uppercase tracking-[0.2em] font-medium px-6 py-2 hover:opacity-60 transition-opacity"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-[10px] text-[#999] uppercase tracking-widest">
            Privacy is our highest luxury.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
