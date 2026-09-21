import React, { useState } from 'react';
import { TIMELINE_CHRONICLES, TimelineEvent } from '../data/triquelUniverseData';
import { Globe, Calendar, Shield, Flag, AlertTriangle, ArrowRight } from 'lucide-react';

export const GlobalEventsSection: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<string>(TIMELINE_CHRONICLES[2].year); // Default to Great Schism

  const activeEvent = TIMELINE_CHRONICLES.find(e => e.year === selectedYear) || TIMELINE_CHRONICLES[0];

  return (
    <section id="global-events" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Globe className="w-3.5 h-3.5 text-slate-700" />
          <span>Geopolitics & History</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Impact on Global Events: The Chronicle of Nations
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          The mastery of the Tri-Harmonic Weave triggered world wars, erased continental landmasses, and created a fragile modern cold war 
          over the planet’s dwindling crystal reserves.
        </p>
      </div>

      {/* Interactive Timeline Strip */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-700" />
            <span>Epoch Timeline Navigator</span>
          </span>
          <span className="text-xs font-mono text-slate-400">Click an era to inspect historical turning point</span>
        </div>

        {/* Timeline Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {TIMELINE_CHRONICLES.map((evt) => {
            const isSelected = selectedYear === evt.year;
            return (
              <button
                key={evt.year}
                onClick={() => setSelectedYear(evt.year)}
                className={`p-3.5 rounded-lg border text-left transition-all ${
                  isSelected
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 hover:bg-white text-slate-800'
                }`}
              >
                <span className={`text-[11px] font-mono font-bold block mb-1 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`}>
                  {evt.year}
                </span>
                <h4 className="text-xs font-bold truncate">{evt.title}</h4>
                <span className={`text-[10px] block mt-1 ${isSelected ? 'text-slate-300' : 'text-slate-400'}`}>
                  {evt.era}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Event Dossier */}
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 mt-4 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-mono text-xs font-bold text-amber-700 px-2 py-0.5 rounded bg-amber-50 border border-amber-200">
                  {activeEvent.year}
                </span>
                <span className="text-xs px-2 py-0.5 rounded bg-slate-200 text-slate-700 font-semibold">
                  {activeEvent.impactLevel} Scope
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">{activeEvent.title}</h3>
              <p className="text-xs text-slate-500 font-medium">{activeEvent.era}</p>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap self-start sm:self-auto">
              {activeEvent.factionsInvolved.map((faction, idx) => (
                <span key={idx} className="text-[11px] font-mono px-2 py-1 rounded bg-white border border-slate-200 text-slate-700">
                  {faction}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div>
              <span className="font-bold uppercase tracking-wider text-slate-900 block mb-1 text-[11px]">
                Historical Summary & Event Dynamic:
              </span>
              <p className="text-slate-700 leading-relaxed bg-white p-4 rounded-lg border border-slate-200">
                {activeEvent.summary}
              </p>
            </div>

            <div>
              <span className="font-bold uppercase tracking-wider text-slate-900 block mb-1 text-[11px]">
                Enduring Civilizational Legacy:
              </span>
              <p className="text-slate-700 leading-relaxed bg-white p-4 rounded-lg border border-slate-200">
                {activeEvent.legacy}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Geopolitical Factions Breakdown */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Dominant Global Powers of the Modern Era</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                Industrial Hegemony
              </span>
              <Flag className="w-4 h-4 text-amber-700" />
            </div>
            <h4 className="text-base font-bold text-slate-900">The Iron Concordat</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              A coalition of industrial factory cities and mining baronies. They reject natural mysticism in favor of standardized patents, high-pressure aether pipelines, and steam-arcane dreadnought fleets.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">
              Doctrine: "Standardize the Weave; Enchain the Storm."
            </div>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                Naturalist League
              </span>
              <Flag className="w-4 h-4 text-emerald-700" />
            </div>
            <h4 className="text-base font-bold text-slate-900">The Sylvan Synod</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Biomancers and druidic natural adepts who believe mechanical conduits corrupt the soul. They cultivate living resonant groves, bio-engineered mounts, and photosynthetic crystal chrysalises.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">
              Doctrine: "The Flesh is the Only Sacred Conductor."
            </div>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded">
                Security Directorate
              </span>
              <Shield className="w-4 h-4 text-indigo-700" />
            </div>
            <h4 className="text-base font-bold text-slate-900">The Inquisitorial Directorate</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Supranational treaty enforcers operating with absolute jurisdiction. Armed with Null-Resonance arrays, they hunt down rogue Scions, quarantine Null-Slag dumps, and police the borders of the Mute Expanse.
            </p>
            <div className="text-[11px] font-mono text-slate-500 pt-2 border-t border-slate-100">
              Doctrine: "Entropy Waits for None. Enforce the Chord."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
