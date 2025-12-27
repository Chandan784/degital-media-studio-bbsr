"use client";
import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";
import { useState, useEffect } from "react";

// Slider images
const sliderImages = [
  "https://images.unsplash.com/photo-1519741497674-611481863552",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center bg-white pt-20 lg:pt-28 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-rows-[auto_auto] md:grid-cols-2 md:grid-rows-1 gap-12 items-center">
        {/* Slider (Mobile first) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-xl order-1 md:order-2 h-[240px] sm:h-[240px] lg:h-[460px]"
        >
          {sliderImages.map((img, index) => (
            <motion.img
              key={index}
              src={img}
              alt={`Photography ${index + 1}`}
              className={`absolute top-0 left-0 w-full h-full object-cover rounded-3xl transition-opacity duration-1000 ${
                index === current ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            />
          ))}

          {/* Navigation Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`w-3 h-3 rounded-full ${
                  index === current ? "bg-[#2563EB]" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left order-2 md:order-1"
        >
          {/* Accent */}
          <div className="inline-flex items-center gap-2 mb-4 justify-center md:justify-start">
            <span className="w-8 h-[2px] bg-[#2563EB]"></span>
            <p className="text-xs font-semibold tracking-wide text-[#2563EB] uppercase">
              Digital Media Studio
            </p>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] leading-tight">
            Premium <span className="text-[#2563EB]">Photography</span>
            <br />& Cinematic Films
          </h1>

          <p className="text-base sm:text-lg text-[#64748B] mt-4 max-w-full md:max-w-xl">
            Hi-profile Wedding, Pre-Wedding, Candid Photography and Cinematic
            Videography delivering timeless stories across Odisha.
          </p>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 mt-6 text-sm text-[#0F172A]">
            <div className="flex items-center gap-2">
              <Star className="text-[#2563EB]" size={16} />
              <span className="font-medium">4.9 Google Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-[#2563EB]" size={16} />
              <span className="font-medium">24×7 Available</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <a
              href="tel:09853939729"
              className="bg-[#2563EB] text-white px-6 sm:px-8 py-3 rounded-xl font-medium hover:bg-[#1D4ED8] transition shadow text-center"
            >
              Book a Call
            </a>
            <a
              href="#gallery"
              className="px-6 sm:px-8 py-3 rounded-xl font-medium border border-[#2563EB] text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition text-center"
            >
              View Portfolio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
