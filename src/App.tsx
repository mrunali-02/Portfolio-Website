import React, { useState } from 'react';
import { Navbar } from './components/ui/Navbar';
import { FloatingDock } from './components/ui/FloatingDock';
import { CommandPalette } from './components/ui/CommandPalette';
import { AIChatWidget } from './components/ui/AIChatWidget';
import { CursorSpotlight } from './components/ui/CursorSpotlight';
import { ProjectModal } from './components/ui/ProjectModal';
import { ResumeModal } from './components/ui/ResumeModal';
import { Toast } from './components/ui/Toast';

import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { VisionSection } from './components/sections/VisionSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { GitHubDashboardSection } from './components/sections/GitHubDashboardSection';
import { AchievementsCertificationsSection } from './components/sections/AchievementsCertificationsSection';
import { StatsSection } from './components/sections/StatsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/sections/Footer';

import { PROJECTS } from './data/portfolioData';
import { Project } from './types/portfolio';

export function App() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSoundEnabled, setIsSoundEnabled] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const playClickSound = () => {
    if (!isSoundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.05);
    } catch (err) {
      // Ignore audio failure
    }
  };

  const handleSelectProject = (projectId: string) => {
    playClickSound();
    const proj = PROJECTS.find((p) => p.id === projectId) || null;
    setSelectedProject(proj);
  };

  const toggleTheme = () => {
    playClickSound();
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  return (
    <div className={`min-h-screen relative font-sans ${isDarkMode ? 'dark bg-[#030712] text-slate-100' : 'light bg-slate-50 text-slate-900'}`}>
      {/* Radial Cursor Glow Follower */}
      <CursorSpotlight />

      {/* Top Fixed Header Navbar */}
      <Navbar
        onOpenCommandPalette={() => {
          playClickSound();
          setIsCommandPaletteOpen(true);
        }}
        onOpenResumeModal={() => {
          playClickSound();
          setIsResumeModalOpen(true);
        }}
        isSoundEnabled={isSoundEnabled}
        toggleSound={() => {
          setIsSoundEnabled(!isSoundEnabled);
          showToast(!isSoundEnabled ? '🔊 Audio feedback enabled' : '🔇 Audio muted');
        }}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
      />

      {/* Hidden button for shortcut listener trigger */}
      <button
        id="cmd-palette-trigger"
        className="hidden"
        onClick={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Page Sections */}
      <main className="relative">
        <HeroSection
          onOpenResumeModal={() => {
            playClickSound();
            setIsResumeModalOpen(true);
          }}
        />

        <StatsSection />

        <AboutSection />

        <VisionSection />

        <SkillsSection />

        <ExperienceSection />

        <ProjectsSection onSelectProject={handleSelectProject} />

        <GitHubDashboardSection />

        <AchievementsCertificationsSection />

        <TestimonialsSection />

        <ContactSection
          onOpenResumeModal={() => {
            playClickSound();
            setIsResumeModalOpen(true);
          }}
          onShowToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenResumeModal={() => {
          playClickSound();
          setIsResumeModalOpen(true);
        }}
      />

      {/* Bottom Floating Apple/Vercel Dock Navigation */}
      <FloatingDock
        onOpenAIChat={() => {
          playClickSound();
          setIsAIChatOpen(true);
        }}
      />

      {/* Interactive Modals & Command Launchers */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectProject={handleSelectProject}
        onOpenResumeModal={() => {
          setIsCommandPaletteOpen(false);
          setIsResumeModalOpen(true);
        }}
      />

      <AIChatWidget
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />

      {/* Notification Toast */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
}

export default App;
