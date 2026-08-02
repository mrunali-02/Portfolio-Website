import React, { useState, useEffect, useRef } from 'react';
import { Code, Layout, Server, Database, Brain, Wrench, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { TechOrbit } from '../3d/TechOrbit';

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].title);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Icon Map
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code': return Code;
      case 'Layout': return Layout;
      case 'Server': return Server;
      case 'Database': return Database;
      case 'Brain': return Brain;
      case 'Wrench': return Wrench;
      case 'Cpu': return Cpu;
      default: return Code;
    }
  };

  // Render Interactive Canvas Radar Chart for Technical Stack
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    canvas.width = size;
    canvas.height = size;
    const center = size / 2;
    const radius = size * 0.38;

    const radarSkills = [
      { label: 'Full Stack', value: 0.92 },
      { label: 'Python & ML', value: 0.94 },
      { label: 'React / UI', value: 0.95 },
      { label: 'Databases', value: 0.88 },
      { label: 'Node & APIs', value: 0.89 },
      { label: 'Algorithms', value: 0.86 },
    ];

    const numAxes = radarSkills.length;
    const angleStep = (Math.PI * 2) / numAxes;

    ctx.clearRect(0, 0, size, size);

    // Draw background concentric grid polygons
    const gridLevels = 4;
    for (let level = 1; level <= gridLevels; level++) {
      const levelRadius = (radius / gridLevels) * level;
      ctx.beginPath();
      for (let i = 0; i < numAxes; i++) {
        const angle = i * angleStep - Math.PI / 2;
        const x = center + Math.cos(angle) * levelRadius;
        const y = center + Math.sin(angle) * levelRadius;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = 'rgba(0, 243, 255, 0.15)';
      ctx.stroke();
    }

    // Draw Radar Axes lines
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const x = center + Math.cos(angle) * radius;
      const y = center + Math.sin(angle) * radius;
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.stroke();

      // Labels
      const labelX = center + Math.cos(angle) * (radius + 22);
      const labelY = center + Math.sin(angle) * (radius + 22);
      ctx.fillStyle = '#00f3ff';
      ctx.font = '10px JetBrains Mono';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(radarSkills[i].label, labelX, labelY);
    }

    // Draw Data Polygon area
    ctx.beginPath();
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const r = radius * radarSkills[i].value;
      const x = center + Math.cos(angle) * r;
      const y = center + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 243, 255, 0.25)';
    ctx.fill();
    ctx.strokeStyle = '#00f3ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Data points glowing dots
    for (let i = 0; i < numAxes; i++) {
      const angle = i * angleStep - Math.PI / 2;
      const r = radius * radarSkills[i].value;
      const x = center + Math.cos(angle) * r;
      const y = center + Math.sin(angle) * r;
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#9d4edd';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00f3ff';
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }, []);

  return (
    <section id="skills" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Cpu className="w-3.5 h-3.5" /> TECHNICAL EXPERTISE
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Skills & <span className="text-gradient-cyan">Technology Stack</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            A versatile toolkit spanning Full Stack Web Development, Machine Learning, Data Analytics, and Core Computer Science.
          </p>
        </div>

        {/* 3D Tech Orbit Visualizer */}
        <div className="mb-16 glass-card rounded-3xl p-6 relative overflow-hidden border border-white/10">
          <div className="text-center mb-2">
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest flex items-center justify-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Interactive 3D Tech Stack Orbit
            </span>
          </div>
          <TechOrbit />
        </div>

        {/* Radar Chart & Category Tabs Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Radar Diagram Container */}
          <div className="lg:col-span-4 glass-card p-6 rounded-3xl flex flex-col items-center justify-center text-center border border-white/10">
            <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-purple-400" /> Skill Competency Radar
            </h3>
            <canvas ref={canvasRef} className="w-[300px] h-[300px]" />
            <p className="text-xs text-slate-400 mt-2 font-mono">
              Evaluated across academic, project, and internship benchmarks.
            </p>
          </div>

          {/* Category Navigation & Cards */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Category Buttons */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-950/80 border border-white/10 backdrop-blur-md">
              {SKILL_CATEGORIES.map((cat) => {
                const Icon = getIcon(cat.iconName);
                const isActive = activeCategory === cat.title;
                return (
                  <button
                    key={cat.title}
                    onClick={() => setActiveCategory(cat.title)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold shadow-[0_0_15px_rgba(0,243,255,0.3)]'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{cat.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Display Cards for Selected Category */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.find((cat) => cat.title === activeCategory)?.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`p-4 rounded-2xl bg-slate-950/60 border backdrop-blur-md transition-all duration-300 hover:scale-[1.02] ${
                    skill.highlight
                      ? 'border-cyan-500/40 shadow-[0_0_20px_rgba(0,243,255,0.15)]'
                      : 'border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-slate-100 flex items-center gap-2">
                      {skill.name}
                      {skill.highlight && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                    </span>
                    <span className="text-xs font-mono text-cyan-400">{skill.level}%</span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden p-[1px] border border-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
