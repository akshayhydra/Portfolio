"use client";

import { Calendar, Briefcase, ChevronRight } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Frontend Developer / Graphic Designer",
      company: "ComeToBeCoaching",
      period: "Jan 2025 – Jul 2025",
      description: [
        "Built and maintained a responsive, scalable coaching services website for a professional ICF coaching brand using Next.js, React.js, and Tailwind CSS.",
        "Executed responsive landing pages for ICF Coaching (ACC/PCC), Leadership Coaching, and Career Coaching with interactive navigation and modal contact forms.",
        "Programmed custom interactive components (e.g., service cards, testimonial sliders, call-to-action banners) with reusable architecture.",
        "Collaborated closely with the coaching leadership team to tailor the UX specifically for corporate sponsors and individual clients.",
      ],
      tags: ["Next.js", "React.js", "Tailwind CSS", "UI/UX Design", "Figma", "Canva"],
    },
  ];

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-accent to-cyan-accent mx-auto rounded-full" />
        </div>

        {/* Timeline Grid */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass-panel p-8 rounded-2xl border border-white/5 relative timeline-item glass-panel-hover"
            >
              {/* Top Row */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-cyan-accent" />
                    <span>{exp.role}</span>
                  </h3>
                  <p className="text-sm text-cyan-accent font-medium mt-1">{exp.company}</p>
                </div>
                
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-xs text-gray-300 w-fit">
                  <Calendar className="w-3.5 h-3.5 text-purple-accent" />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Bullet Points */}
              <ul className="space-y-3 mb-6 text-sm sm:text-base text-gray-300">
                {exp.description.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <ChevronRight className="w-4.5 h-4.5 text-cyan-accent flex-shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2.5 pt-4 border-t border-white/5">
                {exp.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md bg-white/5 border border-white/5 text-xs text-cyan-accent font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
