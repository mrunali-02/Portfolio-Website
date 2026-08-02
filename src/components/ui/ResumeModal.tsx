import React from 'react';
import { X, FileDown, CheckCircle2, Award, Briefcase, GraduationCap, Code } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    if (PERSONAL_INFO.resumeUrl) {
      const link = document.createElement('a');
      link.href = PERSONAL_INFO.resumeUrl;
      link.download = 'Mrunali_Sonje_Resume.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      window.print();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xl animate-fadeIn">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-slate-900/95 border border-cyan-500/30 rounded-3xl shadow-[0_0_80px_rgba(0,243,255,0.25)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-white/10 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
              <FileDown className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">Mrunali Sonje - Official Resume</h2>
              <p className="text-xs text-slate-400 font-mono">B.E. Information Technology • CGPA 8.64</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Resume Preview Sheet */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 font-sans text-slate-200">
          {/* Top Header Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-purple-950/30 border border-white/10 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <h1 className="text-2xl font-extrabold text-white">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-semibold text-cyan-400">{PERSONAL_INFO.title}</p>
              <p className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.location} • {PERSONAL_INFO.email}</p>
            </div>
            <div className="flex flex-col items-start sm:items-end justify-center text-xs font-mono text-cyan-300">
              <span>CGPA: 8.64 / 10.0</span>
              <span>Graduation: 2023 - 2027</span>
            </div>
          </div>

          {/* Highlights Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h3>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 space-y-1 text-xs">
              <div className="font-bold text-slate-100">Datta Meghe College of Engineering (DMCE), Mumbai University</div>
              <div className="text-cyan-300">Bachelor of Engineering in Information Technology (2023–2027)</div>
              <div className="text-slate-400">Current Cumulative Performance Index: 8.64 CGPA</div>
            </div>
          </div>

          {/* Internships Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold text-purple-400 uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Internship Experience
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <div className="font-bold text-slate-100">Full Stack Development Intern</div>
                <div className="text-cyan-400 font-mono text-[11px]">Vivekanand Technologies (Dec 2025)</div>
                <div className="text-slate-400 mt-1">Built HR Management System, REST APIs, React interfaces & MySQL integration.</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                <div className="font-bold text-slate-100">MERN Stack Developer Intern</div>
                <div className="text-purple-400 font-mono text-[11px]">Mernix Consulting (July - Aug 2025)</div>
                <div className="text-slate-400 mt-1">Engineered MERN stack web apps, REST API design, and MongoDB schemas.</div>
              </div>
            </div>
          </div>

          {/* Technical Core */}
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
              <Code className="w-4 h-4" /> Technical Skills
            </h3>
            <div className="p-4 rounded-xl bg-slate-950/60 border border-white/5 text-xs space-y-1.5 font-mono">
              <div><span className="text-cyan-400">Languages:</span> Python, JavaScript, TypeScript, Java, SQL</div>
              <div><span className="text-purple-400">Full Stack:</span> React.js, Node.js, Express.js, Flask, Django, Tailwind CSS, MySQL, MongoDB</div>
              <div><span className="text-amber-400">AI / ML:</span> Scikit-Learn, Pandas, NumPy, Streamlit, Classification, Clustering, NLP</div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-950 border-t border-white/10 flex items-center justify-between">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline">PDF Document Format • Verified Profile</span>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 rounded-xl shadow-[0_0_20px_rgba(0,243,255,0.4)] transition-all"
            >
              <FileDown className="w-4 h-4" /> Download / Print Resume PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
