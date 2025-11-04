import React, { useState } from "react";

const Dammi = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      {/* Main Header Content */}
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* ---------- Left Logo Section ---------- */}
        <a href="#home" className="flex items-center gap-3">
          {/* Yellow square logo */}
          <div className="w-10 h-10 bg-yellow-400 flex items-center justify-center rounded-md">
            <span className="text-white font-bold text-lg">$</span>
          </div>

          {/* Logo Text */}
          <div>
            <h1 className="font-bold text-gray-900 text-sm leading-tight">
              SEMICONDUCTOR
            </h1>
            <h2 className="font-bold text-gray-900 text-sm leading-tight">
              SCHOOL
            </h2>
          </div>
        </a>

        {/* ---------- Center Navigation Links ---------- */}
        <nav className="hidden md:flex gap-8 text-gray-800 font-medium">
          <a href="#about" className="hover:text-black transition">
            About
          </a>
          <a href="#sections" className="hover:text-black transition">
            Students
          </a>
          <a href="#sections" className="hover:text-black transition">
            Teachers
          </a>
          <a href="#vision" className="hover:text-black transition">
            Vision
          </a>
          <a href="#footer" className="hover:text-black transition">
            Contact
          </a>
        </nav>

        {/* ---------- Right CTA Button (Contact Us) ---------- */}
        <div className="hidden md:block">
          <a
            href="tel:+1234567890"
            className="bg-red-600 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-red-700 hover:scale-105 transition-transform duration-200"
          >
            Contact Us
          </a>
        </div>

        {/* ---------- Mobile Menu Icon ---------- */}
        <button
          className="md:hidden text-gray-800 hover:text-black focus:outline-none"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            // Close Icon (X)
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger Icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* ---------- Mobile Menu Drawer ---------- */}
      {isMenuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200">
          <div className="flex flex-col items-center gap-4 py-6">
            <a href="#about" className="text-lg font-medium text-gray-700 hover:text-black" onClick={() => setIsMenuOpen(false)}>
              About
            </a>
            <a href="#sections" className="text-lg font-medium text-gray-700 hover:text-black" onClick={() => setIsMenuOpen(false)}>
              Students
            </a>
            <a href="#sections" className="text-lg font-medium text-gray-700 hover:text-black" onClick={() => setIsMenuOpen(false)}>
              Teachers
            </a>
            <a href="#vision" className="text-lg font-medium text-gray-700 hover:text-black" onClick={() => setIsMenuOpen(false)}>
              Vision
            </a>
            <a href="#footer" className="text-lg font-medium text-gray-700 hover:text-black" onClick={() => setIsMenuOpen(false)}>
              Contact
            </a>
            <a
              href="tel:+1234567890"
              className="mt-4 bg-red-600 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:bg-red-700 transition-colors"
            >
              Contact Us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Dammi;
