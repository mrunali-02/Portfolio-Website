import React from 'react';
import { FolderGit2, GraduationCap, GitCommit, BrainCircuit, Cpu, Briefcase } from 'lucide-react';
import { STATS } from '../../data/portfolioData';

export const StatsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'FolderGit2': return FolderGit2;
      case 'GraduationCap': return GraduationCap;
      case 'GitCommit': return GitCommit;
      case 'BrainCircuit': return BrainCircuit;
      case 'Cpu': return Cpu;
      case 'Briefcase': return Briefcase;
      default: return FolderGit2;
    }
  };

  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat) => {
            const Icon = getIcon(stat.icon);
            return (
              <div
                key={stat.label}
                className="glass-card p-5 rounded-3xl text-center flex flex-col items-center justify-center border border-white/10 hover:border-cyan-500/50 transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-transparent bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text font-mono">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-xs font-bold text-slate-200 mt-1">{stat.label}</div>
                <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{stat.description}</div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
