// ============================================================
// Menu.jsx — Full menu page
// Header → Category tabs → 3-column food card grid → Footer
// ============================================================

import { useState } from "react";
import { Link } from "react-router-dom";
import { UtensilsCrossed, Globe, MessageCircle, Camera } from "lucide-react";

// ── Swallow add-on options ──────────────────────────────────
const swallowOptions = [
  { name: "Pounded Yam", price: 1500 },
  { name: "Eba (Garri)", price: 1200 },
  { name: "Semo", price: 1500 },
  { name: "Amala", price: 1500 },
  { name: "Fufu", price: 1200 },
  { name: "No Swallow", price: 0 },
];

// ── Menu data ───────────────────────────────────────────────
const menuData = {
  "Soups & Swallows": [
    {
      name: "Egusi Soup",
      basePrice: 3500,
      description: "Ground melon seeds with leafy vegetables, palm oil and assorted meat",
      tags: ["GF", "SPICY"],
      image: "/images/egusi-soup.jpg",
    },
    {
      name: "Ogbono Soup",
      basePrice: 3500,
      description: "Wild mango seeds draw soup with assorted meat and bitter leaf",
      tags: ["GF", "SPICY"],
      image: "/images/ogbono-soup.jpg",
    },
    {
      name: "Efo Riro",
      basePrice: 3000,
      description: "Spinach stew with pepper, locust beans and assorted meat",
      tags: ["V", "GF", "SPICY"],
      image: "/images/efo-riro.jpg",
    },
    {
      name: "Banga Soup",
      basePrice: 4000,
      description: "Palm nut soup with fresh catfish and native spices",
      tags: ["GF", "SPICY"],
      image: "/images/banga-soup.jpg",
    },
  ],
  "Rice Dishes": [
    {
      name: "Jollof Rice",
      basePrice: 2500,
      description: "Smoky tomato rice with grilled chicken and fried plantain",
      tags: ["SPICY"],
      image: "/images/jollof-rice.jpg",
    },
    {
      name: "Fried Rice",
      basePrice: 2500,
      description: "Stir-fried rice with mixed vegetables and chicken wings",
      tags: [],
      image: "/images/fried-rice.jpg",
    },
    {
      name: "Ofada Rice",
      basePrice: 3000,
      description: "Local brown rice with ayamase stew and assorted meat",
      tags: ["SPICY"],
      image: "/images/ofada-rice.jpg",
    },
    {
      name: "Coconut Rice",
      basePrice: 2500,
      description: "Fragrant rice cooked in coconut milk with peppers",
      tags: ["V", "GF"],
      image: "/images/coconut-rice.jpg",
    },
  ],
  Grills: [
    {
      name: "Suya",
      basePrice: 2000,
      description: "Spicy grilled beef skewers with peanut spice rub",
      tags: ["GF", "SPICY"],
      image: "/images/suya.jpg",
    },
    {
      name: "Grilled Catfish",
      basePrice: 4500,
      description: "Whole catfish with pepper sauce and onions",
      tags: ["GF", "SPICY"],
      image: "/images/grilled-catfish.jpg",
    },
    {
      name: "Asun",
      basePrice: 3500,
      description: "Spicy grilled goat meat chunks with peppers and onions",
      tags: ["GF", "SPICY"],
      image: "/images/asun.jpg",
    },
    {
      name: "Chicken Wings",
      basePrice: 2500,
      description: "Peri-peri grilled wings with herbs and dipping sauce",
      tags: ["SPICY"],
      image: "/images/chicken-wings.jpg",
    },
  ],
  Drinks: [
    {
      name: "Chapman",
      basePrice: 1500,
      description: "Nigerian mocktail with grenadine, bitters and lime",
      tags: ["V", "GF"],
      image: "/images/chapman.jpg",
    },
    {
      name: "Zobo",
      basePrice: 800,
      description: "Hibiscus flower drink with ginger and pineapple",
      tags: ["V", "GF"],
      image: "/images/zobo.jpg",
    },
    {
      name: "Fresh Palm Wine",
      basePrice: 1200,
      description: "Naturally fermented palm sap, sweet and tangy",
      tags: ["V", "GF"],
      image: "/images/palm-wine.jpg",
    },
    {
      name: "Maltina",
      basePrice: 600,
      description: "Nigerian classic malt soft drink",
      tags: ["V"],
      image: "/images/maltina.jpg",
    },
  ],
};

const categories = Object.keys(menuData);

const tagColors = {
  SPICY: "bg-red-900/60 text-red-300",
  GF: "bg-emerald-900/60 text-emerald-300",
  V: "bg-lime-900/60 text-lime-300",
};

