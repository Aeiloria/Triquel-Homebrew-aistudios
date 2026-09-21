import React, { useState } from 'react';
import { ARCANOTECH_ADVANCEMENTS, ArcanotechAdvancement } from '../data/triquelUniverseData';
import { Cpu, Wind, MessageSquare, Shield, Wrench, HeartPulse, ChevronDown, ChevronUp, AlertOctagon, Fuel, Factory } from 'lucide-react';

export const TechnologySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>('chrono-engine');

  const categories = [
    { id: 'all', label: 'All Breakthroughs' },
    { id: 'propulsion', label: 'Propulsion & Engines' },
    { id: 'communication', label: 'Communication' },
    { id: 'biomancy', label: 'Biomancy & Chirurgery' },
    { id: 'metallurgy', label: 'Acoustic Metallurgy' },
    { id: 'defense', label: 'Defensive Enclosures' },
  ];

  const filtered = selectedCategory === 'all'
    ? ARCANOTECH_ADVANCEMENTS
    : ARCANOTECH_ADVANCEMENTS.filter(item => item.category === selectedCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'propulsion': return Wind;
      case 'communication': return MessageSquare;
      case 'defense': return Shield;
      case 'metallurgy': return Wrench;
      case 'biomancy': return HeartPulse;
      default: return Cpu;
    }
  };

  return (
    <section id="technology" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Factory className="w-3.5 h-3.5 text-slate-700" />
          <span>Industrial Revolution</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Key Technological Advancements: The Aethero-Mechanical Era
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          The invention of mechanical resonators transformed Triquel from an agrarian world of isolated wizards into a sprawling 
          interconnected civilization of skyships, instantaneous telegraphs, and smokeless foundries.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-2 pb-2">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedCategory === cat.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Cards List */}
      <div className="space-y-4">
        {filtered.map((item) => {
          const Icon = getCategoryIcon(item.category);
          const isExpanded = expandedId === item.id;

          return (
            <div
              key={item.id}
              className={`bg-white rounded-xl border transition-all ${
                isExpanded ? 'border-slate-800 shadow-md ring-1 ring-slate-800' : 'border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              {/* Header Row */}
              <div
                onClick={() => setExpandedId(isExpanded ? null : item.id)}
                className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between cursor-pointer gap-4"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-slate-100 text-slate-800 mt-1 sm:mt-0 shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">{item.title}</h3>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {item.era}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">{item.subtitle}</p>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.coreMechanism}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
                  <div className="text-right hidden sm:block">
                    <span className="text-[11px] font-medium text-slate-500 block">Lead Developer</span>
                    <span className="text-xs font-bold text-slate-800">{item.inventorOrGuild}</span>
                  </div>
                  <div className="p-1 rounded-full text-slate-400 hover:text-slate-600 bg-slate-50">
                    {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </div>
              </div>

              {/* Expanded Specs Details */}
              {isExpanded && (
                <div className="px-5 pb-6 sm:px-6 sm:pb-6 pt-2 border-t border-slate-100 space-y-6 text-xs">
                  {/* Schematic Specs Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-lg bg-slate-50 border border-slate-200">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Primary Vector</span>
                      <span className="font-semibold text-slate-800">{item.schematicDetails.primaryVector}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Secondary Vector</span>
                      <span className="font-semibold text-slate-800">{item.schematicDetails.secondaryVector}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Efficiency Rating</span>
                      <span className="font-mono font-bold text-emerald-700">{item.schematicDetails.efficiencyRating}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Maintenance Protocol</span>
                      <span className="font-medium text-slate-700">{item.schematicDetails.maintenanceCycle}</span>
                    </div>
                  </div>

                  {/* Operational Mechanism & Fuel */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-slate-600" />
                        <span>Core Physical Mechanism</span>
                      </h4>
                      <p className="text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                        {item.coreMechanism}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5">
                        <Fuel className="w-3.5 h-3.5 text-amber-600" />
                        <span>Fuel Source & Energy Cycle</span>
                      </h4>
                      <p className="text-slate-600 leading-relaxed bg-white p-3 rounded-lg border border-slate-100">
                        {item.powerFuel}
                      </p>
                    </div>
                  </div>

                  {/* Daily & Military Impact */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-lg bg-emerald-50/60 border border-emerald-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-900 block mb-1">
                        Impact on Daily Civilian Life
                      </span>
                      <p className="text-emerald-950 leading-relaxed">{item.dailyImpact}</p>
                    </div>

                    <div className="p-4 rounded-lg bg-indigo-50/60 border border-indigo-100">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-900 block mb-1">
                        Impact on Warfare & Geopolitics
                      </span>
                      <p className="text-indigo-950 leading-relaxed">{item.militaryImpact}</p>
                    </div>
                  </div>

                  {/* Redline Hazard */}
                  <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3">
                    <AlertOctagon className="w-4 h-4 text-red-600 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-red-900 text-xs block mb-0.5">Critical Operational Hazard:</span>
                      <span className="text-red-800 leading-relaxed text-[11px]">{item.operationalRisk}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
