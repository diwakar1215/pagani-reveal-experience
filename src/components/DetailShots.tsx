import React, { useState } from 'react';
import { ZoomIn, CircleDot } from 'lucide-react';

export const DetailShots: React.FC = () => {
  const [activeDetail, setActiveDetail] = useState(0);

  const details = [
    {
      id: "engine",
      title: "Exposed Engine Bay",
      category: "POWERTRAIN CORE",
      image: "/assets/detail_engine.jpg",
      description: "Directly visible cylinder heads, intake runners, pushrod suspension struts, and fluid reservoirs exposed beneath the articulated rear carbon shell.",
      stats: [
        { label: "Layout", value: "Mid-Rear Mounted" },
        { label: "Suspension", value: "Pushrod Geometry" },
        { label: "Finish", value: "Polished Alloy" },
      ]
    },
    {
      id: "cockpit",
      title: "Driver-Focused Cabin",
      category: "INTERIOR ARCHITECTURE",
      image: "/assets/detail_cockpit.jpg",
      description: "Exposed mechanical gear selector linkage, bolstered seats with contrast stitching, and milled aluminum switchgear visible through raised gullwing arches.",
      stats: [
        { label: "Materials", value: "Leather & Composite" },
        { label: "Shifter", value: "Exposed Mechanical Linkage" },
        { label: "Seating", value: "Deep Bolster Shells" },
      ]
    },
    {
      id: "gullwing",
      title: "Gullwing Kinematic Hinge",
      category: "AERODYNAMIC ARCHITECTURE",
      image: "/assets/detail_gullwing.jpg",
      description: "Precision roof pivot hinges enabling the full door assembly to sweep vertically, integrating clean glass frames and carbon door panels.",
      stats: [
        { label: "Kinematics", value: "Vertical Arch" },
        { label: "Door Type", value: "Gullwing Assembly" },
        { label: "Structure", value: "Carbon Composite" },
      ]
    },
    {
      id: "aero",
      title: "Front Aerodynamic Splitter",
      category: "AERODYNAMIC SCULPTURE",
      image: "/assets/detail_aero.jpg",
      description: "Deep front aerodynamic splitter featuring racing livery accents, engineered to channel underbody air flow.",
      stats: [
        { label: "Aero", value: "Front Splitter Channel" },
        { label: "Accent", value: "Red & Blue Livery" },
        { label: "Material", value: "Gloss Carbon Fiber" },
      ]
    },
  ];

  return (
    <section id="details" className="py-24 bg-[#090b10] border-t border-white/10 relative overflow-hidden">
      
      {/* Ambient Studio Light Beam */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="w-[200%] h-32 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -rotate-12 animate-light-sweep" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-white/5 text-xs font-mono text-hyper-300 uppercase tracking-widest mb-4">
            <ZoomIn className="w-3.5 h-3.5 text-livery-red" />
            <span>OPTICAL CLOSE-UPS</span>
          </div>

          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white uppercase tracking-tight">
            Detail, up close.
          </h2>

          <p className="mt-3 text-hyper-300 text-sm sm:text-base font-light">
            Every millimeter is an exercise in bespoke automotive craftsmanship. Explore key zones captured from the reveal footage.
          </p>
        </div>

        {/* 4-Item Interactive Focus Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Detail Image Viewport */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-hyper-900 shadow-2xl group">
              <img
                src={details[activeDetail].image}
                alt={details[activeDetail].title}
                className="w-full h-full object-cover transition-all duration-500 transform group-hover:scale-105"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4 font-mono text-xs text-white bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                <CircleDot className="w-3 h-3 text-livery-red animate-pulse" />
                <span>ZONE: {details[activeDetail].category}</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-hyper-950/80 backdrop-blur-md border border-white/10">
                <h3 className="font-display font-bold text-xl text-white">
                  {details[activeDetail].title}
                </h3>
                <p className="text-xs text-hyper-300 font-light mt-1 leading-relaxed">
                  {details[activeDetail].description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Tab Selectors */}
          <div className="lg:col-span-5 flex flex-col space-y-3" role="tablist" aria-label="Detail focal zones">
            {details.map((detail, idx) => (
              <button
                key={detail.id}
                role="tab"
                aria-selected={activeDetail === idx}
                onClick={() => setActiveDetail(idx)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex flex-col focus:outline-none focus:ring-2 focus:ring-livery-red ${
                  activeDetail === idx
                    ? 'bg-hyper-800/90 border-livery-red/60 shadow-lg shadow-livery-red/5'
                    : 'bg-hyper-900/40 border-white/10 hover:border-white/20 hover:bg-hyper-850'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-hyper-400">
                    {detail.category}
                  </span>
                  <span className={`font-mono text-xs ${activeDetail === idx ? 'text-livery-red font-bold' : 'text-hyper-500'}`}>
                    0{idx + 1}
                  </span>
                </div>
                
                <h3 className="font-display font-semibold text-base text-white">
                  {detail.title}
                </h3>

                {activeDetail === idx && (
                  <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-3 gap-2 text-left">
                    {detail.stats.map((s) => (
                      <div key={s.label}>
                        <span className="text-[9px] font-mono text-hyper-500 block uppercase">{s.label}</span>
                        <span className="text-[11px] font-mono text-hyper-200 font-medium">{s.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
