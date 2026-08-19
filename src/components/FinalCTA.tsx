import React from 'react';
import { RotateCcw, ArrowUp, Sparkles } from 'lucide-react';

interface FinalCTAProps {
  onReplayHero: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onReplayHero }) => {
  return (
    <section className="py-28 bg-gradient-to-b from-hyper-950 via-[#0b0e14] to-black text-white relative overflow-hidden border-t border-white/10">
      
      {/* Background Lighting Vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-livery-red/[0.08] rounded-full blur-[160px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-hyper-300 uppercase tracking-widest mb-6">
          <Sparkles className="w-3.5 h-3.5 text-livery-red" />
          <span>CINEMATIC REVEAL CAMPAIGN</span>
        </div>

        {/* Headlines */}
        <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white uppercase tracking-tight leading-tight mb-4">
          See it open up again.
        </h2>

        <p className="text-hyper-300 text-base sm:text-xl font-light max-w-xl mx-auto mb-10">
          Every layer, revealed. Experience the engineering reveal from start to finish.
        </p>

        {/* Primary and Secondary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onReplayHero}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-livery-red hover:bg-red-600 text-white font-display font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-2xl hover:shadow-red-600/30 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-white"
          >
            <RotateCcw className="w-4 h-4 group-hover:-rotate-45 transition-transform" />
            <span>Replay the reveal &rarr;</span>
          </button>

          <a
            href="#reveal"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-display font-medium text-sm uppercase tracking-wider backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-livery-red"
          >
            <ArrowUp className="w-4 h-4" />
            <span>Back to Top</span>
          </a>
        </div>

        {/* Product Summary Card with Honest Placeholders */}
        <div className="mt-16 max-w-3xl mx-auto p-6 sm:p-8 rounded-2xl border border-white/15 bg-hyper-900/50 backdrop-blur-xl text-left shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-20 h-16 rounded-lg overflow-hidden border border-white/15 bg-black flex-shrink-0">
                <img
                  src="/assets/car_closed_hero.jpg"
                  alt="Hypercar product profile"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-livery-red">
                  [PRODUCT OVERVIEW]
                </span>
                <h3 className="font-display font-bold text-lg text-white">
                  [MARQUE / MODEL NAME]
                </h3>
                <p className="text-xs text-hyper-400 font-light mt-0.5">
                  Articulated chassis hypercar, studio-captured reveal footage.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={onReplayHero}
                className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-mono uppercase tracking-wider transition-colors border border-white/15 focus:outline-none focus:ring-2 focus:ring-livery-red"
              >
                Watch Reveal
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
