import React, { useState } from 'react';
import { LayoutGrid } from 'lucide-react';

export const ViewSelector: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'exterior' | 'reveal' | 'interior'>('reveal');

  const views = {
    exterior: {
      title: "Exterior Profile & Aero Stance",
      subtitle: "Aerodynamic baseline with flush carbon composite bodywork",
      image: "/assets/car_closed_hero.jpg",
      badge: "CLOSED PROFILE",
      points: [
        "Monocoque baseline structure with flush carbon panels",
        "Sculpted active front and rear aero elements",
        "Racing livery accents across the center spine and splitter",
      ]
    },
    reveal: {
      title: "Articulated Reveal Architecture",
      subtitle: "Every layer elevated to expose internal engineering",
      image: "/assets/car_open_hero.jpg",
      badge: "FULL DISMANTLE",
      points: [
        "Dual gullwing doors extended vertically",
        "Rear clamshell lifted over the multi-cylinder powertrain",
        "Chassis suspension and quad-outlet exhaust fully visible",
      ]
    },
    interior: {
      title: "Driver-Focused Cabin",
      subtitle: "Bespoke seating and tactile milled switchgear",
      image: "/assets/detail_cockpit.jpg",
      badge: "INTERIOR ARCHITECTURE",
      points: [
        "Exposed gear selector mechanical linkage",
        "Deep bolstered racing seats with contrast stitching",
        "Analog instruments and tactile steering wheel dials",
      ]
    },
  };

  const current = views[selectedView];

  return (
    <section id="perspectives" className="py-24 bg-hyper-950 text-white relative border-t border-white/10">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-hyper-300 uppercase tracking-widest mb-3">
              <LayoutGrid className="w-3.5 h-3.5 text-livery-blue" />
              <span>PERSPECTIVE MATRIX</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-white">
              Explore Perspectives.
            </h2>
            <p className="text-hyper-400 text-sm sm:text-base font-light mt-2">
              Select between exterior stance, open reveal, and cabin perspectives.
            </p>
          </div>

          {/* Perspective View Switcher Tabs */}
          <div 
            className="flex items-center p-1 bg-hyper-900 border border-white/15 rounded-xl self-start md:self-auto shadow-xl"
            role="tablist"
            aria-label="Perspective selections"
          >
            <button
              role="tab"
              aria-selected={selectedView === 'exterior'}
              onClick={() => setSelectedView('exterior')}
              className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-white ${
                selectedView === 'exterior'
                  ? 'bg-white text-hyper-950 font-bold shadow-md'
                  : 'text-hyper-400 hover:text-white'
              }`}
            >
              Exterior
            </button>
            <button
              role="tab"
              aria-selected={selectedView === 'reveal'}
              onClick={() => setSelectedView('reveal')}
              className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-livery-red ${
                selectedView === 'reveal'
                  ? 'bg-livery-red text-white font-bold shadow-md'
                  : 'text-hyper-400 hover:text-white'
              }`}
            >
              Reveal / Open
            </button>
            <button
              role="tab"
              aria-selected={selectedView === 'interior'}
              onClick={() => setSelectedView('interior')}
              className={`px-4 py-2 rounded-lg font-mono text-xs uppercase tracking-wider transition-all focus:outline-none focus:ring-2 focus:ring-livery-blue ${
                selectedView === 'interior'
                  ? 'bg-livery-blue text-white font-bold shadow-md'
                  : 'text-hyper-400 hover:text-white'
              }`}
            >
              Interior
            </button>
          </div>
        </div>

        {/* View Display Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-hyper-900/40 border border-white/15 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
          
          <div className="lg:col-span-8">
            <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden border border-white/10 bg-black/60 shadow-2xl">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 font-mono text-xs text-white bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                {current.badge}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div>
              <span className="font-mono text-xs text-livery-red uppercase tracking-widest block mb-1">
                Visual Inspection
              </span>
              <h3 className="font-display font-bold text-2xl text-white">
                {current.title}
              </h3>
              <p className="text-hyper-300 text-sm font-light mt-2 leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <h4 className="font-mono text-xs text-hyper-400 uppercase tracking-wider">
                Confirmed Visual Elements:
              </h4>
              <ul className="space-y-2 text-xs font-mono text-hyper-200">
                {current.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="text-livery-red font-bold mt-0.5">&bull;</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
