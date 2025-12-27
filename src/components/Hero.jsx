"use client";
import { motion } from "framer-motion";
import { Star, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center bg-white pt-20 lg:pt-28 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center md:text-left"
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

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:block"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552"
              alt="Photography Studio"
              className="object-cover w-full h-[380px] lg:h-[460px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
