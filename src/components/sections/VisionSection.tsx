import React from 'react';
import { Lightbulb, Rocket, Globe, Brain, Sparkles, Shield, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const VisionSection: React.FC = () => {
  const visionPillars = [
    {
      icon: Brain,
      title: 'AI-Powered Innovation',
      desc: 'Building intelligent applications that seamlessly assist human workflow and solve complex real-world challenges.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Globe,
      title: 'Scalable Cloud Architecture',
      desc: 'Designing resilient, distributed web systems capable of handling millions of requests with low latency.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Rocket,
      title: 'Continuous Excellence',
      desc: 'Adapting to emerging software paradigms and contributing to impactful products that change lives.',
      color: 'from-amber-400 to-orange-500',
    },
  ];

  return (
    <section id="vision" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Futuristic Glass Container */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl relative overflow-hidden border border-cyan-500/30 shadow-[0_0_50px_rgba(0,243,255,0.15)]">
          
          {/* Background Ambient Aurora Effect */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-br from-cyan-500/10 via-purple-600/10 to-transparent blur-3xl pointer-events-none animate-aurora" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-300 text-xs font-mono mb-6 shadow-md">
              <Lightbulb className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>CAREER VISION & MISSION</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              My <span className="text-gradient-purple">Vision & Ambition</span>
            </h2>

            {/* Main Vision Quote Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-950/70 border border-white/10 backdrop-blur-xl shadow-2xl mb-10 text-slate-200 text-sm sm:text-lg leading-relaxed font-sans font-medium italic">
              "{PERSONAL_INFO.vision}"
            </div>

            {/* 3 Vision Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {visionPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-slate-950/50 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${pillar.color} p-[1.5px] mb-4`}>
                      <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center text-white">
                        <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">{pillar.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-sans">{pillar.desc}</p>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
