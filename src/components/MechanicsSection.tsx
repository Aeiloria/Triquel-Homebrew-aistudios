import React, { useState } from 'react';
import { TRIAD_VECTORS } from '../data/triquelUniverseData';
import { Activity, Radio, Cpu, Layers, Disc, Zap, CheckCircle2, ChevronRight } from 'lucide-react';

export const MechanicsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'principles' | 'tricite' | 'cantus' | 'unification'>('principles');

  return (
    <section id="mechanics" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Activity className="w-3.5 h-3.5 text-slate-700" />
          <span>Fundamental Cosmology & Physics</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How Magic & Technology Work: The Tri-Harmonic Weave
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          In the Triquel Homebrew Universe, magic is not an inscrutable divine favor, nor is technology purely mundane combustion. 
          Both are twin manifestations of <strong className="text-slate-900">Harmonic Vector Mechanics</strong>—the science of tuning 
          the three resonant frequencies of existence.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="flex border-b border-slate-200 overflow-x-auto no-scrollbar gap-2" id="mechanics-tabs">
        {[
          { id: 'principles', label: 'The Three Vectors', icon: Layers },
          { id: 'tricite', label: 'Tricite: The Transducer', icon: Disc },
          { id: 'cantus', label: 'The Cantus System (Casting)', icon: Radio },
          { id: 'unification', label: 'The Unified Magitech Law', icon: Cpu },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                isActive
                  ? 'border-slate-900 text-slate-900 font-semibold'
                  : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
              }`}
              id={`tab-${tab.id}`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-slate-900' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: The Three Vectors */}
      {activeTab === 'principles' && (
        <div className="space-y-6">
          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">The Cosmological Trinity: Matter, Energy, and Intent</h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
              Reality in Triquel is held in tension like a three-stringed instrument. Every natural event—from a boulder rolling down a hill to a thought passing through a brain—is a mathematical chord vibrating across three co-equal vectors. No single vector can act in isolation; manipulating one inevitably shifts the other two.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRIAD_VECTORS.map((vector) => (
              <div
                key={vector.id}
                className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: vector.color }}
                    />
                    <span className="text-xs font-mono font-semibold uppercase text-slate-500 tracking-wider">
                      {vector.ancientName}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 mb-1">{vector.name}</h4>
                  <div className="text-xs font-medium text-slate-500 mb-3">{vector.domain}</div>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">{vector.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-100 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Manifestations:</div>
                  {vector.keyPrinciples.map((principle, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <span>{principle}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Tricite Transducer */}
      {activeTab === 'tricite' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Tricite: The Universal Harmonic Transducer</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tricite is a naturally occurring trigonal crystalline mineral containing intercalated bismuth, tellurium, and aether-dense quartz. 
              Its molecular lattice does not maintain a fixed state; instead, it continuously oscillates across the boundary between matter and energy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-lg bg-blue-50/50 border border-blue-100">
              <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs mb-3">
                01
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Piezocoustic Conversion</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                When struck by precise acoustic sound frequencies, Tricite produces electrical current or gravitational flux. Conversely, passing electrical current through it causes it to contract with enough mechanical force to crush iron.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-indigo-50/50 border border-indigo-100">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-800 flex items-center justify-center font-bold text-xs mb-3">
                02
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Mnemonic Resonance (Noetic Memory)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tricite can be imprinted with neurological "intent matrices". Once etched with an arithmetic frequency or spell pattern, the crystal retains the instruction, enabling clockwork machines to execute complex behaviors autonomously.
              </p>
            </div>

            <div className="p-5 rounded-lg bg-amber-50/50 border border-amber-100">
              <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs mb-3">
                03
              </div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">Depletion & Null-Slag</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tricite is finite. After thousands of operating hours, its crystalline lattice destabilizes into amorphous pitch-black "Null-Slag", which radiates an anti-resonant deadening field that dampens both spells and machinery.
              </p>
            </div>
          </div>

          {/* Refining & Grade Breakdown */}
          <div className="mt-6 pt-6 border-t border-slate-100">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">Tricite Purity Grades</h4>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-mono font-bold text-slate-900 block mb-1">Grade-I (Raw Ore)</span>
                <span className="text-slate-500 text-[11px] block mb-2">Unrefined mountain geode</span>
                <span className="text-slate-700">Used for domestic heating stones and village water cisterns. Low output.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-mono font-bold text-emerald-800 block mb-1">Grade-II (Calibrated)</span>
                <span className="text-slate-500 text-[11px] block mb-2">Machine-cut prisms</span>
                <span className="text-slate-700">Powers municipal streetcars, telegraph towers, and hospital chirurgery units.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-mono font-bold text-indigo-800 block mb-1">Grade-III (Azure Core)</span>
                <span className="text-slate-500 text-[11px] block mb-2">Acoustically annealed</span>
                <span className="text-slate-700">Engine cylinders for passenger locomotives and high-altitude trade skyships.</span>
              </div>
              <div className="p-3 rounded-lg border border-slate-200 bg-slate-50">
                <span className="font-mono font-bold text-purple-800 block mb-1">Grade-IV (Imperial Prismatic)</span>
                <span className="text-slate-500 text-[11px] block mb-2">Flawless single-crystal boule</span>
                <span className="text-slate-700">Military dreadnought keels, capital city shields, and deep-benthic submarine reactors.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: The Cantus System */}
      {activeTab === 'cantus' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">The Cantus Form: Somatic & Acoustic Spellcraft</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              In the Triquel universe, casting a spell is identical to playing a violin while calculating trigonometry. 
              Adepts do not whisper mystical incantations; they produce calibrated tonal frequencies and somatic angles that resonate with ambient Tricite dust.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-lg border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-2">
                <Radio className="w-4 h-4 text-emerald-600" />
                <span>1. The Choral Interval (Tone)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                The vocal frequency determines the <strong>Vector Target</strong>. Low baritone humming aligns with the Prime Vector (density/stone); high tenor glissandos align with Flux (heat/lightning); sub-vocal whispers align with Nous (mental transmission).
              </p>
            </div>

            <div className="p-5 rounded-lg border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-2">
                <Layers className="w-4 h-4 text-amber-600" />
                <span>2. Somatic Geometry (Angle)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Hand gestures, rod angles, and postural geometry serve as a physical antenna. Holding a focus staff at 60 degrees projects an expanding kinetic cone, while a 90-degree stance focuses energy into a needle-thin piercing ray.
              </p>
            </div>

            <div className="p-5 rounded-lg border border-slate-200 bg-slate-50">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 mb-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span>3. Cognitive Cadence (Intent)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                The caster must hold the exact mathematical equation of the desired outcome in working memory. If their attention waivers for a millisecond, the resonance slips out of phase, causing sudden backfire or sonic cavitation.
              </p>
            </div>
          </div>

          {/* Spellcasting Tools */}
          <div className="bg-slate-50 rounded-lg p-5 border border-slate-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">Essential Channeling Gear</h4>
            <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
              <li><strong className="text-slate-800">Tuning Torc:</strong> A heavy silver or bronze collar worn around the neck with calibrated internal reeds. It stabilizes the caster’s vocal chords to prevent harmonic tearing of the throat.</li>
              <li><strong className="text-slate-800">Acoustic Focus Baton:</strong> Hollow fluted alloy wands with internal crystal chimes that amplify hand gestures by tenfold.</li>
              <li><strong className="text-slate-800">Mnemonic Chalk:</strong> Chalk infused with pulverized Tricite dust, used to sketch harmonic circles that ground dangerous reactive recoil into the earth.</li>
            </ul>
          </div>
        </div>
      )}

      {/* Tab 4: The Unified Law */}
      {activeTab === 'unification' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="max-w-3xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">The Aethero-Mechanical Synthesis: Why Machine = Spell</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              In many fantasy worlds, magic and technology are mortal enemies—magic is organic and spiritual, while machines are cold and industrial. 
              In the <strong className="text-slate-900">Triquel Universe</strong>, they are the exact same science, differing only in their conduit.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Functional Role</th>
                  <th className="py-3 px-4 text-indigo-900 bg-indigo-50/50">Biological Adept (The Mage)</th>
                  <th className="py-3 px-4 text-emerald-900 bg-emerald-50/50">Arcanotech Apparatus (The Machine)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Harmonic Frequency Generator</td>
                  <td className="py-3 px-4 bg-indigo-50/20">Vocal cords & respiratory diaphragm</td>
                  <td className="py-3 px-4 bg-emerald-50/20">Steam-driven brass reeds & tuning steles</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Vector Antenna / Direction</td>
                  <td className="py-3 px-4 bg-indigo-50/20">Arm gestures, finger angles & focus staff</td>
                  <td className="py-3 px-4 bg-emerald-50/20">Parabolic acoustic dishes & collimator nozzles</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Program / Intent Matrix</td>
                  <td className="py-3 px-4 bg-indigo-50/20">Human working memory & mental visualization</td>
                  <td className="py-3 px-4 bg-emerald-50/20">Punched copper plates & etched crystal wafers</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Conservation Recoil Absorption</td>
                  <td className="py-3 px-4 bg-indigo-50/20">Caster’s body heat, blood pressure, or memory</td>
                  <td className="py-3 px-4 bg-emerald-50/20">Sacrificial cooling tanks & lead ballast plates</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-bold text-slate-900">Key Advantage</td>
                  <td className="py-3 px-4 bg-indigo-50/20">Infinite adaptability; instantaneous creative improvisation</td>
                  <td className="py-3 px-4 bg-emerald-50/20">100% reproducible; safe from biological petrification</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
