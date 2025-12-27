"use client";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919853939729"
      target="_blank"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50"
    >
      {/* Pulse effect */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40"></span>

      {/* Button */}
      <span className="relative flex items-center justify-center bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition">
        <FaWhatsapp size={26} />
      </span>
    </a>
  );
}
