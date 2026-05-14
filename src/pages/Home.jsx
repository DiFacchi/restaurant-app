// ============================================================
// Home.jsx — Main landing page
// Sections: Hero → Features → Menu Preview → Book a Table → Footer
// ============================================================

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  UtensilsCrossed,
  Truck,
  Flame,
  Phone,
  MapPin,
  Mail,
  Clock,
  Globe,
  MessageCircle,
  Camera,
} from "lucide-react";

// ── Menu preview data (just 4 items shown on homepage) ──────
const featuredItems = [
  {
    name: "Jollof Rice",
    price: "₦2,500",
    description: "Smoky tomato rice with spices and grilled chicken",
    image: "/images/jollof-rice.jpg",
    tags: ["SPICY"],
  },
  {
    name: "Egusi Soup",
    price: "₦3,500",
    description: "Ground melon seeds with leafy vegetables and palm oil",
    image: "/images/egusi-soup.jpg",
    tags: ["GF", "SPICY"],
  },
  {
    name: "Suya",
    price: "₦2,000",
    description: "Spicy grilled beef skewers with peanut spice rub",
    image: "/images/suya.jpg",
    tags: ["GF", "SPICY"],
  },
  {
    name: "Grilled Catfish",
    price: "₦4,500",
    description: "Whole catfish with pepper sauce and onions",
    image: "/images/grilled-catfish.jpg",
    tags: ["GF"],
  },
];

