import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCw, Download, ExternalLink, ShieldCheck, Award, FileText } from 'lucide-react';
import { Certification, Achievement } from '../../types/portfolio';

interface CertificateModalProps {
  item: Certification | Achievement | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ item, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  const isCert = 'issuer' in item;
  const title = item.title;
  const subtitle = isCert ? `${(item as Certification).issuer} • ${(item as Certification).date}` : (item as Achievement).category;
  const imageUrl = isCert
    ? ((item as Certification).imageUrl || (item as Certification).documentUrl || '')
    : ((item as Achievement).imageUrl || '');

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);
  const handleReset = () => {
    setZoomLevel(1);
    setRotation(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-slate-950/80 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-cyan-500/30 rounded-3xl shadow-[0_0_50px_rgba(0,243,255,0.25)] flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-950/80">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 border border-cyan-500/30 text-cyan-400">
              {isCert ? <ShieldCheck className="w-5 h-5" /> : <Award className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-tight">{title}</h3>
              <p className="text-xs font-mono text-cyan-400">{subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Toolbar Buttons */}
            {imageUrl && (
              <>
                <button
                  onClick={handleZoomIn}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleRotate}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Rotate 90°"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleReset}
                  className="px-2.5 py-1 text-xs font-mono rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                  title="Reset View"
                >
                  100%
                </button>
              </>
            )}

            {imageUrl && (
              <a
                href={imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="p-2 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900 transition-colors"
                title="Download / Open Full File"
              >
                <Download className="w-4 h-4" />
              </a>
            )}

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-red-950/60 border border-red-500/40 text-red-300 hover:bg-red-900 transition-colors ml-2"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Viewer Body */}
        <div className="relative flex-1 min-h-[350px] max-h-[65vh] p-6 overflow-auto flex items-center justify-center bg-slate-950/90">
          {imageUrl ? (
            <div
              className="transition-transform duration-300 flex items-center justify-center max-w-full"
              style={{
                transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
              }}
            >
              <img
                src={imageUrl}
                alt={title}
                className="max-h-[55vh] w-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-cyan-500/30 rounded-3xl bg-slate-900/50 max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 shadow-[0_0_20px_rgba(0,243,255,0.2)]">
                <Award className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
              <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                Official high-resolution credential document. Uploaded certificate scan or document file will appear directly in this interactive viewer.
              </p>

              {isCert && (item as Certification).skillsCovered && (
                <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                  {(item as Certification).skillsCovered.map((sk) => (
                    <span key={sk} className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-slate-950 text-cyan-300 border border-cyan-500/20">
                      {sk}
                    </span>
                  ))}
                </div>
              )}

              <div className="p-3 rounded-xl bg-slate-950 border border-white/10 text-[11px] font-mono text-slate-400">
                File target: <span className="text-cyan-300">public/assets/certificates/</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Info */}
        <div className="px-6 py-3 border-t border-white/10 bg-slate-950/80 flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Click outside or press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-white/10">ESC</kbd> to exit</span>
          <span className="text-cyan-400">Exact Original Asset Quality</span>
        </div>
      </div>
    </div>
  );
};
