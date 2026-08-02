import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle2, ChevronRight, Sparkles, Building2 } from 'lucide-react';
import { INTERNSHIPS } from '../../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Briefcase className="w-3.5 h-3.5" /> WORK EXPERIENCE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Internships & <span className="text-gradient-purple">Professional Roles</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            Hands-on experience engineering production full-stack systems and cloud database integrations.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto space-y-8">
          
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-transparent -translate-x-1/2 hidden sm:block" />

          {INTERNSHIPS.map((internship, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={internship.id}
                className={`relative flex flex-col sm:flex-row items-center gap-6 ${
                  isEven ? 'sm:flex-row-reverse' : ''
                }`}
              >
                {/* Central Timeline Point Icon */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(0,243,255,0.4)] z-20 hidden sm:flex items-center justify-center">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                    <Building2 className="w-4 h-4 text-cyan-400" />
                  </div>
                </div>

                {/* Internship Glass Card */}
                <div className="w-full sm:w-[calc(50%-2.5rem)] glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden group border border-white/10 hover:border-cyan-500/40">
                  
                  {/* Badge */}
                  {internship.badge && (
                    <span className="absolute top-4 right-4 px-3 py-1 text-[10px] font-mono rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                      {internship.badge}
                    </span>
                  )}

                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {internship.role}
                    </h3>
                    <p className="text-sm font-semibold text-purple-400 flex items-center gap-1.5 mt-0.5">
                      {internship.company}
                    </p>
                  </div>

                  {/* Meta Information */}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mb-6 pb-4 border-b border-white/10">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {internship.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" />
                      {internship.location}
                    </span>
                  </div>

                  {/* Responsibilities List */}
                  <div className="space-y-2 mb-6">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider block">
                      Key Deliverables:
                    </span>
                    {internship.responsibilities.map((resp, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                        <ChevronRight className="w-3.5 h-3.5 text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies Used */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {internship.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-lg bg-slate-950 text-slate-300 border border-white/10"
                      >
                        {tech}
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
};
