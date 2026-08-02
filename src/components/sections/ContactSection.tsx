import React, { useState } from 'react';
import { Mail, MapPin, Phone, Github, Linkedin, Send, FileDown, CheckCircle2, Sparkles, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ContactSectionProps {
  onOpenResumeModal: () => void;
  onShowToast: (msg: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResumeModal, onShowToast }) => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    // Simulate EmailJS call with instant feedback
    setTimeout(() => {
      setIsSubmitting(false);
      onShowToast('✨ Thank you! Your message has been dispatched successfully.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <section id="contact" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Mail className="w-3.5 h-3.5" /> GET IN TOUCH
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Let's Build <span className="text-gradient-cyan">Something Extraordinary</span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl">
            Whether you have an internship opportunity, a project proposal, or just want to connect!
          </p>
        </div>

        {/* 2 Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact Cards & Links */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Info Glass Card */}
            <div className="glass-card p-8 rounded-3xl space-y-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-2">Contact Information</h3>
              
              <div className="space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-cyan-500/40 text-slate-300 hover:text-white transition-all group"
                >
                  <div className="p-3 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 block uppercase">Email</span>
                    <span className="text-sm font-semibold">{PERSONAL_INFO.email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-950/60 border border-white/5 text-slate-300">
                  <div className="p-3 rounded-xl bg-purple-950 border border-purple-500/30 text-purple-400">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-purple-400 block uppercase">Location</span>
                    <span className="text-sm font-semibold">{PERSONAL_INFO.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-slate-950/60 border border-white/5 text-slate-300">
                  <div className="p-3 rounded-xl bg-emerald-950 border border-emerald-500/30 text-emerald-400">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-emerald-400 block uppercase">University</span>
                    <span className="text-xs font-semibold">{PERSONAL_INFO.college}</span>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-white transition-all"
                >
                  <Github className="w-4 h-4 text-purple-400" />
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-white transition-all"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                </a>
              </div>

              {/* Resume Trigger */}
              <button
                onClick={onOpenResumeModal}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 rounded-xl shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all"
              >
                <FileDown className="w-4 h-4" /> Download Resume PDF
              </button>
            </div>

            {/* Embedded Location Card */}
            <div className="glass-card p-4 rounded-3xl border border-white/10 text-center font-mono text-xs text-slate-400">
              📍 Mumbai, Maharashtra, India • IST Time Zone (UTC+5:30)
            </div>

          </div>

          {/* Right Column: Glass Contact Form */}
          <div className="lg:col-span-7 glass-card p-8 rounded-3xl border border-white/10">
            <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-xs text-slate-400 mb-6">
              Fill out the form below and I'll respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-cyan-400 mb-1">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Elon Musk"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-cyan-400 mb-1">YOUR EMAIL *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. elon@tesla.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-1">SUBJECT</label>
                <input
                  type="text"
                  placeholder="e.g. Software Engineering Opportunity / Collaboration"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-cyan-400 mb-1">MESSAGE *</label>
                <textarea
                  rows={5}
                  required
                  placeholder="Type your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-slate-950/80 border border-white/10 rounded-xl px-4 py-3 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 rounded-xl shadow-[0_0_25px_rgba(0,243,255,0.4)] transition-all"
              >
                {isSubmitting ? (
                  <Sparkles className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
