"use client";

import { useState } from "react";
import { FolderGit2, Gamepad2, Layers, Cpu, ArrowUpRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Social Media Dashboard",
      category: "web",
      description: "A comprehensive React-based analytics web app to track, search, and visualize real-time social media account performance metrics.",
      highlights: [
        "Interactive analytics charts using Recharts for engagement, follower count, and post metrics.",
        "PDF report generation with jsPDF & html2canvas for downloads.",
        "Custom tweet filtering system to analyze specific content categories.",
        "Dark / Light theme toggles and responsive styling using Tailwind CSS and ShadCN UI.",
      ],
      tags: ["React.js", "Tailwind CSS", "ShadCN UI", "Recharts", "jsPDF", "Git"],
      icon: FolderGit2,
      color: "from-blue-500/20 to-cyan-500/20 text-cyan-accent",
    },
    {
      title: "Save The Bunny",
      category: "mobile",
      description: "A fast-paced, endless arcade mobile game where players protect a bunny from falling spikes while scoring high.",
      highlights: [
        "Realistic physics engines, gravity modifiers, and touch-sensitive movement controls.",
        "Progressive difficulty curves that scale obstacles and speed over time to keep loops fresh.",
        "Appealing graphics, custom micro-animations, vibrant soundscapes, and audio controllers.",
        "Thorough device playtesting to optimize latency and FPS rates on older Android models.",
      ],
      tags: ["Android Studio", "Java", "Game Physics", "UI/UX Design", "Sound Design"],
      icon: Gamepad2,
      color: "from-purple-500/20 to-pink-500/20 text-purple-accent",
    },
    {
      title: "Farlight",
      category: "mobile",
      description: "An immersive, endless obstacle-avoidance mobile game guiding characters through procedurally growing hazards.",
      highlights: [
        "Built using Unity with optimized collision triggers and responsive gaming controls.",
        "Procedural generation algorithms that randomize levels for limitless replay value.",
        "Rich background environments, atmospheric audio design, and custom lighting filters.",
        "High score retention modules to foster active competition among player groups.",
      ],
      tags: ["Unity", "C#", "Procedural Generation", "Collision Detection", "Game Audio"],
      icon: Cpu,
      color: "from-indigo-500/20 to-purple-500/20 text-purple-accent",
    },
  ];

  const [filter, setFilter] = useState<"all" | "web" | "mobile">("all");

  const filteredProjects = projects.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-navy-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-accent to-cyan-accent mx-auto rounded-full" />
        </div>

        {/* Project Filters */}
        <div className="flex items-center justify-center gap-3 mb-12">
          {["all", "web", "mobile"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                filter === f
                  ? "bg-white/10 text-white border-white/20 shadow-md"
                  : "glass-panel text-gray-400 border-white/5 hover:text-white"
              }`}
            >
              {f === "all" ? "All Projects" : f === "web" ? "Web Apps" : "Mobile Games"}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="glass-panel rounded-2xl border border-white/5 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:border-cyan-accent/25 hover:-translate-y-2.5"
              >
                {/* Header card banner */}
                <div className="p-6 pb-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${project.color} w-fit`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] tracking-wider uppercase font-semibold font-mono text-cyan-accent bg-cyan-accent/10 px-2.5 py-1 rounded-full">
                      {project.category === "web" ? "Web Application" : "Mobile Game"}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-1 group-hover:text-cyan-accent transition-colors duration-300">
                    <span>{project.title}</span>
                  </h3>

                  <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Highlights List */}
                <div className="px-6 flex-grow">
                  <h4 className="text-xs uppercase font-mono tracking-wider text-gray-300 mb-2.5">Key Highlights</h4>
                  <ul className="space-y-2 mb-6 text-xs text-gray-400">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-cyan-accent mt-0.5">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer tags */}
                <div className="p-6 pt-4 bg-white/[0.01] border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono text-gray-300 bg-white/5 border border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
