// ============================================================
// Booking.jsx — Book a Table page
// Header → Two-column: Contact Info | Booking Form → Footer
// Matches Pizzon Contact Us layout (Image 4)
// ============================================================

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  UtensilsCrossed,
  Globe,
  MessageCircle,
  Camera,
  CheckCircle,
} from "lucide-react";

export default function Booking() {
  // Form state — all fields tracked here
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    partySize: "",
    requests: "",
  });

  // Show success message after submit
  const [submitted, setSubmitted] = useState(false);

  // Update form state when any input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Connect to your backend or Supabase here
    console.log("Booking form submitted:", form);
    setSubmitted(true);
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen">

      {/* ════════════════════════════════════════════════════
          PAGE HEADER BANNER
      ════════════════════════════════════════════════════ */}
      <section className="relative pt-36 pb-16 bg-neutral-900 border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.05)_0%,transparent_60%)]" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest font-serif mb-3">
            Book a Table
          </h1>
          <p className="text-neutral-400 text-sm tracking-wide">
            <Link to="/" className="hover:text-amber-400 transition-colors">
              Home
            </Link>
            <span className="mx-2 text-neutral-600">/</span>
            <span className="text-amber-400">Booking</span>
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          MAIN CONTENT — Two columns
          Left: contact details | Right: booking form
      ════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Section heading — centered above columns */}
          <div className="text-center mb-14">
            <p className="italic text-amber-500 text-xl font-serif mb-2">
              Get in touch
            </p>
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider text-neutral-900 font-serif">
              Book a Table
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

            {/* ── Left column: Contact Details ── */}
            <div>
              <h3 className="text-neutral-900 font-bold text-xl mb-3">
                Contact Details
              </h3>
              <p className="text-neutral-500 text-sm leading-relaxed mb-8">
                We'd love to hear from you. Reach us by phone, email, or drop
                by our restaurant in Victoria Island, Lagos. Reservations are
                strongly recommended for weekends.
              </p>

              {/* Contact info list with lucide icons */}
              <ul className="space-y-5">
                {/* Address */}
                <li className="flex items-start gap-4">
                  <div className="mt-1 text-amber-500">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-800 text-sm font-semibold mb-0.5">
                      Address
                    </p>
                    <p className="text-neutral-500 text-sm">
                      12 Adeola Odeku Street,
                      <br />
                      Victoria Island, Lagos, Nigeria
                    </p>
                  </div>
                </li>

                {/* Phone */}
                <li className="flex items-start gap-4">
                  <div className="mt-1 text-amber-500">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-800 text-sm font-semibold mb-0.5">
                      Phone
                    </p>
                    <p className="text-neutral-500 text-sm">
                      +234 801 234 5678
                      <br />
                      +234 802 345 6789
                    </p>
                  </div>
                </li>

                {/* Email */}
                <li className="flex items-start gap-4">
                  <div className="mt-1 text-amber-500">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-800 text-sm font-semibold mb-0.5">
                      Email
                    </p>
                    <p className="text-neutral-500 text-sm">
                      hello@naijakitchen.com
                    </p>
                  </div>
                </li>

                {/* Opening hours */}
                <li className="flex items-start gap-4">
                  <div className="mt-1 text-amber-500">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-neutral-800 text-sm font-semibold mb-0.5">
                      Opening Hours
                    </p>
                    <p className="text-neutral-500 text-sm">
                      Monday – Friday: 11:00 am – 10:00 pm
                      <br />
                      Saturday: 10:00 am – 11:00 pm
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* ── Right column: Booking Form ── */}
            <div>
              {/* Show success message if form was submitted */}
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
                  <CheckCircle size={56} className="text-amber-500" />
                  <h3 className="text-neutral-900 font-bold text-2xl">
                    Booking Received!
                  </h3>
                  <p className="text-neutral-500 text-sm max-w-xs">
                    Thank you! We'll confirm your reservation via email or phone
                    within 2 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 border border-neutral-900 text-neutral-900 px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-amber-400 hover:border-amber-400 transition-all rounded"
                  >
                    Make Another Booking
                  </button>
                </div>
              ) : (
                /* Booking form */
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Full Name *"
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-800 bg-white"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address *"
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-800 bg-white"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number *"
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-800 bg-white"
                    />
                  </div>

                  {/* Date and Time side by side */}
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="date"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-500 bg-white"
                    />
                    <input
                      type="time"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-500 bg-white"
                    />
                  </div>

                  {/* Party size dropdown */}
                  <div>
                    <select
                      name="partySize"
                      value={form.partySize}
                      onChange={handleChange}
                      required
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-500 bg-white"
                    >
                      <option value="">Party Size *</option>
                      {[...Array(20)].map((_, i) => (
                        <option key={i + 1} value={i + 1}>
                          {i + 1} {i === 0 ? "Person" : "Persons"}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Special requests textarea */}
                  <div>
                    <textarea
                      name="requests"
                      value={form.requests}
                      onChange={handleChange}
                      placeholder="Special Requests (allergies, dietary needs, occasions...)"
                      rows={4}
                      className="w-full border border-neutral-200 rounded px-4 py-3 text-sm outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/30 transition-all text-neutral-800 bg-white resize-none"
                    />
                  </div>

                  {/* Submit button — amber full width */}
                  <button
                    type="submit"
                    className="w-full bg-amber-400 hover:bg-amber-300 text-black font-bold uppercase tracking-widest text-sm py-4 rounded transition-all duration-200"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FOOTER
      ════════════════════════════════════════════════════ */}
      <footer className="bg-neutral-950 border-t border-white/10 pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="text-amber-400" size={22} />
              <span className="text-white font-serif text-xl font-bold">
                Naija<span className="text-amber-400">Kitchen</span>
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed mb-4">
              12 Adeola Odeku Street,
              <br />
              Victoria Island, Lagos, Nigeria
            </p>
            <p className="text-neutral-400 text-sm mb-1">
              <span className="text-white font-semibold">PHONE:</span>{" "}
              +234 801 234 5678
            </p>
            <p className="text-neutral-400 text-sm">
              <span className="text-white font-semibold">EMAIL:</span>{" "}
              hello@naijakitchen.com
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">
              Opening Hours
            </h4>
            <div className="space-y-3 text-sm">
              {[
                ["Mon – Fri :", "11:00 am – 10:00 pm"],
                ["Saturday :", "10:00 am – 11:00 pm"],
                ["Launch :", "Everyday"],
              ].map(([day, time]) => (
                <div key={day} className="flex justify-between text-neutral-400">
                  <span>{day}</span>
                  <span>{time}</span>
                </div>
              ))}
              <div className="flex justify-between text-neutral-400">
                <span>Sunday :</span>
                <span className="bg-amber-400 text-black text-xs px-2 py-0.5 rounded font-semibold">
                  CLOSED
                </span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">
              Useful Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["Home", "Menu", "Book a Table", "About Us", "Contact Us"].map(
                (link) => (
                  <li key={link}>
                    <Link
                      to="/"
                      className="text-neutral-400 hover:text-amber-400 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs">
            © NaijaKitchen. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            {[Globe, MessageCircle, Camera].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 border border-white/20 flex items-center justify-center rounded hover:border-amber-400 hover:text-amber-400 text-neutral-400 transition-all"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}