import React from 'react';
import { Layers, Wind, Flame, Compass } from 'lucide-react';

export const EngineeringStory: React.FC = () => {
  const callouts = [
    {
      icon: Wind,
      title: "Aerodynamic Bodywork",
      tagline: "Panels & Gullwing-Style Openings",
      description: "Panels and gullwing-style openings designed to expose the mechanical core, articulating upward to channel airflow and allow unfiltered visual access.",
      borderColor: "group-hover:border-livery-blue",
    },
    {
      icon: Flame,
      title: "Exposed Engine Bay",
      tagline: "Multi-Cylinder Powertrain Layout",
      description: "A visible powertrain layout shown openly rather than hidden behind bodywork, revealing dual intake runners, exhaust plumbing, and pushrod suspension geometry.",
      borderColor: "group-hover:border-livery-red",
    },
    {
      icon: Compass,
      title: "Driver-Focused Cabin",
      tagline: "Tailored Cockpit Architecture",
      description: "An interior visible through the open panels, built around the driving experience with sculpted seating, tactile analog dials, and exposed mechanical linkages.",
      borderColor: "group-hover:border-amber-500/50",
    },
  ];

  return (
    <section id="engineering" className="py-24 bg-hyper-900 relative text-hyper-100 overflow-hidden">
      
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-hyper-300 uppercase tracking-widest mb-4">
            <Layers className="w-3.5 h-3.5 text-livery-red" />
            <span>THE ENGINEERING STORY</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-tight">
            Built in layers.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-hyper-300 font-light leading-relaxed">
            Every layer tells the engineering story — from structural carbon panels to the exposed mechanical powertrain beneath.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left: Open Reveal Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 bg-black/60 shadow-2xl group">
              <img
                src="/assets/car_open_hero.jpg"
                alt="Hypercar with bodywork and engine bay exposed"
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-transparent to-white/10 pointer-events-none" />
              
              <div className="absolute bottom-5 left-5 right-5 p-4 rounded-xl bg-hyper-950/80 backdrop-blur-md border border-white/15">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-mono text-livery-red uppercase tracking-wider block">Chassis Architecture</span>
                    <h3 className="text-white font-display font-semibold text-sm sm:text-base">Front Clamshell & Rear Engine Shell Articulated</h3>
                  </div>
                  <div className="font-mono text-xs text-hyper-400 bg-white/5 px-2.5 py-1 rounded border border-white/10">
                    EXPOSED REVEAL
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: 3 Visually Confirmed Callouts */}
          <div className="lg:col-span-5 flex flex-col space-y-5">
            {callouts.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group relative p-6 rounded-xl border border-white/10 bg-hyper-850/60 hover:bg-hyper-800/80 backdrop-blur-sm transition-all duration-300 ${item.borderColor}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/10 text-white group-hover:bg-white/10 transition-colors">
                      <Icon className="w-5 h-5 text-hyper-200" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display font-bold text-lg text-white group-hover:text-livery-red transition-colors">
                          {item.title}
                        </h3>
                        <span className="font-mono text-[11px] text-hyper-500">0{index + 1}</span>
                      </div>
                      
                      <p className="text-xs font-mono text-hyper-400 mb-2 uppercase tracking-wide">
                        {item.tagline}
                      </p>
                      
                      <p className="text-sm text-hyper-300 font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
