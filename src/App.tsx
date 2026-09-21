/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { TriadVisualizer } from './components/TriadVisualizer';
import { MechanicsSection } from './components/MechanicsSection';
import { TechnologySection } from './components/TechnologySection';
import { PractitionersSection } from './components/PractitionersSection';
import { LimitationsSection } from './components/LimitationsSection';
import { DailyLifeSection } from './components/DailyLifeSection';
import { GlobalEventsSection } from './components/GlobalEventsSection';
import { ResonanceSynthesizer } from './components/ResonanceSynthesizer';
import { CampaignExportModal } from './components/CampaignExportModal';
import { Compass, Sparkles, BookOpen, ChevronRight, Zap, Shield, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [isExportOpen, setIsExportOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-800 antialiased selection:bg-amber-100 selection:text-amber-900">
      {/* Top Navigation */}
      <Navigation onOpenExport={() => setIsExportOpen(true)} />

      {/* Hero & Universe Introduction */}
      <section className="border-b border-slate-200/80 bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Official Worldbuilding Compendium</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              The Triquel Homebrew Universe
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 font-medium mt-3 leading-relaxed">
              Where high arcane spellcraft and the Industrial Revolution are the same physical science.
            </p>

            <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
              Reality in Triquel is a standing chord struck across three fundamental vectors: <strong className="text-slate-900">Hylē (Prime Mass)</strong>, <strong className="text-slate-900">Dynamis (Flux Energy)</strong>, and <strong className="text-slate-900">Nous (Noetic Intent)</strong>. Transduced through rare <strong className="text-slate-900">Tricite crystals</strong>, magic powers both living sorcerers and 5,000-ton aerial skyships—under the unforgiving tax of the <strong className="text-slate-900">Law of Triune Conservation</strong>.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">Cosmology</span>
                <span className="text-sm font-bold text-slate-900">The Tri-Harmonic Weave</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">Key Mineral</span>
                <span className="text-sm font-bold text-slate-900">Azure Tricite</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">Current Year</span>
                <span className="text-sm font-bold text-slate-900">Year 125 Confluence</span>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">Global Standoff</span>
                <span className="text-sm font-bold text-slate-900">The Cold Aether War</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        {/* Visualizer: The Triad */}
        <section id="overview" className="scroll-mt-20">
          <TriadVisualizer />
        </section>

        {/* 1. Mechanics: How It Works */}
        <MechanicsSection />

        {/* 2. Key Technological Advancements */}
        <TechnologySection />

        {/* 3. Who Can Use It: Practitioners & Castes */}
        <PractitionersSection />

        {/* 4. Limitations, Costs & Perils */}
        <LimitationsSection />

        {/* 5. Impact on Daily Life */}
        <DailyLifeSection />

        {/* 6. Impact on Global Events */}
        <GlobalEventsSection />

        {/* 7. Interactive Resonance Laboratory */}
        <ResonanceSynthesizer />
      </main>

      {/* Campaign Export Modal */}
      <CampaignExportModal isOpen={isExportOpen} onClose={() => setIsExportOpen(false)} />

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-slate-900">Triquel Homebrew Setting</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono">Canon v3.2</span>
            </div>
            <p>Designed for tabletop roleplaying campaigns, novel worldbuilding, and speculative aethero-mechanics.</p>
          </div>

          <div className="flex items-center gap-4 font-medium">
            <button
              onClick={() => setIsExportOpen(true)}
              className="text-slate-700 hover:text-slate-900 font-semibold"
            >
              Export Campaign Markdown
            </button>
            <span>•</span>
            <a href="#overview" className="hover:text-slate-900">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
