"use client";

import { GraduationCap, Award, Heart, Briefcase, MapPin, Calendar, Trophy, Image } from "lucide-react";

export default function Achievements() {
  const education = [
    {
      degree: "B.Sc. Information Technology",
      institution: "Sahyog College (Mumbai University)",
      location: "Thane, India",
      period: "2022 – 2025",
      note: "Strong academic grounding, focused on software development, digital design, and systems analysis.",
    },
    {
      degree: "Higher Secondary Certificate (HSC) - Science",
      institution: "Saraswati College",
      location: "Thane, India",
      period: "2020 – 2022",
      note: "Science stream (12th Grade) focusing on Mathematics, Physics, and IT concepts.",
    },
  ];

  const volunteer = [
    {
      role: "Graphic Designer",
      period: "Feb 2024 – Feb 2025",
      highlights: [
        "Created custom posters, banners, and digital media assets for college fests, workshops, and awareness campaigns, boosting student engagement by 30%.",
        "Collaborated with event organizers to conceptualize themes aligned with college branding.",
        "Delivered visually compelling designs under tight deadlines using Adobe Photoshop, Illustrator, and Canva.",
        "Ensured graphic design consistency across print and digital platforms, enhancing overall appeal.",
      ],
    },
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-navy-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side: Education & Volunteer */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Education Sub-section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2.5 font-mono">
                <GraduationCap className="w-6 h-6 text-cyan-accent" />
                <span>Education</span>
              </h3>
              
              <div className="space-y-6 border-l border-white/5 pl-4 ml-3">
                {education.map((edu, idx) => (
                  <div key={idx} className="relative group timeline-item">
                    <div className="absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full bg-navy-950 border-2 border-cyan-accent shadow-sm group-hover:bg-cyan-accent transition-colors duration-300" />
                    <h4 className="text-lg font-bold text-white group-hover:text-cyan-accent transition-colors duration-200">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-gray-300 font-medium mt-0.5">{edu.institution}</p>
                    
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400 mt-2 font-mono">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-purple-accent" />
                        {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-accent" />
                        {edu.location}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                      {edu.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteer Experience Sub-section */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2.5 font-mono">
                <Heart className="w-6 h-6 text-purple-accent" />
                <span>Volunteer Work</span>
              </h3>
              
              {volunteer.map((vol, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-white/5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{vol.role}</h4>
                      <p className="text-xs text-purple-accent font-medium font-mono mt-0.5">College Festivals & Campaigns</p>
                    </div>
                    <span className="inline-flex items-center gap-1 bg-white/5 px-3 py-1 rounded-full text-xs text-gray-300 font-mono w-fit border border-white/5">
                      <Calendar className="w-3 h-3 text-cyan-accent" />
                      {vol.period}
                    </span>
                  </div>
                  
                  <ul className="space-y-2 text-sm text-gray-400">
                    {vol.highlights.map((bullet, bulletIdx) => (
                      <li key={bulletIdx} className="flex items-start gap-2">
                        <span className="text-purple-accent mt-0.5">•</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>

          {/* Right Side: Featured Awards Card */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2.5 font-mono">
              <Trophy className="w-6 h-6 text-cyan-accent" />
              <span>Honors & Awards</span>
            </h3>

            <div className="glass-panel p-8 rounded-2xl border border-white/5 text-center relative overflow-hidden group hover:border-cyan-accent/20 transition-all duration-300 flex flex-col justify-center min-h-[400px]">
              {/* Background gradient bubble */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-accent/5 to-purple-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="p-4 rounded-full bg-cyan-accent/10 border border-cyan-accent/20 w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Trophy className="w-10 h-10 text-cyan-accent" />
              </div>
              
              <span className="text-[10px] tracking-wider uppercase font-semibold font-mono text-cyan-accent bg-cyan-accent/10 px-3 py-1 rounded-full w-fit mx-auto mb-4">
                Intercollege Level
              </span>

              <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-wide">
                WINNER - UI/UX DESIGN COMPETITION
              </h4>
              
              <p className="text-sm text-cyan-accent font-semibold mb-6 font-mono">
                Vidyalankar School of Information Technology
              </p>

              <div className="w-12 h-0.5 bg-white/10 mx-auto mb-6" />

              <p className="text-sm text-gray-400 leading-relaxed max-w-sm mx-auto">
                Designed and developed an engaging, kid-friendly <strong className="text-white font-medium">Playzone Website</strong>. 
                Focused on bright color psychology, wireframing, prototyping, and layout navigation models. 
                Optimized visual layouts using modern graphic design structures and Figma assets.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
