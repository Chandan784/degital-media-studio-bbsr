"use client";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-12 bg-[#F8FAFC]">
      <motion.div
        className="max-w-6xl mx-auto px-6 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A]">
          About <span className="text-[#2563EB]">Digital Media Studio</span>
        </h2>

        {/* Underline */}
        <div className="w-24 h-1 bg-[#2563EB] mx-auto mt-4 rounded-full"></div>

        {/* Content */}
        <p className="mt-10 text-lg md:text-xl text-[#64748B] leading-relaxed max-w-4xl mx-auto">
          Based in <strong>Bhubaneswar, Odisha</strong>, Digital Media Studio
          specializes in <strong>premium wedding photography</strong> and
          <strong> cinematic videography</strong>. We blend creative
          storytelling, advanced equipment, and professional expertise to
          capture timeless moments with elegance and emotion.
        </p>
      </motion.div>
    </section>
  );
}
