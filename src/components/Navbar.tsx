import React, { useState, useEffect } from 'react';
import { Menu, X, Play } from 'lucide-react';

interface NavbarProps {
  onReplayHero: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReplayHero }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'The Reveal', href: '#reveal' },
    { label: 'Engineering', href: '#engineering' },
    { label: 'Architecture', href: '#interactive-toggle' },
    { label: 'Details', href: '#details' },
    { label: 'Perspectives', href: '#perspectives' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-hyper-950/90 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl' 
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left: Brand Wordmark / Placeholder */}
        <a 
          href="#reveal" 
          className="group flex items-center space-x-3 text-white transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-livery-red rounded-md p-1"
        >
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-4 bg-livery-red rounded-full transform -skew-x-12"></span>
            <span className="w-1.5 h-4 bg-livery-blue rounded-full transform -skew-x-12"></span>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-bold tracking-[0.25em] text-sm uppercase text-white">
              [MODEL NAME]
            </span>
            <span className="font-mono text-[9px] tracking-widest text-hyper-400 uppercase -mt-0.5">
              Chassis Reveal Campaign
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase font-medium tracking-[0.18em] text-hyper-300 hover:text-white transition-colors relative py-1 focus:outline-none focus:ring-1 focus:ring-livery-red rounded after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-livery-red hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="hidden sm:flex items-center space-x-3">
          <button
            onClick={onReplayHero}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 text-white font-medium text-xs tracking-wider uppercase backdrop-blur-sm transition-all duration-200 group active:scale-95 focus:outline-none focus:ring-2 focus:ring-livery-red"
            aria-label="Replay the hero reveal video"
          >
            <Play className="w-3.5 h-3.5 fill-current text-livery-red group-hover:scale-110 transition-transform" />
            <span>Watch Reveal</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-hyper-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-livery-red"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-4 pb-6 bg-hyper-950/95 border-b border-white/10 backdrop-blur-xl animate-fadeIn">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium tracking-widest uppercase text-hyper-200 hover:text-white py-2 border-b border-white/5 focus:outline-none focus:text-livery-red"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onReplayHero();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-livery-red/90 text-white font-medium text-xs tracking-widest uppercase focus:outline-none focus:ring-2 focus:ring-white"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Replay The Reveal</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