// ── Three homepage category tabs ────────────────────────────
const menuTabs = ["Soups & Stews", "Rice Dishes", "Grills"];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Soups & Stews");

  return (
    <div className="bg-neutral-950 text-white min-h-screen">

      {/* ════════════════════════════════════════════════════
          HERO SECTION
          Full-screen with Nigerian food background image
      ════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image — Nigerian jollof rice */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1920&q=80')`
          }}
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/70" />
        {/* Subtle amber glow in center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.08)_0%,transparent_70%)]" />

        {/* Hero text content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Cursive accent line above main heading */}
          <p className="italic text-amber-400 text-xl md:text-2xl font-light mb-4 font-serif">
            
          </p>

          {/* Main bold heading */}
          <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-white mb-6 leading-tight font-serif">
            Experience Authentic
            <br />
            <span className="text-amber-400">Nigerian Cuisine</span>
          </h1>

          {/* Subtitle */}
          <p className="text-neutral-300 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Rich flavours, traditional recipes, and the warmth of home — served
            fresh every day in the heart of Lagos.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="bg-amber-400 text-black font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-amber-300 transition-colors rounded"
            >
              View Our Menu
            </Link>
            <Link
              to="/booking"
              className="border border-amber-400 text-amber-400 font-bold px-8 py-4 uppercase tracking-widest text-sm hover:bg-amber-400 hover:text-black transition-all rounded"
            >
              Book a Table
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          THREE FEATURE BOXES
          Matching Pizzon's orange icon strip
      ════════════════════════════════════════════════════ */}
      <section className="bg-amber-400 py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

            {/* Feature 1 */}
            <div className="flex flex-col items-center gap-3">
              <div className="bg-black/20 p-4 rounded-full">
                <UtensilsCrossed size={32} className="text-black" />
              </div>
              <h3 className="text-black font-bold text-lg uppercase tracking-wider">
                Authentic Recipes
              </h3>
              <p className="text-black/70 text-sm leading-relaxed">
                Passed down through generations, every dish tells a story of
                Nigerian heritage and culture.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-center gap-3">
              <div className="bg-black/20 p-4 rounded-full">
                <Flame size={32} className="text-black" />
              </div>
              <h3 className="text-black font-bold text-lg uppercase tracking-wider">
                Fresh Ingredients
              </h3>
              <p className="text-black/70 text-sm leading-relaxed">
                Locally sourced produce, premium meats, and hand-ground spices
                from trusted Nigerian farmers.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center gap-3">
              <div className="bg-black/20 p-4 rounded-full">
                <Truck size={32} className="text-black" />
              </div>
              <h3 className="text-black font-bold text-lg uppercase tracking-wider">
                Traditional Cooking
              </h3>
              <p className="text-black/70 text-sm leading-relaxed">
                Clay pots, wood-fire grills, and slow-cooking methods that
                preserve the true taste of Nigeria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          OUR SPECIAL MENU SECTION
          Category tabs + 4 food card previews
      ════════════════════════════════════════════════════ */}
      <section className="bg-neutral-950 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">

          {/* Section heading */}
          <div className="text-center mb-12">
            <p className="italic text-amber-400 text-xl font-serif mb-2">
              Taste the Difference
            </p>
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider font-serif">
              Our Special Menu
            </h2>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {menuTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-sm font-semibold tracking-wider uppercase rounded-full transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-amber-400 text-black"
                    : "border border-white/20 text-neutral-400 hover:border-amber-400 hover:text-amber-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* 4 food cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => (
              <div
                key={item.name}
                className="bg-neutral-900 border border-white/10 rounded-lg overflow-hidden group hover:border-amber-400/30 transition-all duration-300"
              >
                {/* Food image — circular crop inside card */}
                <div className="p-4 flex justify-center">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-amber-400/40 transition-all">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Card text */}
                <div className="px-4 pb-5 text-center">
                  <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1">
                    {item.name}
                  </h3>
                  <p className="text-neutral-400 text-xs mb-3 leading-relaxed">
                    {item.description}
                  </p>
                  <p className="text-amber-400 font-bold text-base mb-4">
                    {item.price}
                  </p>
                  <Link
                    to="/menu"
                    className="block w-full bg-neutral-800 hover:bg-amber-400 hover:text-black text-white text-xs font-bold uppercase tracking-widest py-2 px-4 rounded transition-all duration-200"
                  >
                    Order Now
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* View full menu button */}
          <div className="text-center mt-10">
            <Link
              to="/menu"
              className="inline-block border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black px-10 py-3 text-sm font-bold uppercase tracking-widest rounded transition-all duration-200"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          BOOK A TABLE SECTION
          Left: text + phone | Right: booking form
          Matching the Pizzon "Book Online" layout
      ════════════════════════════════════════════════════ */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* Left column: text and phone */}
          <div>
            <p className="italic text-amber-400 text-xl font-serif mb-2">
              Reserve Your Seat
            </p>
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wide text-neutral-900 font-serif mb-6">
              Book Online
            </h2>
            <p className="text-neutral-600 mb-8 leading-relaxed text-sm">
              Reserve a table and enjoy an unforgettable Nigerian dining
              experience. We accommodate private events, family gatherings, and
              corporate lunches.
            </p>

            {/* Phone number in a bordered box, like Pizzon */}
            <a
              href="tel:+2348012345678"
              className="inline-flex items-center gap-3 border-2 border-neutral-900 px-5 py-3 text-neutral-900 font-bold text-lg hover:bg-amber-400 hover:border-amber-400 transition-all duration-200 rounded"
            >
              <Phone size={20} className="text-amber-500" />
              +234 801 234 5678
            </a>
          </div>

          {/* Right column: reservation mini-form */}
          <div>
            <h3 className="text-neutral-900 font-bold uppercase tracking-widest text-sm mb-6">
              Book a Table
            </h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name *"
                className="w-full border-b border-neutral-300 py-3 text-sm outline-none focus:border-amber-400 transition-colors text-neutral-800 bg-transparent"
              />
              <input
                type="email"
                placeholder="Email *"
                className="w-full border-b border-neutral-300 py-3 text-sm outline-none focus:border-amber-400 transition-colors text-neutral-800 bg-transparent"
              />
              <select className="w-full border-b border-neutral-300 py-3 text-sm outline-none focus:border-amber-400 transition-colors text-neutral-500 bg-transparent">
                <option value="">Party Size</option>
                {[...Array(20)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} {i === 0 ? "Person" : "Persons"}
                  </option>
                ))}
              </select>
              <input
                type="date"
                className="w-full border-b border-neutral-300 py-3 text-sm outline-none focus:border-amber-400 transition-colors text-neutral-500 bg-transparent"
              />
              <Link
                to="/booking"
                className="block w-full text-center bg-neutral-900 text-white font-bold uppercase tracking-widest text-xs py-4 hover:bg-amber-400 hover:text-black transition-all duration-200 rounded mt-4"
              >
                View More &amp; Confirm
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════
          FOOTER
          3 columns: Logo+Address | Opening Hours | Useful Links
      ════════════════════════════════════════════════════ */}
      <footer className="bg-neutral-950 border-t border-white/10 pt-16 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Column 1: Logo and address */}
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

          {/* Column 2: Opening hours */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">
              Opening Hours
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-neutral-400">
                <span>Mon – Fri :</span>
                <span>11:00 am – 10:00 pm</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Saturday :</span>
                <span>10:00 am – 11:00 pm</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Lunch :</span>
                <span>Every day</span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span>Sunday :</span>
                <span className="bg-amber-400 text-black text-xs px-2 py-0.5 rounded font-semibold">
                  CLOSED
                </span>
              </div>
            </div>
          </div>

          {/* Column 3: Useful links */}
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

        {/* Footer bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs">
            © NaijaKitchen. All Rights Reserved.
          </p>
          {/* Social icons */}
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