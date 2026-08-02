import React from 'react';
import { Home, User, Lightbulb, Code2, Briefcase, FolderGit2, Github, Linkedin, Mail, MessageSquare } from 'lucide-react';

interface FloatingDockProps {
  onOpenAIChat: () => void;
}

export const FloatingDock: React.FC<FloatingDockProps> = ({ onOpenAIChat }) => {
  const dockItems = [
    { label: 'Home', icon: Home, href: '#' },
    { label: 'About', icon: User, href: '#about' },
    { label: 'Vision', icon: Lightbulb, href: '#vision' },
    { label: 'Skills', icon: Code2, href: '#skills' },
    { label: 'Experience', icon: Briefcase, href: '#experience' },
    { label: 'Projects', icon: FolderGit2, href: '#projects' },
    { label: 'GitHub', icon: Github, href: '#github', external: true },
    { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/mrunali-sonje-a16202288/', external: true },
    { label: 'Contact', icon: Mail, href: '#contact' },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-950/80 backdrop-blur-2xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.6)] group hover:border-cyan-500/40 transition-all duration-300">
      {dockItems.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            className="relative p-2.5 rounded-full text-slate-400 hover:text-cyan-300 hover:bg-white/10 hover:scale-125 transition-all duration-300 group/icon"
          >
            <Icon className="w-4 h-4" />
            <span className="absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 px-2 py-1 text-[10px] font-mono text-cyan-300 bg-slate-900 border border-cyan-500/30 rounded-md whitespace-nowrap pointer-events-none shadow-lg">
              {item.label}
            </span>
          </a>
        );
      })}

      <div className="w-[1px] h-6 bg-white/10 my-auto mx-1" />

      {/* AI Assistant Chat Trigger */}
      <button
        onClick={onOpenAIChat}
        className="relative p-2.5 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-600 text-white hover:scale-125 transition-all duration-300 shadow-[0_0_15px_rgba(0,243,255,0.4)] group/ai"
      >
        <MessageSquare className="w-4 h-4 animate-pulse" />
        <span className="absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover/ai:opacity-100 transition-opacity duration-200 px-2 py-1 text-[10px] font-mono text-purple-300 bg-slate-900 border border-purple-500/30 rounded-md whitespace-nowrap pointer-events-none shadow-lg">
          Ask Mrunali AI
        </span>
      </button>
    </div>
  );
};
