import React, { useState, useEffect, useRef } from 'react';
import { Sliders, MoveHorizontal, Play, Pause } from 'lucide-react';

export const InteractiveScrub: React.FC = () => {
  const [frameIndex, setFrameIndex] = useState(1);
  const [isAutoScrubbing, setIsAutoScrubbing] = useState(false);
  const autoPlayIntervalRef = useRef<number | null>(null);
  const totalFrames = 100;

  // Format frame number with 3 digits
  const getFramePath = (idx: number) => {
    const padded = String(idx).padStart(3, '0');
    return `/assets/frames/frame_${padded}.jpg`;
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsAutoScrubbing(false);
    if (autoPlayIntervalRef.current) clearInterval(autoPlayIntervalRef.current);
    setFrameIndex(Number(e.target.value));
  };

  const toggleAutoScrub = () => {
    if (isAutoScrubbing) {
      setIsAutoScrubbing(false);
      if (autoPlayIntervalRef.current) clearInterval(autoPlayIntervalRef.current);
    } else {
      setIsAutoScrubbing(true);
    }
  };

  useEffect(() => {
    if (isAutoScrubbing) {
      autoPlayIntervalRef.current = window.setInterval(() => {
        setFrameIndex((prev) => (prev >= totalFrames ? 1 : prev + 1));
      }, 100);
    } else {
      if (autoPlayIntervalRef.current) clearInterval(autoPlayIntervalRef.current);
    }

    return () => {
      if (autoPlayIntervalRef.current) clearInterval(autoPlayIntervalRef.current);
    };
  }, [isAutoScrubbing]);

  // Preload adjacent frames
  useEffect(() => {
    const preloadAhead = Math.min(frameIndex + 10, totalFrames);
    for (let i = frameIndex; i <= preloadAhead; i++) {
      const img = new Image();
      img.src = getFramePath(i);
    }
  }, [frameIndex]);

  const getStageDescription = (idx: number) => {
    if (idx < 20) return { title: "CLOSED MONOCOQUE", desc: "Aerodynamic baseline with flush carbon clamshell panels." };
    if (idx < 50) return { title: "KINEMATIC ACTUATION", desc: "Front clamshell and gullwing doors elevating simultaneously." };
    if (idx < 75) return { title: "EXPOSED POWERTRAIN", desc: "Rear engine cover fully arched over the multi-cylinder block." };
    return { title: "REVEAL COMPLETED", desc: "Chassis structural core and cockpit architecture fully visible." };
  };

  const stage = getStageDescription(frameIndex);

  return (
    <section id="interactive-scrub" className="py-20 bg-[#0a0c10] border-y border-white/10 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-carbon-mesh opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-livery-blue/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-livery-red/30 bg-livery-red/10 text-livery-red text-xs font-mono mb-3">
            <Sliders className="w-3.5 h-3.5" />
            <span>INTERACTIVE TIMELINE CONTROL</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight uppercase">
            Scrub Every Millimeter of the Reveal
          </h2>
          <p className="text-hyper-300 text-sm sm:text-base mt-2 font-light">
            Drag the mechanical slider below to advance or reverse the dismantling sequence frame-by-frame.
          </p>
        </div>

        {/* Interactive Scrub Canvas Frame */}
        <div className="max-w-4xl mx-auto bg-hyper-900/80 rounded-2xl border border-white/15 p-4 sm:p-6 backdrop-blur-xl shadow-2xl">
          
          {/* Header Bar within scrubber */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-livery-blue"></span>
              <span className="text-white font-semibold">{stage.title}</span>
            </div>
            <div className="flex items-center gap-4 text-hyper-400">
              <span>FRAME: <strong className="text-white">{String(frameIndex).padStart(3, '0')}</strong> / {totalFrames}</span>
              <button 
                onClick={toggleAutoScrub}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-white/20 bg-white/5 hover:bg-white/10 text-hyper-200 transition-colors focus:outline-none focus:ring-1 focus:ring-livery-red"
              >
                {isAutoScrubbing ? (
                  <>
                    <Pause className="w-3 h-3 text-livery-red" />
                    <span>PAUSE PLAYBACK</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3 h-3 text-white" />
                    <span>AUTO SCRUB</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Interactive Frame Viewer */}
          <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-black/60 border border-white/10 select-none flex items-center justify-center">
            <img 
              src={getFramePath(frameIndex)} 
              alt={`Reveal animation step ${frameIndex}`}
              className="w-full h-full object-contain pointer-events-none"
              loading="eager"
            />
            
            {/* Live Status Badge Floating in Stage */}
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-md bg-black/75 backdrop-blur-md border border-white/15 p-3 rounded-lg text-left shadow-lg">
              <p className="text-xs text-white font-medium">{stage.title}</p>
              <p className="text-[11px] text-hyper-300 font-light mt-0.5 leading-snug">{stage.desc}</p>
            </div>
          </div>

          {/* Mechanical Range Scrubber Slider */}
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-hyper-400">
              <span className="flex items-center gap-1.5">
                <MoveHorizontal className="w-3.5 h-3.5 text-livery-red" />
                <span>0.0s (Closed)</span>
              </span>
              <span className="text-[11px] text-hyper-500 uppercase">Interactive Scrubbing</span>
              <span>10.0s (Full Reveal)</span>
            </div>

            <div className="relative py-2">
              <input
                type="range"
                min="1"
                max={totalFrames}
                value={frameIndex}
                onChange={handleSliderChange}
                aria-label="Reveal timeline scrubber"
                className="w-full h-3 bg-hyper-800 rounded-lg appearance-none cursor-pointer accent-livery-red focus:outline-none focus:ring-2 focus:ring-livery-red/50 shadow-inner"
              />
            </div>
            
            <div className="flex justify-between px-1 text-[10px] font-mono text-hyper-500">
              <span>● Assembly Start</span>
              <span>● Door Lift</span>
              <span>● Clamshell Arch</span>
              <span>● Powertrain Exposed</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
