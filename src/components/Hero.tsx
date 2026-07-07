"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Download, Mail, Phone, MapPin } from "lucide-react";

export default function Hero() {
  const words = ["Frontend Developer", "UI/UX Designer", "Mobile Game Developer", "Creative Thinker"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [text, setText] = useState("");

  // Typewriter effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 2000);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  useEffect(() => {
    setText(words[index].substring(0, subIndex));
  }, [subIndex, index]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
    >
      {/* Background glow blobs */}
      <div className="glow-blob glow-purple top-1/4 left-1/10" />
      <div className="glow-blob glow-cyan bottom-1/4 right-1/10" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full glass-panel text-xs text-cyan-accent mb-6 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-cyan-accent" />
          <span>Available for Frontend Roles & Internships</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-4">
          Hi, I am <span className="text-gradient">Akshay Vijay Tare</span>
        </h1>

        {/* Dynamic Typewriter text */}
        <div className="text-2xl sm:text-4xl font-semibold text-gray-300 min-h-[3rem] mb-6 font-mono">
          I am a <span className="text-cyan-accent border-r-2 border-cyan-accent pr-1 animate-pulse">{text}</span>
        </div>

        {/* Bio summary */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-400 mb-10 leading-relaxed">
          Dynamic IT graduate with a strong academic grounding, skilled in digital design, mobile game development, 
          and creative-technical projects. Graduated with a B.Sc. IT from Mumbai University. Creative problem-solver with talents in 
          sketching, visual storytelling, and innovative tech solutions.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-purple-accent to-cyan-accent text-white font-medium rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-lg shadow-cyan-accent/20 cursor-pointer"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="/Akshay-Vijay-Tare-Resume.pdf"
            download="Akshay-Vijay-Tare-Resume.pdf"
            className="w-full sm:w-auto px-8 py-3.5 glass-panel text-white font-medium rounded-xl hover:bg-white/5 transition-colors flex items-center justify-center gap-2 border border-white/10"
          >
            <Download className="w-4 h-4 text-cyan-accent" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Contact Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400 bg-white/5 px-6 py-4 rounded-2xl glass-panel max-w-3xl mx-auto">
          <a href="mailto:akshaytare971@gmail.com" className="flex items-center gap-2 hover:text-cyan-accent transition-colors">
            <Mail className="w-4 h-4 text-cyan-accent" />
            <span>akshaytare971@gmail.com</span>
          </a>
          <div className="hidden sm:block text-gray-600">|</div>
          <a href="tel:7678044654" className="flex items-center gap-2 hover:text-cyan-accent transition-colors">
            <Phone className="w-4 h-4 text-cyan-accent" />
            <span>7678044654</span>
          </a>
          <div className="hidden sm:block text-gray-600">|</div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-accent" />
            <span>Thane, Maharashtra</span>
          </div>
        </div>
      </div>
    </section>
  );
}
