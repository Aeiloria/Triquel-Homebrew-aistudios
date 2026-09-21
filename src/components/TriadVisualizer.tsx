import React, { useState } from 'react';
import { TRIAD_VECTORS } from '../data/triquelUniverseData';
import { Sliders, RefreshCw, AlertTriangle, Sparkles, Compass } from 'lucide-react';

export const TriadVisualizer: React.FC = () => {
  const [primeRatio, setPrimeRatio] = useState<number>(33);
  const [fluxRatio, setFluxRatio] = useState<number>(34);
  const [noeticRatio, setNoeticRatio] = useState<number>(33);
  const [activeVector, setActiveVector] = useState<string>('prime');

  const updateRatios = (changed: 'prime' | 'flux' | 'noetic', newVal: number) => {
    const val = Math.max(5, Math.min(90, newVal));
    const remainder = 100 - val;
    if (changed === 'prime') {
      setPrimeRatio(val);
      const half = Math.round(remainder / 2);
      setFluxRatio(half);
      setNoeticRatio(100 - val - half);
    } else if (changed === 'flux') {
      setFluxRatio(val);
      const half = Math.round(remainder / 2);
      setPrimeRatio(half);
      setNoeticRatio(100 - val - half);
    } else {
      setNoeticRatio(val);
      const half = Math.round(remainder / 2);
      setPrimeRatio(half);
      setFluxRatio(100 - val - half);
    }
  };

  const resetBalance = () => {
    setPrimeRatio(33);
    setFluxRatio(34);
    setNoeticRatio(33);
  };

  // Determine emergent resonance state based on balance
  let resonanceClass = 'Harmonic Equilibrium (Stable)';
  let resonanceColor = 'text-teal-700 bg-teal-50 border-teal-200';
  let resonanceDescription = 'The three vectors are balanced. Minimal conservation recoil; high-fidelity manifestation without severe environmental thermal shock or memory degradation.';
  let hazardScore = 12;

  const maxVal = Math.max(primeRatio, fluxRatio, noeticRatio);
  if (maxVal > 65) {
    if (primeRatio === maxVal) {
      resonanceClass = 'Hyper-Tectonic Saturation (Prime Dominant)';
      resonanceColor = 'text-emerald-800 bg-emerald-50 border-emerald-300';
      resonanceDescription = 'Extreme molecular rigidity. Solidifies surrounding air and liquids; high risk of Crystalline Bloom (tissue petrification) for the conductor.';
      hazardScore = 88;
    } else if (fluxRatio === maxVal) {
      resonanceClass = 'Thermodynamic Thermal Runaway (Flux Dominant)';
      resonanceColor = 'text-amber-800 bg-amber-50 border-amber-300';
      resonanceDescription = 'Violent kinetic and radiant discharge. Flash-heats the target while rapidly freezing the caster’s immediate environment to absolute zero.';
      hazardScore = 92;
    } else {
      resonanceClass = 'Noetic Memory Cascade (Nous Dominant)';
      resonanceColor = 'text-indigo-800 bg-indigo-50 border-indigo-300';
      resonanceDescription = 'Severe temporal and cognitive displacement. Siphons autobiographical memories to sustain the intent matrix; produces phantom echoes and hallucinations.';
      hazardScore = 85;
    }
  } else if (maxVal > 45) {
    if (primeRatio === maxVal) {
      resonanceClass = 'Adamantine Solidification Vector';
      resonanceColor = 'text-emerald-700 bg-emerald-50 border-emerald-200';
      resonanceDescription = 'Optimal tuning for industrial metallurgy, structural reinforcement, and defensive barrier generation.';
      hazardScore = 42;
    } else if (fluxRatio === maxVal) {
      resonanceClass = 'Aether-Chrono Kinetic Wave';
      resonanceColor = 'text-amber-700 bg-amber-50 border-amber-200';
      resonanceDescription = 'Optimal tuning for engine turbines, skyship levitation keels, and directional sonic artillery.';
      hazardScore = 48;
    } else {
      resonanceClass = 'Sympathetic Noetic Lattice';
      resonanceColor = 'text-indigo-700 bg-indigo-50 border-indigo-200';
      resonanceDescription = 'Optimal tuning for long-range Caelum telegraphy, neural prosthetic sync, and predictive navigation.';
      hazardScore = 38;
    }
  }

  // Calculate triangle coordinates
  // Equilateral triangle in 300x260 box:
  // Top (Noetic): (150, 30)
  // Bottom-Left (Prime): (35, 230)
  // Bottom-Right (Flux): (265, 230)
  const pTop = { x: 150, y: 30 };
  const pBL = { x: 35, y: 230 };
  const pBR = { x: 265, y: 230 };

  // Center point calculation
  const total = primeRatio + fluxRatio + noeticRatio;
  const cx = (pBL.x * primeRatio + pBR.x * fluxRatio + pTop.x * noeticRatio) / total;
  const cy = (pBL.y * primeRatio + pBR.y * fluxRatio + pTop.y * noeticRatio) / total;

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8" id="triad-visualizer">
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-slate-100 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <Compass className="w-4 h-4 text-slate-700" />
            <span>Harmonic Resonance Diagram</span>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mt-1">The Tri-Harmonic Vector Dynamic</h3>
          <p className="text-sm text-slate-600 mt-0.5">
            Adjust the vector distribution to simulate how reality bends when balancing Mass (Prime), Energy (Flux), and Intent (Noetic).
          </p>
        </div>

        <button
          onClick={resetBalance}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors self-start md:self-auto"
          id="btn-reset-triad"
        >
          <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
          Reset to Harmony (33:34:33)
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-center">
        {/* SVG Triangle Visualizer */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 bg-slate-50/70 rounded-xl border border-slate-100">
          <div className="relative w-full max-w-[300px] aspect-[300/260]">
            <svg viewBox="0 0 300 260" className="w-full h-full overflow-visible drop-shadow-sm">
              {/* Triangle background fill with subtle gradient */}
              <defs>
                <linearGradient id="triGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0e7ff" stopOpacity="0.6" />
                  <stop offset="50%" stopColor="#fef3c7" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#d1fae5" stopOpacity="0.6" />
                </linearGradient>
              </defs>

              <polygon
                points={`${pTop.x},${pTop.y} ${pBR.x},${pBR.y} ${pBL.x},${pBL.y}`}
                fill="url(#triGrad)"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Connecting lines from vertices to current center point */}
              <line x1={pTop.x} y1={pTop.y} x2={cx} y2={cy} stroke="#6366f1" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
              <line x1={pBL.x} y1={pBL.y} x2={cx} y2={cy} stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />
              <line x1={pBR.x} y1={pBR.y} x2={cx} y2={cy} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,3" opacity="0.8" />

              {/* Node Vertices */}
              {/* Top: Noetic */}
              <circle cx={pTop.x} cy={pTop.y} r="10" fill="#4f46e5" className="cursor-pointer hover:r-12 transition-all" onClick={() => setActiveVector('noetic')} />
              <text x={pTop.x} y={pTop.y - 14} textAnchor="middle" className="text-[11px] font-bold fill-indigo-900">
                NOUS (Mind: {noeticRatio}%)
              </text>

              {/* Bottom-Left: Prime */}
              <circle cx={pBL.x} cy={pBL.y} r="10" fill="#059669" className="cursor-pointer hover:r-12 transition-all" onClick={() => setActiveVector('prime')} />
              <text x={pBL.x} y={pBL.y + 20} textAnchor="middle" className="text-[11px] font-bold fill-emerald-900">
                HYLĒ (Mass: {primeRatio}%)
              </text>

              {/* Bottom-Right: Flux */}
              <circle cx={pBR.x} cy={pBR.y} r="10" fill="#d97706" className="cursor-pointer hover:r-12 transition-all" onClick={() => setActiveVector('flux')} />
              <text x={pBR.x} y={pBR.y + 20} textAnchor="middle" className="text-[11px] font-bold fill-amber-900">
                DYNAMIS (Energy: {fluxRatio}%)
              </text>

              {/* Center Fulcrum Indicator */}
              <circle cx={cx} cy={cy} r="8" fill="#1e293b" stroke="#ffffff" strokeWidth="2.5" className="transition-all duration-200" />
              <circle cx={cx} cy={cy} r="14" fill="none" stroke="#1e293b" strokeWidth="1" opacity="0.4" className="animate-pulse" />
            </svg>
          </div>

          <div className="mt-4 text-center">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500">
              Harmonic Center: [{primeRatio}P : {fluxRatio}F : {noeticRatio}N]
            </span>
          </div>
        </div>

        {/* Sliders & Active State Output */}
        <div className="lg:col-span-7 space-y-5">
          {/* Sliders container */}
          <div className="space-y-4 bg-slate-50/50 p-4 rounded-xl border border-slate-100">
            {/* Prime Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-medium mb-1">
                <span className="text-emerald-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block" />
                  Prime Vector (Hylē - Mass, Density, Form)
                </span>
                <span className="font-mono text-emerald-900 font-bold">{primeRatio}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="90"
                value={primeRatio}
                onChange={(e) => updateRatios('prime', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                id="slider-prime-vector"
              />
            </div>

            {/* Flux Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-medium mb-1">
                <span className="text-amber-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                  Flux Vector (Dynamis - Kinetics, Heat, Gravity)
                </span>
                <span className="font-mono text-amber-900 font-bold">{fluxRatio}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="90"
                value={fluxRatio}
                onChange={(e) => updateRatios('flux', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                id="slider-flux-vector"
              />
            </div>

            {/* Noetic Slider */}
            <div>
              <div className="flex justify-between items-center text-xs font-medium mb-1">
                <span className="text-indigo-800 font-semibold flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" />
                  Noetic Vector (Nous - Mind, Intent, Time)
                </span>
                <span className="font-mono text-indigo-900 font-bold">{noeticRatio}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="90"
                value={noeticRatio}
                onChange={(e) => updateRatios('noetic', parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                id="slider-noetic-vector"
              />
            </div>
          </div>

          {/* Emergent State Card */}
          <div className={`p-4 rounded-xl border ${resonanceColor} transition-all`}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider">Emergent Resonance Phenomenon</span>
              <div className="flex items-center gap-1.5 text-xs font-mono">
                <AlertTriangle className="w-3.5 h-3.5 text-current" />
                <span>Conservation Toll: {hazardScore}%</span>
              </div>
            </div>
            <h4 className="text-base font-bold mb-1 text-slate-900">{resonanceClass}</h4>
            <p className="text-xs leading-relaxed text-slate-700">{resonanceDescription}</p>

            {/* Hazard bar */}
            <div className="mt-3 pt-2 border-t border-current/15">
              <div className="flex justify-between text-[11px] font-medium mb-1">
                <span>Thermodynamic & Mental Recoil Severity</span>
                <span className="font-mono font-bold">{hazardScore}/100</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    hazardScore > 75 ? 'bg-red-600' : hazardScore > 40 ? 'bg-amber-500' : 'bg-teal-600'
                  }`}
                  style={{ width: `${hazardScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Vector Details Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 pt-6 border-t border-slate-100">
        {TRIAD_VECTORS.map((v) => (
          <div
            key={v.id}
            onClick={() => setActiveVector(v.id)}
            className={`p-4 rounded-lg border transition-all cursor-pointer ${
              activeVector === v.id
                ? 'border-slate-800 bg-slate-50/80 ring-1 ring-slate-800'
                : 'border-slate-200 bg-white hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{v.name}</span>
              <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {v.ancientName.split(' ')[0]}
              </span>
            </div>
            <div className="text-sm font-bold text-slate-900 mb-1">{v.domain}</div>
            <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{v.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
