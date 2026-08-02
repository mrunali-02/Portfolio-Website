import React, { useState, useEffect } from 'react';
import { Search, FolderGit2, Code, Briefcase, GraduationCap, Github, Linkedin, Mail, FileDown, X, Sparkles, Command } from 'lucide-react';
import { PROJECTS, SKILL_CATEGORIES, INTERNSHIPS, PERSONAL_INFO } from '../../data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open palette
          const btn = document.getElementById('cmd-palette-trigger');
          if (btn) btn.click();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = PROJECTS.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()) ||
    p.tags.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  const navigationActions = [
    { label: 'View Projects', href: '#projects', icon: FolderGit2 },
    { label: 'Explore Skills', href: '#skills', icon: Code },
    { label: 'Work Experience', href: '#experience', icon: Briefcase },
    { label: 'Education & CGPA', href: '#education', icon: GraduationCap },
    { label: 'Contact Mrunali', href: '#contact', icon: Mail },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div
        className="w-full max-w-2xl bg-slate-900/95 border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,243,255,0.2)] overflow-hidden flex flex-col backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-white/10 gap-3">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            placeholder="Search projects, skills, roles, links... (or type 'AyurInsight')"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent border-none text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-0 font-sans"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[380px] overflow-y-auto p-3 space-y-4">
          {/* Direct Actions */}
          <div>
            <span className="text-[10px] font-mono text-cyan-400 tracking-wider uppercase px-3">
              Quick Actions
            </span>
            <div className="mt-1 space-y-1">
              <button
                onClick={() => {
                  onClose();
                  onOpenResumeModal();
                }}
                className="w-full flex items-center justify-between px-3 py-2 text-xs text-slate-200 hover:bg-cyan-500/10 hover:text-cyan-300 rounded-lg group transition-colors"
              >
                <div className="flex items-center gap-2">
                  <FileDown className="w-4 h-4 text-cyan-400" />
                  <span>Download / View Resume PDF</span>
                </div>
                <span className="text-[10px] font-mono text-slate-500 group-hover:text-cyan-400">PDF</span>
              </button>

              {navigationActions.map((act) => {
                const Icon = act.icon;
                return (
                  <a
                    key={act.label}
                    href={act.href}
                    onClick={onClose}
                    className="flex items-center justify-between px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 rounded-lg group transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="w-4 h-4 text-purple-400" />
                      <span>{act.label}</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">Jump to section</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Filtered Projects */}
          <div>
            <span className="text-[10px] font-mono text-purple-400 tracking-wider uppercase px-3">
              Projects ({filteredProjects.length})
            </span>
            <div className="mt-1 space-y-1">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    onClose();
                    onSelectProject(project.id);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 hover:text-cyan-300 rounded-lg group transition-colors text-left"
                >
                  <div>
                    <div className="font-semibold text-slate-100 group-hover:text-cyan-300">
                      {project.title}
                    </div>
                    <div className="text-[11px] text-slate-400 line-clamp-1">
                      {project.subtitle}
                    </div>
                  </div>
                  <span className="px-2 py-0.5 text-[9px] font-mono rounded bg-slate-800 text-cyan-400 border border-slate-700">
                    {project.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950/60 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
          <span>Press <kbd className="px-1 py-0.5 rounded bg-slate-800 text-slate-300">ESC</kbd> to exit</span>
          <span className="flex items-center gap-1 text-cyan-400">
            <Sparkles className="w-3 h-3" /> Mrunali Sonje Portfolio
          </span>
        </div>
      </div>
    </div>
  );
};
