"use client";

import { useState } from "react";
import { Code, Layout, Database, Wrench, Heart } from "lucide-react";

type SkillCategory = "languages" | "frameworks" | "databases" | "tools" | "soft";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("languages");

  const categories = [
    { id: "languages" as const, label: "Languages", icon: Code },
    { id: "frameworks" as const, label: "Frameworks & Libs", icon: Layout },
    { id: "databases" as const, label: "Databases", icon: Database },
    { id: "tools" as const, label: "Tools & Design", icon: Wrench },
    { id: "soft" as const, label: "Soft Skills", icon: Heart },
  ];

  const skillsData: Record<SkillCategory, { name: string; level: number }[]> = {
    languages: [
      { name: "JavaScript", level: 90 },
      { name: "HTML & CSS", level: 95 },
      { name: "Python", level: 80 },
      { name: "Java", level: 75 },
      { name: "C / C++", level: 70 },
    ],
    frameworks: [
      { name: "React / React Native", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "Tailwind CSS", level: 95 },
      { name: "GSAP", level: 75 },
      { name: "TypeScript", level: 82 },
      { name: "Node.js & Express", level: 80 },
      { name: "NestJS", level: 70 },
      { name: "Angular", level: 65 },
      { name: "Drizzle ORM", level: 75 },
      { name: "Bootstrap & jQuery", level: 85 },
    ],
    databases: [
      { name: "MongoDB", level: 85 },
      { name: "MySQL", level: 80 },
      { name: "PostgreSQL", level: 78 },
    ],
    tools: [
      { name: "Figma", level: 90 },
      { name: "Canva", level: 95 },
      { name: "Git & GitHub", level: 88 },
      { name: "VS Code", level: 90 },
      { name: "Postman", level: 82 },
      { name: "Trae AI & Windsurf", level: 85 },
      { name: "Vercel & Netlify", level: 85 },
    ],
    soft: [
      { name: "Creativity & Innovation", level: 95 },
      { name: "Adaptive Learning", level: 90 },
      { name: "Excellent Communication", level: 88 },
    ],
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-navy-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Skills & <span className="text-gradient">Abilities</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-accent to-cyan-accent mx-auto rounded-full" />
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium tracking-wide transition-all duration-300 border ${
                  isActive
                    ? "bg-gradient-to-r from-purple-accent to-cyan-accent text-white border-transparent shadow-lg shadow-cyan-accent/15"
                    : "glass-panel text-gray-400 hover:text-white border-white/5"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {skillsData[activeCategory].map((skill, index) => (
            <div
              key={index}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-cyan-accent/25 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-base font-semibold text-white font-mono">{skill.name}</span>
                <span className="text-xs font-semibold text-cyan-accent font-mono">{skill.level}%</span>
              </div>
              
              {/* Progress Bar Container */}
              <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-gradient-to-r from-purple-accent to-cyan-accent h-full rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
