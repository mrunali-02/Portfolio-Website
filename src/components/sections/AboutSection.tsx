import React from 'react';
import { User, GraduationCap, Award, BookOpen, Sparkles, School, Trophy, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <User className="w-3.5 h-3.5" /> ABOUT ME
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Background & <span className="text-gradient-cyan">Academic Excellence</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            A passionate engineer dedicated to building scalable software solutions and intelligent AI systems.
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Glass Profile Bio Card */}
          <div className="lg:col-span-5 glass-card p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden group">
            {/* Background Ambient Glow */}
            <div className="absolute -top-24 -right-24 w-60 h-60 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none group-hover:bg-cyan-500/20 transition-all" />

            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 p-[2px] shadow-[0_0_25px_rgba(0,243,255,0.4)] overflow-hidden">
                    <div className="w-full h-full rounded-[14px] bg-slate-950 overflow-hidden">
                      <img
                        src={PERSONAL_INFO.profileImage}
                        alt={PERSONAL_INFO.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                  CGPA 8.64
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">{PERSONAL_INFO.name}</h3>
              <p className="text-xs font-mono text-cyan-400 mb-6">{PERSONAL_INFO.degree}</p>

              <div className="space-y-4 text-sm text-slate-300 leading-relaxed font-sans">
                <p>
                  I am an Information Technology student passionate about Full Stack Development, Artificial Intelligence, Machine Learning, Data Analytics, and Software Engineering.
                </p>
                <p>
                  I enjoy designing intelligent applications, learning emerging technologies, solving real-world problems, and continuously improving my technical skills through projects, internships, hackathons, and competitive learning.
                </p>
              </div>
            </div>

            {/* Bottom Quick Badges */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <span className="text-slate-400 block text-[10px]">LOCATION</span>
                <span className="text-slate-200 font-semibold">{PERSONAL_INFO.location}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <span className="text-slate-400 block text-[10px]">SPECIALIZATION</span>
                <span className="text-purple-400 font-semibold">Full Stack & AI</span>
              </div>
            </div>
          </div>

          {/* Right Column: Education Timeline Cards */}
          <div className="lg:col-span-7 space-y-6 flex flex-col justify-between">
            
            {/* College Card */}
            <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden border-l-4 border-l-cyan-400">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white">Bachelor of Engineering (B.E.)</h4>
                    <p className="text-xs font-mono text-cyan-300">Information Technology</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
                    2023 – 2027
                  </span>
                </div>
              </div>

              <p className="text-sm font-semibold text-slate-200 mb-2">
                Datta Meghe College of Engineering (DMCE), Mumbai University
              </p>

              {/* CGPA Glow Box */}
              <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-purple-950/30 to-slate-950 border border-cyan-500/30 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                    Academic Standing
                  </span>
                  <span className="text-xs text-slate-300">Consistently maintained top percentile in IT Department</span>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text">
                    8.64
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 block">CGPA</span>
                </div>
              </div>
            </div>

            {/* Schooling Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* HSC Card */}
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-purple-500">
                <div className="flex items-center justify-between mb-3">
                  <School className="w-5 h-5 text-purple-400" />
                  <span className="text-xs font-mono text-slate-400">2021 – 2023</span>
                </div>
                <h4 className="text-base font-bold text-white mb-1">Higher Secondary (HSC)</h4>
                <p className="text-xs text-purple-300 font-medium mb-3">B. K. Birla College</p>
                <div className="text-xs text-slate-400 leading-relaxed">
                  Specialized in Science & Mathematics with distinction. Built early programming fundamentals.
                </div>
              </div>

              {/* SSC Card */}
              <div className="glass-card p-6 rounded-3xl border-l-4 border-l-pink-500">
                <div className="flex items-center justify-between mb-3">
                  <Trophy className="w-5 h-5 text-pink-400" />
                  <span className="text-xs font-mono text-slate-400">2021</span>
                </div>
                <h4 className="text-base font-bold text-white mb-1">Secondary School (SSC)</h4>
                <p className="text-xs text-pink-300 font-medium mb-3">Sri Vani Vidyashala High School</p>
                <div className="text-xs text-slate-400 leading-relaxed">
                  Passed with Distinction. Awarded academic excellence for top performance.
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
