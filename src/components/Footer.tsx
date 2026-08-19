import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-hyper-400 py-12 border-t border-white/10 text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-3.5 bg-livery-red rounded-full transform -skew-x-12"></span>
              <span className="w-1.5 h-3.5 bg-livery-blue rounded-full transform -skew-x-12"></span>
            </div>
            <span className="font-display font-bold tracking-[0.2em] text-white uppercase text-sm">
              [MARQUE / MODEL NAME]
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-hyper-300">
            <a href="#reveal" className="hover:text-white transition-colors">The Reveal</a>
            <a href="#engineering" className="hover:text-white transition-colors">Engineering</a>
            <a href="#interactive-toggle" className="hover:text-white transition-colors">Architecture</a>
            <a href="#details" className="hover:text-white transition-colors">Details</a>
            <a href="#perspectives" className="hover:text-white transition-colors">Perspectives</a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-hyper-500">
          <p>&copy; {new Date().getFullYear()} Cinematic Hypercar Reveal Experience. Visual asset from studio reveal master.</p>
          <div className="flex items-center gap-4">
            <span>[SPECIFICATION TBD]</span>
            <span>&bull;</span>
            <span>RESTRICTED CAMPAIGN RELEASE</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
