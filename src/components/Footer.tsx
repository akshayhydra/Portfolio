"use client";

import { Terminal } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-navy-950 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">

        {/* Logo Branding */}
        <div className="flex items-center justify-center space-x-2 text-lg font-bold tracking-tight text-white">
          <Terminal className="w-5 h-5 text-cyan-accent" />
          <span className="text-gradient font-mono">akshay_tare</span>
        </div>

        {/* Short info quote */}
        <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
          Designed and built with Next.js, Tailwind CSS & React.
          Empowering creative-technical ideas through modern web architectures.
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-white/10 mx-auto" />

        {/* Copywrite details */}
        <p className="text-xs text-gray-600">
          &copy; {currentYear} Akshay Vijay Tare. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
