import React, { useState } from 'react';
import { Award, ShieldCheck, Trophy, Star, Eye, ExternalLink, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, ACHIEVEMENTS } from '../../data/portfolioData';
import { Certification, Achievement } from '../../types/portfolio';
import { CertificateModal } from '../ui/CertificateModal';

export const AchievementsCertificationsSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<Certification | Achievement | null>(null);

  return (
    <section id="certifications" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Award className="w-3.5 h-3.5" /> HONORS & CERTIFICATIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Verified <span className="text-gradient-cyan">Certificates & Achievements</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            Formal technical certifications and milestone achievements with high-resolution click-to-preview credentials.
          </p>
        </div>

        {/* Certifications Gallery Grid */}
        <div className="mb-16">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center justify-between font-mono">
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" /> Technical Certifications
            </span>
            <span className="text-xs text-cyan-400/80 font-normal">Click card to preview original document</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelectedItem(cert)}
                className="glass-card p-6 rounded-3xl relative overflow-hidden group border border-white/10 hover:border-cyan-500/60 transition-all duration-300 cursor-pointer flex flex-col justify-between hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cert.badgeColor} p-[1.5px]`}>
                      <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center">
                        <Award className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                      <Eye className="w-3 h-3" /> Preview
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs font-mono text-purple-400 mb-4">{cert.issuer} • {cert.date}</p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {cert.skillsCovered.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-slate-950 text-slate-300 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>Verified Credential</span>
                  <span className="text-cyan-400 group-hover:underline">Click to view</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Cards */}
        <div>
          <h3 className="text-lg font-bold text-white mb-6 flex items-center justify-between font-mono">
            <span className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" /> Key Milestones & Recognition
            </span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach.id}
                onClick={() => setSelectedItem(ach)}
                className="glass-card p-6 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all duration-300 cursor-pointer group hover:-translate-y-1"
              >
                {ach.imageUrl && (
                  <div className="h-36 rounded-2xl overflow-hidden mb-4 border border-white/10 bg-slate-950">
                    <img
                      src={ach.imageUrl}
                      alt={ach.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                )}
                
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 text-[10px] font-mono rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    {ach.category}
                  </span>
                  <Star className="w-4 h-4 text-amber-400" />
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors mb-2">{ach.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{ach.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Lightbox Preview Modal */}
      <CertificateModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
};
