"use client";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-12 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-bold text-[#0F172A] mb-6">
            Get in Touch
          </h2>
          <p className="text-[#64748B] mb-10 max-w-md">
            Reach out to us for bookings, queries, or collaborations. We are
            available 24×7 to assist you.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                <MapPin size={22} />
              </div>
              <p className="text-[#0F172A]">
                Plot No 708, Pokhariput,
                <br />
                Bhubaneswar, Odisha
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                <Phone size={22} />
              </div>
              <p className="text-[#0F172A] font-medium">+91 98539 39729</p>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
                <Clock size={22} />
              </div>
              <p className="text-[#0F172A]">Open 24 Hours</p>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-[380px] w-full">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Pokhariput,Bhubaneswar&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
