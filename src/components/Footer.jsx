"use client";
import { Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-[#CBD5E1]">
      {/* Top Footer */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">
            Digital Media Studio
          </h3>
          <p className="text-sm leading-relaxed">
            Hi-profile Photography & Videography studio specializing in
            weddings, pre-wedding shoots, cinematic films and events across
            Odisha.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>

          <div className="space-y-3 text-sm">
            <p className="flex items-center gap-3">
              <MapPin size={16} />
              Pokhariput, Bhubaneswar, Odisha
            </p>
            <p className="flex items-center gap-3">
              <Phone size={16} />
              +91 98539 39729
            </p>
            <p>Open 24 × 7</p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>

          <a
            href="https://instagram.com"
            target="_blank"
            className="inline-flex items-center gap-3 text-sm hover:text-white transition"
          >
            <Instagram size={18} />
            Instagram
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 text-center text-sm">
        © {new Date().getFullYear()} Digital Media Studio. All rights reserved.
      </div>
    </footer>
  );
}
