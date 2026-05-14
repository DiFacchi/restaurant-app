// ============================================================
// Navbar.jsx — Top navigation bar
// Transparent over hero, solid dark on scroll
// Logo left | Links center-right | Phone | Book a Table button
// ============================================================

import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, UtensilsCrossed } from "lucide-react";

export default function Navbar() {
  // Track whether user has scrolled down (for background change)
  const [scrolled, setScrolled] = useState(false);
  // Track whether the mobile menu is open
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();

  // Listen for scroll events to toggle background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Navigation links array — easy to add more
  const navLinks = [
    { label: "HOME", to: "/" },
    { label: "MENU", to: "/menu" },
    { label: "BOOKING", to: "/booking" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-neutral-950 shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-20">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2">
            <UtensilsCrossed className="text-amber-400" size={26} />
            <span className="text-white font-serif text-2xl font-bold tracking-wide">
              Naija<span className="text-amber-400">Kitchen</span>
            </span>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-semibold tracking-widest transition-colors duration-200 ${
                  location.pathname === link.to
                    ? "text-amber-400"
                    : "text-neutral-300 hover:text-amber-400"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ── Phone + CTA Button ── */}
          <div className="hidden md:flex items-center gap-6">
            {/* Phone number with icon */}
            <a
              href="tel:+2348012345678"
              className="flex items-center gap-2 text-neutral-300 hover:text-amber-400 transition-colors text-sm"
            >
              <Phone size={15} className="text-amber-400" />
              +234 801 234 5678
            </a>

            {/* Book a Table button — amber outline style */}
            <Link
              to="/booking"
              className="border border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black transition-all duration-200 px-5 py-2 text-xs font-bold tracking-widest uppercase rounded"
            >
              Book a Table
            </Link>
          </div>

          {/* ── Mobile Hamburger ── */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Menu ── */}
      {mobileOpen && (
        <div className="md:hidden bg-neutral-950 border-t border-white/10 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-semibold tracking-widest py-2 border-b border-white/10 ${
                location.pathname === link.to
                  ? "text-amber-400"
                  : "text-neutral-300"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="tel:+2348012345678"
            className="flex items-center gap-2 text-neutral-300 text-sm py-2"
          >
            <Phone size={14} className="text-amber-400" />
            +234 801 234 5678
          </a>
          <Link
            to="/booking"
            className="border border-amber-400 text-amber-400 px-4 py-2 text-xs font-bold tracking-widest uppercase text-center rounded"
          >
            Book a Table
          </Link>
        </div>
      )}
    </nav>
  );
}