import { useEffect, useRef, useState } from 'react';
import { ChevronDown, RotateCcw, Sparkles, Layers, Cpu, Compass, Menu, X } from 'lucide-react';

const TOTAL_FRAMES = 240;

export function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const bitmapsRef = useRef<ImageBitmap[]>([]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // High performance interpolation refs
  const targetFrameRef = useRef(1);
  const currentFrameRef = useRef(1);
  const lastRenderedIntFrameRef = useRef(-1);

  const getFrameUrl = (index: number) => {
    const formatted = String(index).padStart(4, '0');
    return `/assets/frames/frame_${formatted}.jpg`;
  };

  // Convert all images to GPU-resident ImageBitmaps on load for instant 0ms draw times
  useEffect(() => {
    let isCancelled = false;

    async function loadAllFrames() {
      const bitmaps: ImageBitmap[] = new Array(TOTAL_FRAMES);
      let loaded = 0;

      const batchSize = 16;
      for (let i = 1; i <= TOTAL_FRAMES; i += batchSize) {
        if (isCancelled) return;
        const batchPromises: Promise<void>[] = [];

        for (let j = i; j < i + batchSize && j <= TOTAL_FRAMES; j++) {
          const promise = (async (index: number) => {
            try {
              const res = await fetch(getFrameUrl(index));
              const blob = await res.blob();
              const bitmap = await createImageBitmap(blob);
              bitmaps[index - 1] = bitmap;
              loaded++;
              setLoadedCount(loaded);

              if (index === 1) {
                drawBitmap(bitmap);
              }
            } catch (err) {
              console.error(err);
            }
          })(j);

          batchPromises.push(promise);
        }

        await Promise.all(batchPromises);
      }

      if (!isCancelled) {
        bitmapsRef.current = bitmaps;
      }
    }

    loadAllFrames();

    return () => {
      isCancelled = true;
    };
  }, []);

  // Direct GPU blit function using pre-decoded ImageBitmaps
  const drawBitmap = (bitmap: ImageBitmap | undefined) => {
    const canvas = canvasRef.current;
    if (!canvas || !bitmap) return;

    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    // Studio background fill
    ctx.fillStyle = '#060709';
    ctx.fillRect(0, 0, width, height);

    // Aspect ratio positioning
    const imgRatio = bitmap.width / bitmap.height;
    const screenRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (screenRatio > imgRatio) {
      drawHeight = height;
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    } else {
      drawWidth = width;
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(bitmap, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Ultra-Smooth 60/120Hz Animation Loop with LERP
  useEffect(() => {
    let animId: number;

    const renderLoop = () => {
      const target = targetFrameRef.current;
      const current = currentFrameRef.current;

      const diff = target - current;
      if (Math.abs(diff) > 0.001) {
        currentFrameRef.current += diff * 0.12;
        const frameIdx = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(currentFrameRef.current)));

        if (frameIdx !== lastRenderedIntFrameRef.current) {
          const bitmap = bitmapsRef.current[frameIdx - 1];
          if (bitmap) {
            drawBitmap(bitmap);
            lastRenderedIntFrameRef.current = frameIdx;
          }
        }
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  // Optimized Scroll Listener
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const totalScroll = container.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      const scrollFraction = Math.min(Math.max(currentScroll / totalScroll, 0), 1);

      setProgress(scrollFraction);

      const target = Math.min(
        TOTAL_FRAMES,
        Math.max(1, scrollFraction * (TOTAL_FRAMES - 1) + 1)
      );

      targetFrameRef.current = target;
    };

    const handleResize = () => {
      const frameIdx = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(currentFrameRef.current)));
      const bitmap = bitmapsRef.current[frameIdx - 1];
      if (bitmap) drawBitmap(bitmap);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getStageInfo = (pct: number) => {
    if (pct < 0.25) {
      return {
        stageNum: "01",
        eyebrow: "AERODYNAMIC ARCHITECTURE",
        title: "Precision Assembled",
        desc: "Carbon-fiber monocoque in full track posture with active aerodynamics sealed.",
        badge: "CLOSED PROFILE",
        icon: Sparkles,
        specs: [
          { label: "Structure", val: "Carbo-Triax Monocoque" },
          { label: "Aero State", val: "Sealed Ground Effect" },
          { label: "Livery", val: "Signature Tricolor" },
        ]
      };
    } else if (pct < 0.55) {
      return {
        stageNum: "02",
        eyebrow: "KINEMATIC ACTUATION",
        title: "Gullwing Doors Ascend",
        desc: "Precision roof pivot hinges articulate upward, unveiling the bespoke cockpit architecture.",
        badge: "DOORS ELEVATED",
        icon: Compass,
        specs: [
          { label: "Door Type", val: "Gullwing Vertical" },
          { label: "Cockpit", val: "Exposed Linkage" },
          { label: "Seating", val: "Bolstered Shells" },
        ]
      };
    } else if (pct < 0.85) {
      return {
        stageNum: "03",
        eyebrow: "POWERTRAIN CORE",
        title: "Engine Bay Exposed",
        desc: "Rear clamshell arches high over the mid-mounted multi-cylinder powertrain and pushrod suspension.",
        badge: "POWERTRAIN UNVEILED",
        icon: Cpu,
        specs: [
          { label: "Layout", val: "Mid-Rear Twin-Turbo" },
          { label: "Suspension", val: "Pushrod Geometry" },
          { label: "Exhaust", val: "Quad Titanium Core" },
        ]
      };
    } else {
      return {
        stageNum: "04",
        eyebrow: "COMPLETE CHASSIS DISMANTLE",
        title: "Every Layer Revealed",
        desc: "Chassis structural core, exhaust plumbing, and bespoke interior completely uncovered.",
        badge: "FULL DISMANTLE",
        icon: Layers,
        specs: [
          { label: "Monocoque", val: "Fully Accessible" },
          { label: "Kinematics", val: "Full Extension" },
          { label: "Status", val: "Reveal Complete" },
        ]
      };
    }
  };

  const stage = getStageInfo(progress);
  const StageIcon = stage.icon;

  const scrollToStage = (targetPct: number) => {
    const container = containerRef.current;
    if (!container) return;
    const totalScroll = container.scrollHeight - window.innerHeight;
    window.scrollTo({ top: targetPct * totalScroll, behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div ref={containerRef} className="relative bg-hyper-950 text-white font-sans selection:bg-livery-red selection:text-white h-[600vh]">
      
      {/* 1. Preloader Overlay */}
      {loadedCount < 30 && (
        <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-livery-red rounded-full transform -skew-x-12 animate-pulse"></span>
            <span className="w-2 h-6 bg-livery-blue rounded-full transform -skew-x-12 animate-pulse"></span>
          </div>
          <span className="font-display font-bold tracking-[0.3em] uppercase text-sm text-white mb-2">
            INITIALIZING PAGANI REVEAL
          </span>
          <div className="w-48 bg-white/10 h-1 rounded-full overflow-hidden mb-2">
            <div 
              className="bg-gradient-to-r from-livery-blue to-livery-red h-full transition-all duration-150"
              style={{ width: `${(loadedCount / TOTAL_FRAMES) * 100}%` }}
            />
          </div>
          <span className="font-mono text-xs text-hyper-400">
            {loadedCount} / {TOTAL_FRAMES} FRAMES
          </span>
        </div>
      )}

      {/* 2. Fixed Fullscreen Cinematic Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <canvas 
          ref={canvasRef} 
          className="w-full h-full object-cover select-none"
        />
        
        {/* Subtle Ambient Studio Vignette */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(6, 7, 9, 0.85) 100%)'
        }} />
      </div>

      {/* 3. Luxury Automotive Brand Navbar */}
      <header className="fixed top-0 left-0 right-0 z-30 px-6 sm:px-12 py-5 flex items-center justify-between pointer-events-auto bg-gradient-to-b from-black/85 via-black/40 to-transparent backdrop-blur-[2px]">
        
        {/* Brand Logo & Model */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToStage(0)}>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-4 bg-livery-red rounded-full transform -skew-x-12"></span>
            <span className="w-1.5 h-4 bg-livery-blue rounded-full transform -skew-x-12"></span>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-extrabold tracking-[0.25em] text-base uppercase text-white">
              PAGANI
            </span>
            <span className="font-mono text-[9px] tracking-widest text-hyper-400 uppercase -mt-0.5">
              Engineered To Reveal &bull; Atelier Edition
            </span>
          </div>
        </div>

        {/* Center Editorial Links */}
        <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono tracking-widest uppercase text-hyper-300">
          <button 
            onClick={() => scrollToStage(0.05)}
            className={`hover:text-white transition-colors pb-1 border-b-2 ${progress < 0.25 ? 'border-livery-red text-white' : 'border-transparent'}`}
          >
            01 &bull; Assembled
          </button>
          <button 
            onClick={() => scrollToStage(0.4)}
            className={`hover:text-white transition-colors pb-1 border-b-2 ${progress >= 0.25 && progress < 0.6 ? 'border-livery-red text-white' : 'border-transparent'}`}
          >
            02 &bull; Gullwing
          </button>
          <button 
            onClick={() => scrollToStage(0.7)}
            className={`hover:text-white transition-colors pb-1 border-b-2 ${progress >= 0.6 && progress < 0.85 ? 'border-livery-red text-white' : 'border-transparent'}`}
          >
            03 &bull; Powertrain
          </button>
          <button 
            onClick={() => scrollToStage(0.98)}
            className={`hover:text-white transition-colors pb-1 border-b-2 ${progress >= 0.85 ? 'border-livery-red text-white' : 'border-transparent'}`}
          >
            04 &bull; Full Reveal
          </button>
        </nav>

        {/* Right Menu Button */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-white transition-colors focus:outline-none flex items-center gap-2"
            aria-label="Toggle navigation menu"
          >
            <span className="hidden sm:inline font-mono text-xs uppercase tracking-wider text-hyper-300">Menu</span>
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Mobile & Fullscreen Slide Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-2xl flex flex-col justify-between p-8 sm:p-12 animate-fadeIn pointer-events-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <span className="font-display font-bold text-lg uppercase tracking-widest text-white">PAGANI &bull; ATELIER</span>
            <button onClick={() => setMenuOpen(false)} className="p-2 rounded-full bg-white/10 text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto max-w-xl">
            <span className="text-xs font-mono text-livery-red tracking-widest uppercase">Select Reveal Phase</span>
            <button onClick={() => scrollToStage(0.05)} className="text-left font-display font-bold text-2xl sm:text-3xl text-white hover:text-livery-red transition-colors flex items-center justify-between group">
              <span>01 &bull; Baseline Aerodynamics</span>
              <span className="text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">Closed Profile &rarr;</span>
            </button>
            <button onClick={() => scrollToStage(0.4)} className="text-left font-display font-bold text-2xl sm:text-3xl text-white hover:text-livery-red transition-colors flex items-center justify-between group">
              <span>02 &bull; Gullwing Actuation</span>
              <span className="text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">Cockpit Reveal &rarr;</span>
            </button>
            <button onClick={() => scrollToStage(0.7)} className="text-left font-display font-bold text-2xl sm:text-3xl text-white hover:text-livery-red transition-colors flex items-center justify-between group">
              <span>03 &bull; Powertrain Unveiled</span>
              <span className="text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">Engine Core &rarr;</span>
            </button>
            <button onClick={() => scrollToStage(0.98)} className="text-left font-display font-bold text-2xl sm:text-3xl text-white hover:text-livery-red transition-colors flex items-center justify-between group">
              <span>04 &bull; Complete Dismantle</span>
              <span className="text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity">Chassis Exposed &rarr;</span>
            </button>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-hyper-400">
            <span>Pagani Hypercar Reveal Experience</span>
            <span>&copy; {new Date().getFullYear()}</span>
          </div>
        </div>
      )}

      {/* 4. Interactive Floating Editorial HUD Bound to Scroll Progress */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-6 sm:p-12">
        
        {/* Top Story Callout Box */}
        <div className="pt-20 max-w-xl transition-all duration-700">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/15 bg-black/70 backdrop-blur-md text-xs font-mono text-hyper-300 uppercase tracking-widest mb-3 shadow-2xl">
            <StageIcon className="w-3.5 h-3.5 text-livery-red" />
            <span>{stage.eyebrow}</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.05] drop-shadow-2xl">
            {stage.title}
          </h1>

          <p className="text-hyper-300 text-sm sm:text-base font-light mt-3 max-w-md bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 leading-relaxed shadow-2xl">
            {stage.desc}
          </p>

          {/* Real-time Dynamic Spec Highlights for the Current Phase */}
          <div className="mt-4 grid grid-cols-3 gap-2 max-w-md">
            {stage.specs.map((s) => (
              <div key={s.label} className="bg-black/50 backdrop-blur-sm border border-white/10 p-2 rounded-lg">
                <span className="text-[9px] font-mono text-hyper-500 uppercase block">{s.label}</span>
                <span className="text-[11px] font-mono text-white font-medium truncate block">{s.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Floating Telemetry & Scroll Progress Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 w-full">
          
          {/* Telemetry Progress Pill */}
          <div className="bg-black/75 backdrop-blur-md p-4 rounded-xl border border-white/15 max-w-sm w-full shadow-2xl">
            <div className="flex items-center justify-between text-xs font-mono text-hyper-400 mb-2">
              <span className="text-white font-medium flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-livery-red animate-pulse" />
                {stage.badge}
              </span>
              <span className="text-hyper-200">PHASE {stage.stageNum} / 04</span>
            </div>
            
            <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-2">
              <div 
                className="bg-gradient-to-r from-livery-blue via-livery-red to-white h-full transition-all duration-150 ease-out rounded-full"
                style={{ width: `${progress * 100}%` }}
              />
            </div>

            <div className="flex justify-between text-[9px] font-mono text-hyper-500">
              <span>01 ASSEMBLED</span>
              <span>SCROLL TO UNVEIL</span>
              <span>04 FULL REVEAL</span>
            </div>
          </div>

          {/* Scroll Action Cue */}
          {progress < 0.95 && (
            <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-mono text-hyper-200 shadow-xl animate-bounce self-center sm:self-auto">
              <ChevronDown className="w-4 h-4 text-livery-red" />
              <span>SCROLL TO REVEAL LAYERS</span>
            </div>
          )}

          {progress >= 0.95 && (
            <button
              onClick={() => scrollToStage(0)}
              className="pointer-events-auto flex items-center gap-2 px-6 py-3 rounded-full bg-livery-red hover:bg-red-600 text-white font-display font-bold text-xs uppercase tracking-widest shadow-2xl transition-all active:scale-95 self-center sm:self-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Replay Sequence</span>
            </button>
          )}

        </div>

      </div>

    </div>
  );
}

export default App;
