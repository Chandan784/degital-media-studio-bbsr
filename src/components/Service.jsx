"use client";
import { motion } from "framer-motion";
import { Camera, Heart, Video, Sparkles, Image, Calendar } from "lucide-react";

const services = [
  {
    title: "Wedding Photography",
    icon: Camera,
  },
  {
    title: "Pre-Wedding Shoots",
    icon: Heart,
  },
  {
    title: "Cinematic Videography",
    icon: Video,
  },
  {
    title: "Candid Photography",
    icon: Sparkles,
  },
  {
    title: "Traditional Photography",
    icon: Image,
  },
  {
    title: "Event Coverage",
    icon: Calendar,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-12 bg-white">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16 px-6"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A]">
          Our <span className="text-[#2563EB]">Services</span>
        </h2>
        <div className="w-24 h-1 bg-[#2563EB] mx-auto mt-4 rounded-full"></div>
        <p className="mt-6 text-lg text-[#64748B] max-w-3xl mx-auto">
          We offer complete photography and videography solutions crafted with
          creativity, precision, and professionalism.
        </p>
      </motion.div>

      {/* Services Grid */}
      <div className="max-w-6xl mx-auto px-6 grid gap-10 sm:grid-cols-2 md:grid-cols-3">
        {services.map((service, i) => {
          const Icon = service.icon;
          return (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white border border-blue-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-2xl transition-all"
            >
              {/* Icon */}
              <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-blue-50 group-hover:bg-[#2563EB] transition">
                <Icon
                  size={28}
                  className="text-[#2563EB] group-hover:text-white transition"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-[#0F172A]">
                {service.title}
              </h3>

              {/* Optional description (industry style) */}
              <p className="mt-3 text-[#64748B] text-sm leading-relaxed">
                Professional service delivered with creativity, premium quality
                and attention to every detail.
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
