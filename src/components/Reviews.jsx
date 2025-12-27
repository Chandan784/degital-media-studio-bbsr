"use client";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "Archana Kumari",
    text: "Amazing service & fast replies. Highly recommended!",
    rating: 5,
  },
  {
    name: "Marriya Muskan Das",
    text: "Best quality work at a very reasonable price.",
    rating: 5,
  },
  {
    name: "Siddhant Pattanaik",
    text: "Very professional behavior and excellent output.",
    rating: 4,
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-[#0F172A]">
            What Our Clients Say
          </h2>
          <p className="mt-3 text-[#64748B] max-w-xl mx-auto">
            Trusted by clients across Odisha for quality & professionalism
          </p>
        </div>

        {/* Reviews */}
        <div className="grid gap-10 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white border rounded-2xl p-8 shadow-sm hover:shadow-xl transition"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`text-lg ${
                      idx < r.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Review text */}
              <p className="text-[#475569] mb-6 leading-relaxed">“{r.text}”</p>

              {/* User */}
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-[#2563EB]/10 flex items-center justify-center font-semibold text-[#2563EB]">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-[#0F172A]">{r.name}</h4>
                  <p className="text-sm text-[#64748B]">Verified Client</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
