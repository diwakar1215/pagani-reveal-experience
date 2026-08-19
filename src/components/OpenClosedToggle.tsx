import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export const OpenClosedToggle: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="interactive-toggle" className="py-24 bg-hyper-950 text-white relative overflow-hidden">
      
      {/* Studio Lighting Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] transition-all duration-700 rounded-full blur-[150px] ${
          isOpen ? 'bg-livery-red/10' : 'bg-livery-blue/10'
        }`} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-hyper-300 uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-livery-blue" />
              <span>INTERACTIVE DEMONSTRATION</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-white">
              {isOpen ? 'Exposed Chassis Core' : 'Assembled Aerodynamic Form'}
            </h2>
            <p className="text-hyper-400 text-sm sm:text-base font-light mt-2 max-w-xl">
              Toggle between the closed aerodynamic silhouette and the fully articulated reveal state.
            </p>
          </div>

          {/* Accessible Tactile Toggle Switch */}
          <div 
            className="flex items-center gap-3 bg-hyper-900 border border-white/20 p-1.5 rounded-full self-start md:self-auto shadow-2xl"
            role="group"
            aria-label="Toggle between closed and open car states"
          >
            <button
              onClick={() => setIsOpen(false)}
              aria-pressed={!isOpen}
              className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-livery-blue ${
                !isOpen 
                  ? 'bg-white text-hyper-950 font-bold shadow-md' 
                  : 'text-hyper-400 hover:text-white'
              }`}
            >
              Closed Form
            </button>
            <button
              onClick={() => setIsOpen(true)}
              aria-pressed={isOpen}
              className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-livery-red ${
                isOpen 
                  ? 'bg-livery-red text-white font-bold shadow-md' 
                  : 'text-hyper-400 hover:text-white'
              }`}
            >
              Open Reveal
            </button>
          </div>
        </div>

        {/* Morphing Product Stage */}
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden border border-white/15 bg-hyper-900/60 shadow-2xl">
          
          <div className="relative aspect-[16/9] w-full bg-black/40 flex items-center justify-center">
            
            {/* Closed Form Still */}
            <img
              src="/assets/car_closed_hero.jpg"
              alt="Hypercar in closed aerodynamic stance"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                !isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
              }`}
              loading="lazy"
            />

            {/* Open Reveal Still */}
            <img
              src="/assets/car_open_hero.jpg"
              alt="Hypercar with doors and engine bay open"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${
                isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-hyper-950/80 via-transparent to-transparent pointer-events-none" />

            {/* Floating Technical Status Pill */}
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-hyper-950/80 backdrop-blur-md border border-white/15">
              <div className="flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full ${isOpen ? 'bg-livery-red animate-pulse' : 'bg-livery-blue'}`} />
                <div>
                  <h4 className="text-white font-display text-sm font-semibold uppercase">
                    {isOpen ? 'Articulated Reveal Configuration' : 'Closed Aerodynamic Profile'}
                  </h4>
                  <p className="text-[11px] font-mono text-hyper-400">
                    {isOpen ? 'Rear clamshell elevated &bull; Gullwing doors vertical' : 'Integrated bodywork &bull; Flush panel alignment'}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-xs font-mono uppercase tracking-wider text-hyper-300 hover:text-white px-3 py-1.5 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-livery-red"
                aria-label={`Switch to ${isOpen ? 'Closed' : 'Open'} view`}
              >
                Switch to {isOpen ? 'Closed' : 'Open'}
              </button>
            </div>
          </div>

          {/* Diagnostic Spec Badges with Honest/Placeholder Values */}
          <div className="grid grid-cols-2 sm:grid-cols-4 bg-hyper-900 border-t border-white/10 text-xs font-mono divide-x divide-white/10">
            <div className="p-4">
              <span className="text-hyper-500 block text-[10px]">MONOCOQUE</span>
              <span className="text-white font-medium">Carbon Composite</span>
            </div>
            <div className="p-4">
              <span className="text-hyper-500 block text-[10px]">ENGINE CONFIGURATION</span>
              <span className="text-white font-medium">[ENGINE / DRIVETRAIN]</span>
            </div>
            <div className="p-4">
              <span className="text-hyper-500 block text-[10px]">EXHAUST SYSTEM</span>
              <span className="text-white font-medium">Quad-Outlet Exhaust</span>
            </div>
            <div className="p-4">
              <span className="text-hyper-500 block text-[10px]">AERODYNAMICS</span>
              <span className="text-white font-medium">Articulated Flaps</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
