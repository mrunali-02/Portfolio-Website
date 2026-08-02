import React, { useState, useEffect } from 'react';
import { FileDown, FolderGit2, Github, Linkedin, Mail, Sparkles, ArrowRight, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { NeuralHeroCanvas } from '../3d/NeuralHeroCanvas';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResumeModal }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect loop
  useEffect(() => {
    const currentRole = PERSONAL_INFO.typingRoles[roleIndex];
    const speed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        if (displayText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.typingRoles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* 3D Neural Particle Canvas Background */}
      <NeuralHeroCanvas />

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Professional Portrait Avatar */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 opacity-70 blur-md group-hover:opacity-100 transition duration-500 animate-pulse-slow"></div>
          <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-cyan-400/80 shadow-[0_0_30px_rgba(0,243,255,0.4)] bg-slate-950">
            <img
              src={PERSONAL_INFO.profileImage}
              alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-xl mb-6 shadow-[0_0_20px_rgba(0,243,255,0.2)] animate-pulse-slow">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-mono text-cyan-300">
            Open to Software Engineering & AI Internships
          </span>
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
        </div>

        {/* Primary Name Header */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4">
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(0,243,255,0.4)]">
            Mrunali Sonje
          </span>
        </h1>

        {/* Dynamic Typing Subtitle */}
        <div className="h-12 flex items-center justify-center mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950/60 border border-white/10 backdrop-blur-md">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-base sm:text-xl font-bold bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
              {displayText}
            </span>
            <span className="w-2 h-5 bg-cyan-400 animate-pulse inline-block" />
          </div>
        </div>

        {/* Professional Intro Blockquote */}
        <div className="max-w-2xl mx-auto mb-10 text-slate-300 text-sm sm:text-base leading-relaxed bg-slate-950/40 p-6 rounded-3xl border border-white/10 backdrop-blur-md shadow-2xl relative">
          <div className="absolute -top-3 left-6 px-2 bg-slate-950 text-[10px] font-mono text-cyan-400 border border-cyan-500/30 rounded">
            PROFESSIONAL STATEMENT
          </div>
          <p className="italic">
            "{PERSONAL_INFO.bio}"
          </p>
        </div>

        {/* CTAs Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          {/* Download Resume */}
          <button
            onClick={onOpenResumeModal}
            className="flex items-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 rounded-2xl shadow-[0_0_25px_rgba(0,243,255,0.4)] hover:shadow-[0_0_35px_rgba(0,243,255,0.7)] transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
          >
            <FileDown className="w-4 h-4 animate-bounce" />
            <span>Download Resume</span>
          </button>

          {/* View Projects */}
          <a
            href="#projects"
            className="flex items-center gap-2.5 px-6 py-3 text-xs sm:text-sm font-bold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/50 rounded-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
            <span>View Projects</span>
          </a>

          {/* GitHub */}
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 text-slate-300 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-white/10 hover:border-purple-500/50 rounded-2xl transition-all duration-300 transform hover:-translate-y-1"
            title="GitHub Profile"
          >
            <Github className="w-5 h-5 text-purple-400" />
          </a>

          {/* LinkedIn */}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 text-slate-300 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-white/10 hover:border-blue-500/50 rounded-2xl transition-all duration-300 transform hover:-translate-y-1"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5 text-blue-400" />
          </a>

          {/* Contact Me */}
          <a
            href="#contact"
            className="flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-cyan-300 bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-500/40 rounded-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </a>
        </div>

        {/* Quick Quick Specs Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full max-w-3xl font-mono text-xs">
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/5 backdrop-blur-md">
            <span className="text-slate-400 block text-[10px]">CGPA</span>
            <span className="text-cyan-400 font-bold text-sm">8.64 / 10.0</span>
          </div>
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/5 backdrop-blur-md">
            <span className="text-slate-400 block text-[10px]">DEGREE</span>
            <span className="text-purple-400 font-bold text-sm">B.E. IT (DMCE)</span>
          </div>
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/5 backdrop-blur-md">
            <span className="text-slate-400 block text-[10px]">INTERNSHIPS</span>
            <span className="text-emerald-400 font-bold text-sm">2 Completed</span>
          </div>
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/5 backdrop-blur-md">
            <span className="text-slate-400 block text-[10px]">ML PROJECTS</span>
            <span className="text-pink-400 font-bold text-sm">AyurInsight + 7</span>
          </div>
        </div>

      </div>
    </section>
  );
};
