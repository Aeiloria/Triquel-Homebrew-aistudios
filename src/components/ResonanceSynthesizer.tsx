import React, { useState } from 'react';
import { PRESET_FORMULAS, SynthesizerFormula } from '../data/triquelUniverseData';
import { Sparkles, Cpu, Layers, Radio, AlertOctagon, Check, ArrowRight, Wand2, RefreshCw } from 'lucide-react';

export const ResonanceSynthesizer: React.FC = () => {
  const primeOptions = [
    'Ferrous Adamantine Core',
    'Cultured Bio-Collagen Lattice',
    'Crystalline Ground Anchor',
    'Orichalcum Clockwork Spherical Shell',
    'Refined Bismuth-Quartz Prisms',
    'Liquid Mercury Thermic Reservoir'
  ];

  const fluxOptions = [
    'Acoustic Shockwave (Supersonic)',
    'Cellular Vibrational Thermal Bath',
    'Graviton Polarity Inversion',
    'Electrostatic Hover-Current',
    'Thermodynamic Absolute-Zero Siphon',
    'High-Frequency Arc-Discharge'
  ];

  const noeticOptions = [
    'Predictive Targeting Reticle',
    'Somatic Memory Template (DNA Echo)',
    'Spatial Vector Imprint',
    'Intruder Intent Sentry Script',
    'Sympathetic Entangled Memory Node',
    'Cognitive Panic Dampening Array'
  ];

  const [selectedPrime, setSelectedPrime] = useState<string>(primeOptions[0]);
  const [selectedFlux, setSelectedFlux] = useState<string>(fluxOptions[0]);
  const [selectedNoetic, setSelectedNoetic] = useState<string>(noeticOptions[0]);

  const loadPreset = (preset: SynthesizerFormula) => {
    setSelectedPrime(preset.primeInput);
    setSelectedFlux(preset.fluxInput);
    setSelectedNoetic(preset.noeticInput);
  };

  // Check if current selection matches any preset formula
  const matchingPreset = PRESET_FORMULAS.find(
    p => p.primeInput === selectedPrime && p.fluxInput === selectedFlux && p.noeticInput === selectedNoetic
  );

  // Dynamic procedural synthesis if not a direct preset
  const calculatedFrequency = ((selectedPrime.length * 110 + selectedFlux.length * 95 + selectedNoetic.length * 80) % 8000 + 400);

  const getDynamicOutput = () => {
    if (matchingPreset) {
      return {
        title: matchingPreset.name,
        type: matchingPreset.type,
        frequency: matchingPreset.frequency,
        description: matchingPreset.outputDescription,
        toll: matchingPreset.conservationToll,
        application: matchingPreset.tacticalApplication
      };
    }

    // Emergent procedural output
    const isBio = selectedPrime.includes('Bio') || selectedNoetic.includes('Somatic') || selectedFlux.includes('Cellular');
    const isWeapon = selectedFlux.includes('Shockwave') || selectedFlux.includes('Arc') || selectedNoetic.includes('Targeting');
    const isEngine = selectedFlux.includes('Graviton') || selectedPrime.includes('Mercury') || selectedFlux.includes('Hover');

    let title = 'Harmonic Vector Composite';
    let type: 'Arcanotech Apparatus' | 'Chiro-Mantic Spell' | 'Industrial Process' = 'Arcanotech Apparatus';
    let toll = 'Mild environmental temperature drop (-12°C) and slight ringing in ears of operator.';
    let application = 'Specialized civic engineering or experimental academic deployment.';
    let description = `Generates a cohesive tri-vector resonance field by coupling ${selectedPrime} with ${selectedFlux}, directed via ${selectedNoetic}.`;

    if (isBio) {
      title = 'Biomantic Resonance Matrix';
      type = 'Chiro-Mantic Spell';
      toll = 'Rapid depletion of user glycogen stores and 6 hours of localized muscle cramps.';
      application = 'Trauma stabilization, biological regeneration, or tissue strengthening.';
      description = `Fuses living organic matter with vibrational kinetics guided by somatic memory. Reorganizes cellular architecture with zero surgical incisions.`;
    } else if (isWeapon) {
      title = 'Acoustic Vector Projector';
      type = 'Arcanotech Apparatus';
      toll = 'Rapid crystallization risk in trigger assembly; requires sacrificial copper cooling vanes.';
      application = 'Armor penetration, aerial interdiction, or perimeter denial.';
      description = `Focuses violent kinetic oscillations into a directional collimated beam, capable of shearing reinforced stone while leaving no chemical gunpowder residue.`;
    } else if (isEngine) {
      title = 'Resonant Flux Transducer';
      type = 'Industrial Process';
      toll = 'Generates 0.8 kg of depleted Null-Slag every 100 operational cycles.';
      application = 'Heavy transit propulsion, atmospheric ballast control, or municipal grid stabilization.';
      description = `Creates sustained inertial displacement by cycling mass density and kinetic charge through an autonomous logic script.`;
    }

    return {
      title,
      type,
      frequency: `${calculatedFrequency.toLocaleString()} Hz`,
      description,
      toll,
      application
    };
  };

  const output = getDynamicOutput();

  return (
    <section id="synthesizer" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Wand2 className="w-3.5 h-3.5 text-slate-700" />
          <span>Interactive Laboratory</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          The Resonance Laboratory: Tri-Vector Synthesizer
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          Combine matter (Prime), energy (Flux), and intent (Noetic) to forge authentic spells, industrial machinery, and arcanotech weaponry in the Triquel universe.
        </p>
      </div>

      {/* Preset Quick Loaders */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
          Load Certified Canonical Formulations:
        </span>
        <div className="flex flex-wrap gap-2">
          {PRESET_FORMULAS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => loadPreset(preset)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:border-slate-800 hover:bg-slate-50 transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Prime Vector Column */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <span className="w-3 h-3 rounded-full bg-emerald-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">1. Prime Vector (Hylē)</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Select the physical substrate & density:</span>
          <div className="space-y-2">
            {primeOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedPrime(opt)}
                className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                  selectedPrime === opt
                    ? 'bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Flux Vector Column */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <span className="w-3 h-3 rounded-full bg-amber-500" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">2. Flux Vector (Dynamis)</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Select the kinetic & thermodynamic force:</span>
          <div className="space-y-2">
            {fluxOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedFlux(opt)}
                className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                  selectedFlux === opt
                    ? 'bg-amber-50 border border-amber-300 text-amber-950 font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Noetic Vector Column */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
            <span className="w-3 h-3 rounded-full bg-indigo-600" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-900">3. Noetic Vector (Nous)</span>
          </div>
          <span className="text-[11px] text-slate-500 block">Select cognitive intent or logic script:</span>
          <div className="space-y-2">
            {noeticOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedNoetic(opt)}
                className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                  selectedNoetic === opt
                    ? 'bg-indigo-50 border border-indigo-300 text-indigo-950 font-bold'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Emergent Synthesis Result Card */}
      <div className="bg-white rounded-xl border-2 border-slate-900 p-6 sm:p-8 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded bg-slate-900 text-white">
                {output.type}
              </span>
              <span className="text-xs font-mono text-slate-500 font-semibold">
                Frequency: {output.frequency}
              </span>
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900">{output.title}</h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono bg-slate-100 px-3 py-1.5 rounded-lg text-slate-700 self-start sm:self-auto">
            <span>Synthesis Status:</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Stable Triad
            </span>
          </div>
        </div>

        {/* Mechanism & Effect */}
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
            Emergent Phenomenon & Operational Effect:
          </span>
          <p className="text-slate-800 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
            {output.description}
          </p>
        </div>

        {/* Toll & Application */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-4 rounded-xl bg-red-50/70 border border-red-200 space-y-1">
            <span className="font-bold uppercase tracking-wider text-red-900 flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4 text-red-600" />
              The Triune Conservation Toll (Price Paid):
            </span>
            <p className="text-red-950 leading-relaxed pt-1">{output.toll}</p>
          </div>

          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1">
            <span className="font-bold uppercase tracking-wider text-indigo-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              Strategic & Practical Application:
            </span>
            <p className="text-indigo-950 leading-relaxed pt-1">{output.application}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
