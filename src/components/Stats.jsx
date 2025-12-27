"use client";
import { motion } from "framer-motion";
import { Star, Camera, Clock, MapPin } from "lucide-react";

const stats = [
  {
    value: "4.9★",
    label: "Google Rating",
    icon: Star,
  },
  {
    value: "1000+",
    label: "Projects Completed",
    icon: Camera,
  },
  {
    value: "24×7",
    label: "Availability",
    icon: Clock,
  },
  {
    value: "Odisha",
    label: "Service Coverage",
    icon: MapPin,
  },
];

export default function Stats() {
  return (
    <section className="py-28 bg-[#2563EB] text-white">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-center mb-16 px-6"
      >
        <h2 className="text-4xl md:text-5xl font-bold">
          Why Choose <span className="text-white/90">Us</span>
        </h2>
        <div className="w-24 h-1 bg-white mx-auto mt-4 rounded-full"></div>
        <p className="mt-6 text-lg text-white/80 max-w-3xl mx-auto">
          Trusted by hundreds of clients for quality, creativity, and
          professional service across Odisha.
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="max-w-6xl mx-auto px-6 grid gap-10 sm:grid-cols-2 md:grid-cols-4">
        {stats.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* Icon */}
              <div className="w-16 h-16 mx-auto mb-5 flex items-center justify-center rounded-full bg-white/10">
                <Icon size={28} className="text-white" />
              </div>

              {/* Value */}
              <h3 className="text-4xl font-bold tracking-wide">{item.value}</h3>

              {/* Label */}
              <p className="mt-2 text-white/80">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
