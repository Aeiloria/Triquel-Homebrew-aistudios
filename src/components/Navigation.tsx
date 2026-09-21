import React, { useState, useEffect } from 'react';
import { Compass, BookOpen, Menu, X, Download, Share2, Layers, Cpu, Users, AlertTriangle, Home, Globe, Wand2 } from 'lucide-react';

interface NavigationProps {
  onOpenExport: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenExport }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#mechanics', label: '1. How It Works', icon: Layers },
    { href: '#technology', label: '2. Advancements', icon: Cpu },
    { href: '#practitioners', label: '3. Practitioners', icon: Users },
    { href: '#limitations', label: '4. Limitations', icon: AlertTriangle },
    { href: '#daily-life', label: '5. Daily Life', icon: Home },
    { href: '#global-events', label: '6. Global Events', icon: Globe },
    { href: '#synthesizer', label: 'Resonance Lab', icon: Wand2 },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Title */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center font-black text-base shadow-xs">
            3
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-slate-900 tracking-tight">Triquel</span>
              <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                Homebrew Universe
              </span>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:block">
              The Tri-Harmonic Weave & Aethero-Mechanical Codex
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-medium text-slate-600">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-2.5 py-1.5 rounded-lg hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenExport}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 active:bg-slate-950 transition-colors shadow-xs"
            id="btn-export-dossier"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Lore Dossier</span>
            <span className="sm:hidden">Dossier</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              >
                <Icon className="w-4 h-4 text-slate-500" />
                <span>{link.label}</span>
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};
