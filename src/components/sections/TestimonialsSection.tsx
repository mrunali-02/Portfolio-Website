import React, { useState } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight, Building2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-20 relative z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs font-mono mb-3">
            <Quote className="w-3.5 h-3.5" /> TESTIMONIALS & FEEDBACK
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Mentor & Supervisor <span className="text-gradient-purple">Recommendations</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="glass-card p-8 sm:p-12 rounded-3xl relative border border-cyan-500/30 shadow-[0_0_50px_rgba(0,243,255,0.15)] flex flex-col justify-between">
          
          <div className="relative z-10">
            <Quote className="w-12 h-12 text-cyan-500/30 mb-4" />

            {/* Rating Stars */}
            <div className="flex items-center gap-1 mb-4">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-base sm:text-xl text-slate-200 font-sans italic leading-relaxed mb-8">
              "{current.quote}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <div>
                <h4 className="text-base font-bold text-white">{current.author}</h4>
                <p className="text-xs font-mono text-cyan-400">{current.role} • {current.company}</p>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
