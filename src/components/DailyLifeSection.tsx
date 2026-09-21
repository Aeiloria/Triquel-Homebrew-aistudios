import React, { useState } from 'react';
import { DAILY_LIFE_SPHERES, DailyLifeSphere } from '../data/triquelUniverseData';
import { Home, Train, Stethoscope, Briefcase, ArrowRight, Lightbulb, AlertCircle } from 'lucide-react';

export const DailyLifeSection: React.FC = () => {
  const [activeDomain, setActiveDomain] = useState<string>(DAILY_LIFE_SPHERES[0].id);

  const getDomainIcon = (id: string) => {
    switch (id) {
      case 'domestic': return Home;
      case 'transport': return Train;
      case 'medicine': return Stethoscope;
      default: return Briefcase;
    }
  };

  const currentSphere = DAILY_LIFE_SPHERES.find(s => s.id === activeDomain) || DAILY_LIFE_SPHERES[0];

  return (
    <section id="daily-life" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Home className="w-3.5 h-3.5 text-slate-700" />
          <span>Civilian Experience</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Impact on Daily Life: The Domestic & Civic Transformation
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          The Tri-Harmonic revolution reshaped the rhythm of everyday existence. From the morning tea boiled on an acoustic stone 
          to suspended monorails crossing cloud-shrouded valleys, magic became as routine as running tap water.
        </p>
      </div>

      {/* Domain Switcher Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {DAILY_LIFE_SPHERES.map((sphere) => {
          const Icon = getDomainIcon(sphere.id);
          const isActive = activeDomain === sphere.id;

          return (
            <button
              key={sphere.id}
              onClick={() => setActiveDomain(sphere.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isActive
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-600'}`} />
                <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-slate-200' : 'text-slate-500'}`}>
                  Sphere
                </span>
              </div>
              <h3 className="text-sm font-bold truncate">{sphere.domain}</h3>
            </button>
          );
        })}
      </div>

      {/* Main Comparative View */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="border-b border-slate-100 pb-4">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
            Societal Evolution Analysis
          </span>
          <h3 className="text-xl font-bold text-slate-900 mt-1">{currentSphere.domain}</h3>
        </div>

        {/* Before vs After Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Pre-Confluence */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block">
              Pre-Confluence (Agrarian / Primitive Magic)
            </span>
            <p className="text-xs text-slate-700 leading-relaxed">
              {currentSphere.preConfluence}
            </p>
          </div>

          {/* Post-Confluence */}
          <div className="p-5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-800 block">
              Post-Confluence (Aethero-Mechanical Era)
            </span>
            <p className="text-xs text-emerald-950 leading-relaxed">
              {currentSphere.postConfluence}
            </p>
          </div>
        </div>

        {/* Highlight Artifact & Unforeseen Consequence */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div className="p-4 rounded-lg bg-indigo-50/60 border border-indigo-100 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 block mb-1">
                Ubiquitous Everyday Artifact
              </span>
              <p className="text-xs text-indigo-950 leading-relaxed">
                {currentSphere.commonArtifact}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-amber-50/60 border border-amber-200 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 block mb-1">
                Unforeseen Social Consequence
              </span>
              <p className="text-xs text-amber-950 leading-relaxed">
                {currentSphere.unforeseenConsequence}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Snapshot of a Typical Citizen's Day */}
      <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
          A Day in the Life of a Citizen of the Zephyrian Freehold
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-lg bg-white border border-slate-200">
            <span className="font-mono font-bold text-slate-500 block mb-1">06:30 — Morning Awakening</span>
            <p className="text-slate-600">The bedside acoustic chime wakes the resident with a gentle resonant hum, simultaneously turning on the thermal plate for chicory tea.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-white border border-slate-200">
            <span className="font-mono font-bold text-slate-500 block mb-1">08:00 — The Skyway Commute</span>
            <p className="text-slate-600">Boarding the suspended "Strand-Runner" monorail. Commuters check glowing copper-plate newspapers refreshed via Noetic telegraph.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-white border border-slate-200">
            <span className="font-mono font-bold text-slate-500 block mb-1">13:00 — Smokeless Shift</span>
            <p className="text-slate-600">Operating an acoustic loom that weaves fireproof mineral silk. Wearers monitor their wrist dosimeters for stray crystal resonance.</p>
          </div>
          <div className="p-3.5 rounded-lg bg-white border border-slate-200">
            <span className="font-mono font-bold text-slate-500 block mb-1">20:00 — Dusk & Lumina</span>
            <p className="text-slate-600">Streets light up in warm amber glow from crystal filaments. Neighborhood watch activates municipal damping wards for peaceful sleep.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
