import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface FooterProps {
  onOpenResumeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResumeModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-slate-950 border-t border-white/10 pt-16 pb-24 md:pb-16 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Logo */}
          <div className="space-y-3">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-purple-600 p-[1.5px]">
                <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center font-mono font-bold text-cyan-400">
                  MS
                </div>
              </div>
              <span className="font-bold text-base text-white">Mrunali Sonje</span>
            </a>
            <p className="text-slate-400 text-xs leading-relaxed">
              Information Technology Student & Full Stack AI Developer crafting scalable solutions.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-mono font-bold text-white uppercase text-[11px] tracking-wider mb-3">Quick Links</h4>
            <ul className="space-y-2 font-mono">
              <li><a href="#about" className="hover:text-cyan-400">About Me</a></li>
              <li><a href="#vision" className="hover:text-cyan-400">My Vision</a></li>
              <li><a href="#skills" className="hover:text-cyan-400">Technical Skills</a></li>
              <li><a href="#experience" className="hover:text-cyan-400">Work Experience</a></li>
            </ul>
          </div>

          {/* Col 3: Projects & Work */}
          <div>
            <h4 className="font-mono font-bold text-white uppercase text-[11px] tracking-wider mb-3">Top Projects</h4>
            <ul className="space-y-2 font-mono">
              <li><a href="#projects" className="hover:text-cyan-400">AyurInsight ML</a></li>
              <li><a href="#projects" className="hover:text-cyan-400">LokSetu Grievance</a></li>
              <li><a href="#projects" className="hover:text-cyan-400">Retail BI Dashboard</a></li>
              <li><a href="#projects" className="hover:text-cyan-400">HR Management System</a></li>
            </ul>
          </div>

          {/* Col 4: Social & Actions */}
          <div className="space-y-3">
            <h4 className="font-mono font-bold text-white uppercase text-[11px] tracking-wider">Connect</h4>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-all"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-300 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <button
              onClick={onOpenResumeModal}
              className="text-xs font-mono text-cyan-400 hover:underline block pt-1"
            >
              📄 Download Resume PDF
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono">
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 fill-pink-500 text-pink-500 animate-pulse" /> by{' '}
            <span className="text-white font-bold">{PERSONAL_INFO.name}</span>
          </p>
          
          <div className="flex items-center gap-4">
            <span>Datta Meghe College of Engineering (8.64 CGPA)</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-900 hover:bg-cyan-950 border border-white/10 text-slate-300 hover:text-cyan-400 transition-colors"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
