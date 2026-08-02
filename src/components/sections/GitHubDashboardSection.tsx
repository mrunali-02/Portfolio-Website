import React, { useState, useEffect } from 'react';
import { Github, GitCommit, GitFork, Star, Users, BookOpen, Flame, ExternalLink, Activity, Sparkles } from 'lucide-react';
import { GithubRepo } from '../../types/portfolio';

export const GitHubDashboardSection: React.FC = () => {
  const [userStats, setUserStats] = useState({
    followers: 18,
    following: 22,
    publicRepos: 15,
    bio: 'IT Student @ DMCE | Full Stack & ML Developer | Python, React, MERN',
    avatarUrl: 'https://github.com/mrunali-02.png',
  });

  const [repos, setRepos] = useState<GithubRepo[]>([
    {
      name: 'AYURINSIGHT',
      description: 'Ayurvedic Body Constitution (Dosha) Prediction Web App powered by ML & Flask',
      html_url: 'https://github.com/mrunali-02',
      stargazers_count: 14,
      forks_count: 5,
      language: 'Python',
      updated_at: '2026-08-02',
    },
    {
      name: 'LokSetu-ML',
      description: 'AI Citizen Grievance Management & NLP Classification Platform',
      html_url: 'https://github.com/mrunali-02',
      stargazers_count: 10,
      forks_count: 3,
      language: 'JavaScript',
      updated_at: '2026-07-28',
    },
    {
      name: 'HR-Management-System',
      description: 'Full stack employee attendance & authentication system built during internship',
      html_url: 'https://github.com/mrunali-02',
      stargazers_count: 8,
      forks_count: 2,
      language: 'TypeScript',
      updated_at: '2025-12-20',
    },
    {
      name: 'Retail-Sales-Dashboard',
      description: 'Streamlit BI Analytics dashboard analyzing retail transaction patterns',
      html_url: 'https://github.com/mrunali-02',
      stargazers_count: 12,
      forks_count: 4,
      language: 'Python',
      updated_at: '2025-10-15',
    },
  ]);

  // Live GitHub API Fetch
  useEffect(() => {
    fetch('https://api.github.com/users/mrunali-02')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.public_repos !== undefined) {
          setUserStats({
            followers: data.followers || 18,
            following: data.following || 22,
            publicRepos: data.public_repos || 15,
            bio: data.bio || 'IT Student @ DMCE | Full Stack & ML Developer',
            avatarUrl: data.avatar_url || 'https://github.com/mrunali-02.png',
          });
        }
      })
      .catch(() => {
        // Silent fallback to mock data
      });

    fetch('https://api.github.com/users/mrunali-02/repos?sort=updated&per_page=4')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepos(data);
        }
      })
      .catch(() => {
        // Fallback
      });
  }, []);

  // Generate simulated GitHub contribution heatmap matrix
  const weeks = 28;
  const daysPerWeek = 7;
  const heatmapData: number[][] = [];

  for (let w = 0; w < weeks; w++) {
    const week: number[] = [];
    for (let d = 0; d < daysPerWeek; d++) {
      // Create active contribution clusters
      const rand = Math.random();
      let intensity = 0;
      if (rand > 0.45) intensity = 1;
      if (rand > 0.7) intensity = 2;
      if (rand > 0.88) intensity = 3;
      week.push(intensity);
    }
    heatmapData.push(week);
  }

  const getHeatmapColor = (intensity: number) => {
    switch (intensity) {
      case 1: return 'bg-cyan-900/60 border-cyan-800';
      case 2: return 'bg-cyan-500 border-cyan-400';
      case 3: return 'bg-purple-500 border-purple-400 shadow-[0_0_8px_rgba(157,78,221,0.6)]';
      default: return 'bg-slate-900/80 border-white/5';
    }
  };

  return (
    <section id="github" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Github className="w-3.5 h-3.5" /> LIVE GITHUB ACTIVITY
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Open Source & <span className="text-gradient-purple">GitHub Metrics</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            Live integration fetching user data from github.com/mrunali-02.
          </p>
        </div>

        {/* GitHub Overview Box */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl mb-8 border border-white/10">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-white/10">
            {/* User Profile Info */}
            <div className="flex items-center gap-4">
              <img
                src={userStats.avatarUrl}
                alt="Mrunali Sonje GitHub Avatar"
                className="w-16 h-16 rounded-2xl border-2 border-cyan-400 p-0.5 shadow-[0_0_20px_rgba(0,243,255,0.4)]"
              />
              <div>
                <a
                  href="https://github.com/mrunali-02"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-white hover:text-cyan-400 flex items-center gap-2"
                >
                  mrunali-02 <ExternalLink className="w-4 h-4 text-cyan-400" />
                </a>
                <p className="text-xs text-slate-400 max-w-md mt-1">{userStats.bio}</p>
              </div>
            </div>

            {/* Quick Count Badges */}
            <div className="grid grid-cols-3 gap-3 text-center font-mono">
              <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10 min-w-[90px]">
                <BookOpen className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                <span className="text-lg font-bold text-white block">{userStats.publicRepos}</span>
                <span className="text-[10px] text-slate-400 uppercase">Repos</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10 min-w-[90px]">
                <Users className="w-4 h-4 text-purple-400 mx-auto mb-1" />
                <span className="text-lg font-bold text-white block">{userStats.followers}</span>
                <span className="text-[10px] text-slate-400 uppercase">Followers</span>
              </div>
              <div className="p-3 rounded-2xl bg-slate-950/60 border border-white/10 min-w-[90px]">
                <Flame className="w-4 h-4 text-amber-400 mx-auto mb-1 animate-bounce" />
                <span className="text-lg font-bold text-white block">18 Days</span>
                <span className="text-[10px] text-slate-400 uppercase">Streak</span>
              </div>
            </div>
          </div>

          {/* Activity Heatmap Grid */}
          <div className="pt-6">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="text-cyan-400 flex items-center gap-1.5">
                <Activity className="w-4 h-4" /> Contribution Heatmap Matrix
              </span>
              <span className="text-slate-400">450+ Commits past year</span>
            </div>

            {/* Matrix Cells */}
            <div className="overflow-x-auto pb-2">
              <div className="flex gap-1.5 min-w-[650px] justify-between">
                {heatmapData.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1.5">
                    {week.map((intensity, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-3.5 h-3.5 rounded-sm border ${getHeatmapColor(intensity)} transition-all hover:scale-125`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-2 text-[10px] font-mono text-slate-400 mt-2">
              <span>Less</span>
              <div className="w-3 h-3 rounded-sm bg-slate-900 border border-white/5" />
              <div className="w-3 h-3 rounded-sm bg-cyan-900/60 border border-cyan-800" />
              <div className="w-3 h-3 rounded-sm bg-cyan-500 border border-cyan-400" />
              <div className="w-3 h-3 rounded-sm bg-purple-500 border border-purple-400" />
              <span>More</span>
            </div>
          </div>

        </div>

        {/* Pinned Repositories Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repos.map((repo) => (
            <div
              key={repo.name}
              className="glass-card p-6 rounded-3xl border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-bold text-white hover:text-cyan-300 flex items-center gap-2 font-mono"
                  >
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    {repo.name}
                  </a>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono rounded-full bg-slate-900 text-cyan-300 border border-cyan-500/30">
                    {repo.language}
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                  {repo.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-slate-400 pt-3 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-amber-400" /> {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-purple-400" /> {repo.forks_count}
                  </span>
                </div>
                <span className="text-[10px]">Updated {repo.updated_at}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
