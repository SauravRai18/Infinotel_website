import React, { useState } from 'react';
import { 
  X, 
  Play, 
  MessageCircle, 
  Mail, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  Maximize2
} from 'lucide-react';
import { DemoItem } from '../../data/demosConfig';
import { SITE_CONFIG } from '../../config/siteConfig';

interface DemoDetailModalProps {
  demo: DemoItem | null;
  onClose: () => void;
  onContactClick: () => void;
}

export const DemoDetailModal: React.FC<DemoDetailModalProps> = ({
  demo,
  onClose,
  onContactClick
}) => {
  const [activeLightboxImg, setActiveLightboxImg] = useState<{ title: string; caption: string; color: string } | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  if (!demo) return null;

  return (
    <>
      <div 
        className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
        onClick={onClose}
      >
        <div 
          className="relative w-full max-w-4xl bg-[#0D1533] border border-cyan-500/30 rounded-2xl shadow-2xl shadow-black/80 my-8 overflow-hidden text-slate-100 animate-in zoom-in-95 duration-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar with Title and Close Button */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-[#070C1E]/90">
            <div>
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${demo.statusColor}`}>
                  {demo.status}
                </span>
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                  {demo.category}
                </span>
              </div>
              <h2 className="text-2xl font-black text-white mt-1.5">{demo.title}</h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8 max-h-[75vh] overflow-y-auto">
            {/* One-line problem it solves */}
            <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20">
              <span className="text-xs font-bold text-red-400 uppercase tracking-wide block mb-1">
                The Problem It Solves
              </span>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
                {demo.problemSolved}
              </p>
            </div>

            {/* Video Slot / Interactive Mock with Poster */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Interactive Preview & Video Slot
              </h3>
              <div className={`relative aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${demo.posterGradient} border border-white/15 flex flex-col items-center justify-center p-6 text-center shadow-inner`}>
                {!isPlayingVideo ? (
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/20 group cursor-pointer hover:scale-110 transition-transform"
                      onClick={() => setIsPlayingVideo(true)}
                    >
                      <Play className="w-7 h-7 text-white fill-white ml-1" />
                    </div>
                    <div>
                      <p className="text-base font-bold text-white mb-1">
                        {demo.videoPlaceholderText}
                      </p>
                      <p className="text-xs text-slate-300">
                        Click to simulate live software walkthrough · High-resolution screen recording available
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-black/90 p-6 rounded-lg animate-in fade-in">
                    <div className="w-10 h-10 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin mb-4" />
                    <p className="text-sm font-semibold text-white">Connecting to live demo stream...</p>
                    <p className="text-xs text-slate-400 mt-1">Simulating real-time test environment</p>
                    <button
                      onClick={() => setIsPlayingVideo(false)}
                      className="mt-4 px-4 py-1.5 text-xs rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                    >
                      Reset Preview
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* 3-4 "What it does" points */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                What It Does
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {demo.whatItDoes.map((point, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-900/70 border border-white/[0.08] flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-200 leading-snug">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Screenshot Gallery with Lightbox */}
            {demo.screenshots.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Interface Screenshots (Click to Expand)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {demo.screenshots.map((shot, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveLightboxImg(shot)}
                      className="group cursor-pointer rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/50 p-4 transition-all duration-200 hover:shadow-lg flex flex-col justify-between h-36"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-slate-800 text-cyan-300">
                            {shot.tag}
                          </span>
                          <Maximize2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-white" />
                        </div>
                        <h4 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                          {shot.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mt-2">
                        {shot.caption}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tech Tags */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Architectural & Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {demo.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer: "Request a live demo" (WhatsApp) + "Contact us" */}
          <div className="p-6 border-t border-white/10 bg-[#070C1E] flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-400">
              Want a tailored walkthrough for your specific business setup?
            </div>

            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.getDemoRequestWhatsAppUrl(demo.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center gap-2 shadow-md shadow-emerald-600/20 active:scale-95 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Request a live demo (WhatsApp)</span>
              </a>

              <button
                onClick={() => {
                  onClose();
                  onContactClick();
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-white/15 flex items-center gap-2 active:scale-95 transition-all"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact us</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox for screenshots */}
      {activeLightboxImg && (
        <div 
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4 animate-in fade-in"
          onClick={() => setActiveLightboxImg(null)}
        >
          <div 
            className="max-w-2xl w-full bg-slate-900 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg font-bold text-white">{activeLightboxImg.title}</h4>
              <button
                onClick={() => setActiveLightboxImg(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="aspect-video w-full rounded-xl bg-[#0B1535] border border-cyan-500/20 p-6 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center mb-3">
                <Maximize2 className="w-5 h-5 text-cyan-400" />
              </div>
              <p className="text-sm font-semibold text-white">{activeLightboxImg.title}</p>
              <p className="text-xs text-slate-300 mt-2 max-w-md">{activeLightboxImg.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
