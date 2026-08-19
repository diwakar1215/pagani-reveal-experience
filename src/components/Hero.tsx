import React, { useRef, useState, useEffect } from 'react';
import { Play, RotateCcw, ArrowRight, SlidersHorizontal } from 'lucide-react';

interface HeroProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
}

export const Hero: React.FC<HeroProps> = ({ videoRef }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [hasEnded, setHasEnded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isScrollScrubActive, setIsScrollScrubActive] = useState(false);
  const heroSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleMotionPreference = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleMotionPreference);

    const video = videoRef.current;
    if (!video) return;

    if (mediaQuery.matches) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const handleTimeUpdate = () => {
      if (video.duration && !isScrollScrubActive) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setHasEnded(true);
    };

    const handlePlay = () => {
      setIsPlaying(true);
      setHasEnded(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    // Initial clean pass
    video.play().catch(() => {
      setIsPlaying(false);
    });

    return () => {
      mediaQuery.removeEventListener('change', handleMotionPreference);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, [videoRef, isScrollScrubActive]);

  // Native Video Scroll-linked Scrubbing (Section 3 of refined plan)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      const section = heroSectionRef.current;
      const video = videoRef.current;
      if (!section || !video || !video.duration) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // When section is scrolling through the top half of the screen
      if (rect.top <= 0 && rect.bottom >= windowHeight / 2) {
        setIsScrollScrubActive(true);
        video.pause();
        const totalScrollable = rect.height - windowHeight / 2;
        const currentScroll = Math.abs(rect.top);
        const scrollFraction = Math.min(Math.max(currentScroll / totalScrollable, 0), 1);
        
        video.currentTime = scrollFraction * video.duration;
        setProgress(scrollFraction * 100);
      } else if (rect.top > 0) {
        setIsScrollScrubActive(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [videoRef, prefersReducedMotion]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  return (
    <section 
      id="reveal" 
      ref={heroSectionRef}
      className="relative min-h-[110vh] flex flex-col justify-between pt-24 pb-16 overflow-hidden bg-gradient-to-b from-hyper-950 via-[#0e1117] to-hyper-900"
    >
      {/* Studio Lighting Vignette Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-white/[0.04] rounded-full blur-[140px]" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-livery-blue/[0.07] rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-livery-red/[0.07] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col justify-center">
        
        {/* Top Eyebrow & Hero Headline */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-livery-red animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.25em] text-hyper-300 uppercase">
              [MARQUE / MODEL NAME]
            </span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white uppercase leading-[1.08] mb-4">
            Precision, <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-hyper-200 to-hyper-400">exposed.</span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-hyper-300 max-w-xl mx-auto font-light leading-relaxed">
            Every panel opens to reveal the engineering behind the drive.
          </p>
        </div>

        {/* Cinematic Video Stage Frame */}
        <div className="relative max-w-5xl mx-auto w-full group">
          
          <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-studio-darkBg shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            
            {/* Non-numeric, Non-claim HUD Badges */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-hyper-900/90 border-b border-white/10 text-xs font-mono text-hyper-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1.5 text-white font-medium">
                  <span className="w-2 h-2 rounded-full bg-livery-red"></span>
                  {isScrollScrubActive ? 'SCROLL SCRUB ACTIVE' : 'LIVE REVEAL'}
                </span>
                <span className="hidden sm:inline text-hyper-500">|</span>
                <span className="hidden sm:inline text-hyper-400">STUDIO CAPTURE</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-hyper-300">
                  {isScrollScrubActive ? 'INTERACTIVE SCRUB' : isPlaying ? 'ACTIVE DISMANTLE' : hasEnded ? 'ASSEMBLED HERO' : 'PAUSED'}
                </span>
                <span className="text-white bg-white/10 px-2 py-0.5 rounded text-[10px]">
                  PANEL 03 / 06
                </span>
              </div>
            </div>

            {/* Video Container with Aspect Ratio */}
            <div className="relative aspect-[16/9] w-full bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src="/assets/reveal_hero.mp4"
                poster="/assets/car_closed_hero.jpg"
                playsInline
                muted
                autoPlay={!prefersReducedMotion}
                preload="metadata"
                className="w-full h-full object-cover select-none"
                aria-label="Hypercar dismantling and reveal video"
              />

              {/* Studio Floor Reflection Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

              {/* Play / Replay Overlay Button when paused or ended */}
              {(!isPlaying || hasEnded) && !isScrollScrubActive && (
                <button
                  onClick={hasEnded ? handleReplay : handleTogglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all hover:bg-black/30 group/btn focus:outline-none focus:ring-2 focus:ring-livery-red"
                  aria-label={hasEnded ? "Replay the reveal" : "Play the reveal"}
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center text-white shadow-2xl group-hover/btn:scale-110 group-hover/btn:bg-livery-red/90 group-hover/btn:border-livery-red transition-all duration-300">
                    {hasEnded ? (
                      <RotateCcw className="w-7 h-7" />
                    ) : (
                      <Play className="w-7 h-7 fill-current ml-1" />
                    )}
                  </div>
                </button>
              )}
            </div>

            {/* Playback Control Bar */}
            <div className="bg-hyper-900/95 border-t border-white/10 px-4 py-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? "Pause reveal video" : "Play reveal video"}
                  className="p-1.5 rounded-lg text-hyper-300 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus:ring-1 focus:ring-livery-red"
                >
                  {isPlaying ? (
                    <span className="text-xs font-mono font-bold tracking-wider px-1">PAUSE</span>
                  ) : (
                    <Play className="w-4 h-4 fill-current text-livery-red" />
                  )}
                </button>

                <button
                  onClick={handleReplay}
                  aria-label="Replay reveal from start"
                  className="p-1.5 rounded-lg text-hyper-300 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5 text-xs font-mono focus:outline-none focus:ring-1 focus:ring-livery-red"
                  title="Replay from start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">REPLAY</span>
                </button>
              </div>

              {/* Progress Indicator */}
              <div className="flex-1 max-w-md mx-2">
                <div 
                  className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden" 
                  role="progressbar" 
                  aria-valuenow={Math.round(progress)} 
                  aria-valuemin={0} 
                  aria-valuemax={100}
                >
                  <div 
                    className="bg-gradient-to-r from-livery-blue via-livery-red to-white h-full transition-all duration-100 ease-linear rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="text-[11px] font-mono text-hyper-400 flex items-center gap-1.5">
                {isScrollScrubActive && <SlidersHorizontal className="w-3 h-3 text-livery-red animate-pulse" />}
                <span>{isScrollScrubActive ? 'SCROLL LINKED' : 'REVEAL PASS'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hero CTAs */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#interactive-scrub"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-white text-hyper-950 font-display font-semibold text-sm uppercase tracking-wider hover:bg-hyper-100 transition-all duration-200 shadow-xl hover:shadow-white/20 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-livery-red"
          >
            <span>Watch the reveal &rarr;</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#engineering"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-display font-medium text-sm uppercase tracking-wider backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-livery-red"
          >
            <span>Discover the build</span>
          </a>
        </div>

        {/* Verified Visual Indicators */}
        <div className="mt-12 grid grid-cols-3 max-w-xl mx-auto border-t border-white/10 pt-6 text-center text-xs font-mono text-hyper-400">
          <div className="flex flex-col items-center">
            <span className="text-white font-medium mb-1">GULLWING</span>
            <span className="text-[10px] text-hyper-500">Articulated Openings</span>
          </div>
          <div className="flex flex-col items-center border-x border-white/10 px-2">
            <span className="text-white font-medium mb-1">[ENGINE / DRIVETRAIN]</span>
            <span className="text-[10px] text-hyper-500">Exposed Multi-Cylinder Bay</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-white font-medium mb-1">COMPOSITE</span>
            <span className="text-[10px] text-hyper-500">Gloss Carbon Weave</span>
          </div>
        </div>

      </div>
    </section>
  );
};
