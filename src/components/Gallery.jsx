"use client";
import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  "https://images.unsplash.com/photo-1519741497674-611481863552",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
  "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1530023367847-a683933f4172",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-12 bg-[#F8FAFC]">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16 px-6"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A]">
          Our <span className="text-[#2563EB]">Work</span>
        </h2>
        <div className="w-24 h-1 bg-[#2563EB] mx-auto mt-4 rounded-full"></div>
        <p className="mt-6 text-lg text-[#64748B] max-w-3xl mx-auto">
          A glimpse of our creative storytelling through wedding photography and
          cinematic visuals.
        </p>
      </motion.div>

      {/* Gallery Grid */}
      <div className="max-w-6xl mx-auto px-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl shadow-md"
          >
            {/* Image */}
            <img
              src={img}
              alt="Photography work"
              className="h-64 w-full object-cover transform group-hover:scale-110 transition duration-500"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-[#2563EB]/70 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
              <p className="text-white text-lg font-semibold tracking-wide">
                View Project
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
