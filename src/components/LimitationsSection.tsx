import React, { useState } from 'react';
import { LIMITATIONS_AND_PERILS, LimitationPeril } from '../data/triquelUniverseData';
import { AlertTriangle, Flame, Snowflake, Brain, Skull, ShieldAlert, Sliders, RefreshCw, Zap } from 'lucide-react';

export const LimitationsSection: React.FC = () => {
  // Simulator State
  const [outputPower, setOutputPower] = useState<number>(350); // in Kilowatts
  const [useSacrificialHeatsink, setUseSacrificialHeatsink] = useState<boolean>(true);
  const [useMnemonicLocket, setUseMnemonicLocket] = useState<boolean>(true);

  // Calculations for simulated strain
  // Base cost scaled by power
  const baseThermalDeficit = Math.round((outputPower * 0.08) * (useSacrificialHeatsink ? 0.3 : 1.0));
  const baseMemoryDegradation = Math.round((outputPower * 0.05) * (useMnemonicLocket ? 0.25 : 1.0));
  const crystalBloomRisk = Math.min(100, Math.round((outputPower / 1200) * 100));
  const nullSlagMassKg = (outputPower * 0.012).toFixed(2);

  return (
    <section id="limitations" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold uppercase tracking-wider mb-2">
          <AlertTriangle className="w-3.5 h-3.5 text-red-700" />
          <span>Laws of Entropy & Cost</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Limitations, Costs & The Perils of Over-Resonance
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          In Triquel, magic is bound by ironclad physical thermodynamics. Every blessing demands an equal and terrifying tax, 
          paid in bodily warmth, precious human memory, or irreversible petrification.
        </p>
      </div>

      {/* Interactive Over-Channeling Simulator */}
      <div className="bg-slate-900 text-white rounded-xl p-6 sm:p-8 shadow-md border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono uppercase tracking-wider">
              <Zap className="w-4 h-4" />
              <span>Interactive Strain & Hazard Engine</span>
            </div>
            <h3 className="text-xl font-bold text-white mt-1">Harmonic Over-Channeling Simulator</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Simulate pushing a Tri-Harmonic apparatus or living Scion beyond rated safety thresholds.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-mono">Current Output:</span>
            <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 font-mono font-bold text-amber-400 text-sm">
              {outputPower} kW-Flux
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
          {/* Controls */}
          <div className="lg:col-span-5 space-y-5">
            <div>
              <div className="flex justify-between text-xs font-medium mb-1.5 text-slate-300">
                <span>Output Demand (Channeling Amplitude)</span>
                <span className="font-mono text-amber-400 font-bold">{outputPower} kW</span>
              </div>
              <input
                type="range"
                min="50"
                max="1500"
                step="25"
                value={outputPower}
                onChange={(e) => setOutputPower(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-amber-500"
                id="slider-channeling-power"
              />
              <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
                <span>50 kW (Hearth-Chime)</span>
                <span>500 kW (Rail-Carbine)</span>
                <span>1,500 kW (Skyship Keel)</span>
              </div>
            </div>

            {/* Toggle Dampeners */}
            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-800/80 border border-slate-700 cursor-pointer hover:bg-slate-800">
                <div className="flex items-center gap-2.5 text-xs">
                  <Snowflake className="w-4 h-4 text-cyan-400" />
                  <div>
                    <span className="font-semibold block text-slate-200">Sacrificial Water-Brine Heat-Sink</span>
                    <span className="text-[11px] text-slate-400">Absorbs thermal recoil into external tank (-70% thermal debt)</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={useSacrificialHeatsink}
                  onChange={(e) => setUseSacrificialHeatsink(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 accent-amber-500 cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-lg bg-slate-800/80 border border-slate-700 cursor-pointer hover:bg-slate-800">
                <div className="flex items-center gap-2.5 text-xs">
                  <Brain className="w-4 h-4 text-indigo-400" />
                  <div>
                    <span className="font-semibold block text-slate-200">Silver Mnemonic Anchor Locket</span>
                    <span className="text-[11px] text-slate-400">Shields core identity memories (-75% cognitive burn)</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={useMnemonicLocket}
                  onChange={(e) => setUseMnemonicLocket(e.target.checked)}
                  className="w-4 h-4 rounded text-amber-500 accent-amber-500 cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* Real-time Physiological & Environmental Readout */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Metric 1: Thermal Shock */}
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                  <Snowflake className="w-4 h-4" />
                  Thermal Inversion Toll
                </span>
                <span className="font-mono text-slate-300 font-bold">-{baseThermalDeficit}°C</span>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed mb-3">
                {baseThermalDeficit > 40
                  ? 'Severe systemic hypothermia. Blood begins freezing in extremities; cardiac fibrillation imminent.'
                  : baseThermalDeficit > 15
                  ? 'Localized frost forming on hands and collarbone; mild tremors and shivering.'
                  : 'Nominal temperature reduction easily managed by heavy wool tunic.'}
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${baseThermalDeficit > 30 ? 'bg-cyan-400' : 'bg-cyan-600'}`}
                  style={{ width: `${Math.min(100, (baseThermalDeficit / 60) * 100)}%` }}
                />
              </div>
            </div>

            {/* Metric 2: Cognitive Decay */}
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-indigo-400 font-bold flex items-center gap-1.5">
                  <Brain className="w-4 h-4" />
                  Amnestic Drift Burn
                </span>
                <span className="font-mono text-slate-300 font-bold">{baseMemoryDegradation}% Loss</span>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed mb-3">
                {baseMemoryDegradation > 40
                  ? 'Catastrophic identity burn: Permanent erasure of language syntax and family faces.'
                  : baseMemoryDegradation > 15
                  ? 'Temporary dissociative amnesia: Forgotten names, dates, and arithmetic knowledge.'
                  : 'Minor mental fatigue; slight transient brain fog.'}
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${baseMemoryDegradation > 30 ? 'bg-indigo-400' : 'bg-indigo-600'}`}
                  style={{ width: `${Math.min(100, (baseMemoryDegradation / 60) * 100)}%` }}
                />
              </div>
            </div>

            {/* Metric 3: Crystalline Bloom */}
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  Crystalline Bloom Probability
                </span>
                <span className="font-mono text-slate-300 font-bold">{crystalBloomRisk}%</span>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed mb-3">
                {crystalBloomRisk > 70
                  ? 'Active petrification: Veins crystallize into blue quartz; emergency chelation required.'
                  : crystalBloomRisk > 35
                  ? 'Sub-dermal micro-crystals forming at fingertips; tingling and numbness.'
                  : 'Safe biological tolerance threshold.'}
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${crystalBloomRisk > 60 ? 'bg-emerald-400' : 'bg-emerald-600'}`}
                  style={{ width: `${crystalBloomRisk}%` }}
                />
              </div>
            </div>

            {/* Metric 4: Null-Slag Waste */}
            <div className="p-4 rounded-xl bg-slate-800/90 border border-slate-700">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-red-400 font-bold flex items-center gap-1.5">
                  <Skull className="w-4 h-4" />
                  Null-Slag Toxic Byproduct
                </span>
                <span className="font-mono text-slate-300 font-bold">{nullSlagMassKg} kg</span>
              </div>
              <div className="text-xs text-slate-300 leading-relaxed mb-3">
                Generates dense deadening residue. Must be encased in lead within 12 hours or will permanently deaden surrounding radio lines and flora.
              </div>
              <div className="w-full h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${Math.min(100, (parseFloat(nullSlagMassKg) / 18) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The 4 Core Perils Detailed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {LIMITATIONS_AND_PERILS.map((peril) => (
          <div key={peril.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-mono font-bold uppercase px-2.5 py-0.5 rounded ${
                peril.severity === 'Critical' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'
              }`}>
                {peril.severity} Threat
              </span>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {peril.type.replace('_', ' ')}
              </span>
            </div>

            <h3 className="text-lg font-bold text-slate-900">{peril.name}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{peril.description}</p>

            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
              <div>
                <strong className="text-slate-800 block text-[11px] uppercase tracking-wider mb-0.5">Symptom / Consequence:</strong>
                <span className="text-slate-600 leading-relaxed">{peril.consequences}</span>
              </div>

              <div>
                <strong className="text-slate-800 block text-[11px] uppercase tracking-wider mb-0.5">Prevention & Treatment:</strong>
                <span className="text-slate-600 leading-relaxed">{peril.prevention}</span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                <strong className="text-slate-900 block text-[11px] uppercase tracking-wider mb-0.5">Historical Precedent:</strong>
                <span className="text-slate-600 italic leading-relaxed">{peril.historicalIncident}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
