import React, { useState, useEffect } from 'react';
import { Code, Database, Brain, Cpu, Server, Sparkles } from 'lucide-react';

interface TechBadge {
  name: string;
  category: string;
  icon: string;
  color: string;
  radius: number;
  speed: number;
  initialAngle: number;
}

const TECH_BADGES: TechBadge[] = [
  { name: 'Python', category: 'Language', icon: '🐍', color: '#00f3ff', radius: 140, speed: 0.008, initialAngle: 0 },
  { name: 'React.js', category: 'Frontend', icon: '⚛️', color: '#3a86ff', radius: 140, speed: 0.008, initialAngle: (Math.PI * 2) / 5 },
  { name: 'Machine Learning', category: 'AI/ML', icon: '🧠', color: '#9d4edd', radius: 140, speed: 0.008, initialAngle: ((Math.PI * 2) / 5) * 2 },
  { name: 'Node.js', category: 'Backend', icon: '🟢', color: '#10b981', radius: 140, speed: 0.008, initialAngle: ((Math.PI * 2) / 5) * 3 },
  { name: 'TypeScript', category: 'Language', icon: '📘', color: '#3178c6', radius: 140, speed: 0.008, initialAngle: ((Math.PI * 2) / 5) * 4 },

  { name: 'Flask', category: 'Backend', icon: '🧪', color: '#f72585', radius: 220, speed: -0.005, initialAngle: 0 },
  { name: 'MySQL', category: 'Database', icon: '🐬', color: '#0070f3', radius: 220, speed: -0.005, initialAngle: (Math.PI * 2) / 4 },
  { name: 'Tailwind CSS', category: 'Frontend', icon: '🎨', color: '#06b6d4', radius: 220, speed: -0.005, initialAngle: ((Math.PI * 2) / 4) * 2 },
  { name: 'Scikit-Learn', category: 'AI/ML', icon: '📊', color: '#f59e0b', radius: 220, speed: -0.005, initialAngle: ((Math.PI * 2) / 4) * 3 },
];

export const TechOrbit: React.FC = () => {
  const [angles, setAngles] = useState<number[]>(TECH_BADGES.map((b) => b.initialAngle));
  const [activeTech, setActiveTech] = useState<string | null>(null);

  useEffect(() => {
    let animId: number;
    const update = () => {
      setAngles((prev) => prev.map((angle, idx) => angle + TECH_BADGES[idx].speed));
      animId = requestAnimationFrame(update);
    };
    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="relative w-full h-[450px] flex items-center justify-center overflow-hidden py-6">
      {/* Central Core Glowing Orb */}
      <div className="relative z-10 w-28 h-28 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-600 to-pink-500 p-[2px] shadow-[0_0_50px_rgba(0,243,255,0.4)] animate-pulse-slow">
        <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center text-center p-2 backdrop-blur-xl">
          <Brain className="w-8 h-8 text-cyan-400 animate-bounce mb-1" />
          <span className="text-xs font-bold bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
            AI & FullStack
          </span>
          <span className="text-[10px] text-slate-400 font-mono">CORE</span>
        </div>
      </div>

      {/* Orbit Rings */}
      <div className="absolute w-[280px] h-[280px] rounded-full border border-cyan-500/20 border-dashed animate-spin-slow pointer-events-none" />
      <div className="absolute w-[440px] h-[440px] rounded-full border border-purple-500/20 pointer-events-none" />

      {/* Orbiting Tech Badges */}
      {TECH_BADGES.map((badge, idx) => {
        const angle = angles[idx] || 0;
        const x = Math.cos(angle) * badge.radius;
        const y = Math.sin(angle) * badge.radius * 0.45; // Elliptical 3D perspective
        const scale = 0.8 + (Math.sin(angle) + 1) * 0.25;
        const zIndex = Math.floor((Math.sin(angle) + 1) * 10) + 10;
        const opacity = 0.6 + (Math.sin(angle) + 1) * 0.2;

        return (
          <div
            key={badge.name}
            className="absolute transition-transform duration-75 ease-linear cursor-pointer"
            style={{
              transform: `translate(${x}px, ${y}px) scale(${scale})`,
              zIndex,
              opacity,
            }}
            onMouseEnter={() => setActiveTech(badge.name)}
            onMouseLeave={() => setActiveTech(null)}
          >
            <div
              className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md flex items-center gap-2 border transition-all duration-300 ${
                activeTech === badge.name
                  ? 'scale-125 border-cyan-400 bg-cyan-950/80 shadow-[0_0_20px_rgba(0,243,255,0.6)] text-white'
                  : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-cyan-500/50'
              }`}
              style={{ borderColor: activeTech === badge.name ? badge.color : undefined }}
            >
              <span>{badge.icon}</span>
              <span className="whitespace-nowrap font-mono">{badge.name}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