// ── WhatsApp order helper ───────────────────────────────────
function sendWhatsAppOrder(itemName, totalPrice, swallowName) {
  const phone = "2348012345678"; // Your restaurant WhatsApp number
  const swallowText = swallowName === "No Swallow" ? "" : ` with ${swallowName}`;
  const message = `Hi NaijaKitchen! I'd like to order:${swallowText}\n\n🍽 ${itemName}${swallowText}\n💰 Total: ₦${totalPrice.toLocaleString()}\n\nMy name: \nMy address: \nDelivery or Pickup:`;
  
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${phone}?text=${encoded}`, "_blank");
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Soups & Swallows");
  const [selectedSwallow, setSelectedSwallow] = useState({});

  const currentItems = menuData[activeCategory] || [];

  // Handle swallow selection per item
  const handleSwallowChange = (itemName, swallow) => {
    setSelectedSwallow({ ...selectedSwallow, [itemName]: swallow });
  };

  // Calculate total price
  const getTotal = (item) => {
    const swallow = selectedSwallow[item.name] || swallowOptions[0];
    return item.basePrice + swallow.price;
  };

  return (
    <div className="bg-neutral-950 text-white min-h-screen">
      {/* Page Header */}
      <section className="relative pt-36 pb-16 bg-neutral-900 border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.05)_0%,transparent_60%)]" />
        <div className="relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-widest font-serif mb-3">
            Our Menu
          </h1>
          <p className="text-neutral-400 text-sm tracking-wide">
            <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
            <span className="mx-2 text-neutral-600">/</span>
            <span className="text-amber-400">Menu</span>
          </p>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-amber-400 text-black"
                  : "border border-white/20 text-neutral-400 hover:border-amber-400 hover:text-amber-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Food Cards Grid */}
      <section className="pb-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentItems.map((item) => {
              const currentSwallow = selectedSwallow[item.name] || swallowOptions[0];
              const total = getTotal(item);

              return (
                <div
                  key={item.name}
                  className="bg-neutral-900 border border-white/10 rounded-lg overflow-hidden hover:border-amber-400/30 transition-all duration-300 group"
                >
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-neutral-900 to-transparent" />
                  </div>

                  <div className="p-5">
                    <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1">
                      {item.name}
                    </h3>
                    <p className="text-neutral-400 text-xs leading-relaxed mb-3">
                      {item.description}
                    </p>

                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`text-xs px-2 py-0.5 rounded font-semibold ${
                              tagColors[tag] || "bg-neutral-700 text-neutral-300"
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Swallow selector — only for Soups & Swallows */}
                    {activeCategory === "Soups & Swallows" && (
                      <div className="mb-3">
                        <label className="text-neutral-500 text-xs uppercase tracking-wider mb-1 block">
                          Choose Swallow
                        </label>
                        <select
                          value={currentSwallow.name}
                          onChange={(e) => {
                            const s = swallowOptions.find(o => o.name === e.target.value);
                            handleSwallowChange(item.name, s);
                          }}
                          className="w-full bg-neutral-800 border border-white/10 rounded px-3 py-2 text-sm text-white outline-none focus:border-amber-400"
                        >
                          {swallowOptions.map((opt) => (
                            <option key={opt.name} value={opt.name}>
                              {opt.name} {opt.price > 0 ? `(+₦${opt.price.toLocaleString()})` : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    {/* Price display */}
                    <div className="mb-4">
                      <p className="text-amber-400 font-bold text-lg">
                        ₦{total.toLocaleString()}
                      </p>
                      {activeCategory === "Soups & Swallows" && currentSwallow.price > 0 && (
                        <p className="text-neutral-500 text-xs">
                          Soup ₦{item.basePrice.toLocaleString()} + {currentSwallow.name} ₦{currentSwallow.price.toLocaleString()}
                        </p>
                      )}
                    </div>

                    {/* Order Now button */}
                    <button
                      onClick={() => sendWhatsAppOrder(item.name, total, currentSwallow.name)}
                      className="w-full bg-neutral-800 hover:bg-amber-400 hover:text-black text-white text-xs font-bold uppercase tracking-widest py-3 px-4 rounded transition-all duration-200"
                    >
                      Order on WhatsApp
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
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
              12 Adeola Odeku Street,<br />Victoria Island, Lagos, Nigeria
            </p>
            <p className="text-neutral-400 text-sm mb-1">
              <span className="text-white font-semibold">PHONE:</span> +234 801 234 5678
            </p>
            <p className="text-neutral-400 text-sm">
              <span className="text-white font-semibold">EMAIL:</span> hello@naijakitchen.com
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Opening Hours</h4>
            <div className="space-y-3 text-sm">
              {[
                ["Mon – Fri :", "11:00 am – 10:00 pm"],
                ["Saturday :", "10:00 am – 11:00 pm"],
                ["Lunch :", "Every day"],
              ].map(([day, time]) => (
                <div key={day} className="flex justify-between text-neutral-400">
                  <span>{day}</span><span>{time}</span>
                </div>
              ))}
              <div className="flex justify-between text-neutral-400">
                <span>Sunday :</span>
                <span className="bg-amber-400 text-black text-xs px-2 py-0.5 rounded font-semibold">CLOSED</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Useful Links</h4>
            <ul className="space-y-2 text-sm">
              {["Home", "Menu", "Order Food", "About Us", "Contact Us"].map((link) => (
                <li key={link}>
                  <Link to="/" className="text-neutral-400 hover:text-amber-400 transition-colors">{link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-xs">© NaijaKitchen. All Rights Reserved.</p>
          <div className="flex gap-4">
            {[Globe, MessageCircle, Camera].map((Icon, i) => (
              <a key={i} href="#" className="w-8 h-8 border border-white/20 flex items-center justify-center rounded hover:border-amber-400 hover:text-amber-400 text-neutral-400 transition-all">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}