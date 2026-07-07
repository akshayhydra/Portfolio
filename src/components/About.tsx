"use client";

import { Award, Briefcase, BookOpen, PenTool, CheckCircle } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Frontend Experience", value: "6 Months", icon: Briefcase, color: "text-cyan-accent" },
    { label: "Projects Completed", value: "3+", icon: BookOpen, color: "text-purple-accent" },
    { label: "Design Tools Mastered", value: "5+", icon: PenTool, color: "text-cyan-accent" },
    { label: "Awards & Honors", value: "1 Winner", icon: Award, color: "text-purple-accent" },
  ];

  const coreStrengths = [
    "Sketching & Visual Storytelling",
    "Creative Problem Solving",
    "Adaptive & Fast Learning",
    "Interface Prototyping & Wireframing",
    "Game Design Mechanics & Physics",
    "Digital Design Assets Creation",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-navy-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            About <span className="text-gradient">Myself</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-accent to-cyan-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Stats & Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-6">
              <h3 className="text-2xl font-bold text-white font-mono">akshay_tare.json</h3>
              
              <div className="space-y-4 text-sm text-gray-300 font-mono">
                <p><span className="text-purple-accent">"name"</span>: "Akshay Vijay Tare",</p>
                <p><span className="text-purple-accent">"role"</span>: "Frontend Dev / Designer",</p>
                <p><span className="text-purple-accent">"education"</span>: "B.Sc. Information Technology",</p>
                <p><span className="text-purple-accent">"university"</span>: "Mumbai University",</p>
                <p><span className="text-purple-accent">"location"</span>: "Thane, India",</p>
                <p><span className="text-purple-accent">"hobbies"</span>: ["Sketching", "Visual Storytelling", "Gaming"]</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="glass-panel p-5 rounded-2xl border border-white/5 text-center">
                    <Icon className={`w-8 h-8 mx-auto mb-2.5 ${stat.color}`} />
                    <p className="text-2xl font-extrabold text-white">{stat.value}</p>
                    <p className="text-xs text-gray-400 mt-1">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Bio Details & Strengths */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-6 text-gray-300 leading-relaxed text-base">
              <p>
                I am a passionate <strong className="text-white font-medium">B.Sc. IT</strong> graduate from Sahyog College 
                who loves bridging the gap between design and functionality. By mixing technical frontend programming with creative 
                visual design skills, I craft websites and games that are both highly performant and visually stunning.
              </p>
              <p>
                My journey includes building a complete professional coaching platform, designing mobile games, and winning 
                intercollegiate UI/UX design competitions. Whether sketching out wireframes or writing custom interactive React 
                components, I always strive for precision, beauty, and great UX.
              </p>
            </div>

            {/* Core Competencies */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white tracking-wider uppercase font-mono">Core Strengths</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {coreStrengths.map((strength, i) => (
                  <div key={i} className="flex items-center space-x-3 text-sm text-gray-300">
                    <CheckCircle className="w-5 h-5 text-cyan-accent flex-shrink-0" />
                    <span>{strength}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
