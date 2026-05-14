// ============================================================
// App.jsx — Root component
// Sets up routing: Navbar is always visible, pages swap below
// Routes: / → Home | /menu → Menu | /booking → Booking
// ============================================================

import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the shared navbar component
import Navbar from "./components/Navbar";

// Import all pages
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Booking from "./pages/Booking";

export default function App() {
  return (
    // BrowserRouter enables URL-based navigation
    <BrowserRouter>

      {/* Navbar sits outside Routes so it shows on EVERY page */}
      <Navbar />

      {/* Routes — only ONE route renders at a time */}
      <Routes>
        {/* Homepage — "/" */}
        <Route path="/" element={<Home />} />

        {/* Menu page — "/menu" */}
        <Route path="/menu" element={<Menu />} />

        {/* Booking page — "/booking" */}
        <Route path="/booking" element={<Booking />} />
      </Routes>

    </BrowserRouter>
  );
}