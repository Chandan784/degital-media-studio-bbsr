"use client";
import { motion } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 w-full bg-white/90 backdrop-blur border-b border-gray-100 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-sm lg:text-xl font-extrabold text-[#2563EB] tracking-wide">
          DIGITAL MEDIA STUDIO
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-[#0F172A] font-medium">
          {["Services", "Portfolio", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative group"
            >
              <span className="group-hover:text-[#2563EB] transition">
                {item}
              </span>
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[#2563EB] transition-all group-hover:w-full"></span>
            </a>
          ))}

          {/* CTA */}
          <a
            href="tel:09853939729"
            className="flex items-center gap-2 bg-[#2563EB] text-white px-5 py-2.5 rounded-xl hover:bg-[#1D4ED8] transition shadow"
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#0F172A]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="md:hidden bg-white border-t"
        >
          <div className="px-6 py-6 flex flex-col gap-6 text-[#0F172A] font-medium">
            {["Services", "Portfolio", "Reviews", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="hover:text-[#2563EB]"
              >
                {item}
              </a>
            ))}

            <a
              href="tel:09853939729"
              className="flex items-center justify-center gap-2 bg-[#2563EB] text-white py-3 rounded-xl"
            >
              <Phone size={18} />
              Call Now
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
