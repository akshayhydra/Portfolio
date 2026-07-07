"use client";

import { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
          ? "glass-panel py-4 shadow-lg backdrop-blur-md"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center space-x-2 text-xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            <Terminal className="w-6 h-6 text-cyan-accent animate-pulse" />
            <span className="text-gradient font-mono">akshay_tare</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-cyan-accent transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
            <a
              href="/Akshay-Vijay-Tare-Resume.pdf"
              download="Akshay-Vijay-Tare-Resume.pdf"
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-accent border border-cyan-accent/30 rounded-lg hover:bg-cyan-accent/10 hover:border-cyan-accent transition-all duration-300"
            >
              Download CV
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 glass-panel border-t border-white/5 py-4 transition-all duration-300 ease-in-out ${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
          }`}
      >
        <div className="flex flex-col space-y-4 px-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium text-gray-300 hover:text-cyan-accent transition-colors duration-200 py-1"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/Akshay-Vijay-Tare-Resume.pdf"
            download="Akshay-Vijay-Tare-Resume.pdf"
            className="text-center px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-cyan-accent border border-cyan-accent/30 rounded-lg hover:bg-cyan-accent/10 hover:border-cyan-accent transition-all duration-300"
          >
            Download CV
          </a>
        </div>
      </div>
    </nav>
  );
}
