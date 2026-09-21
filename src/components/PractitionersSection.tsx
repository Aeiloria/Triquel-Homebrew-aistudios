import React, { useState } from 'react';
import { PRACTITIONER_CASTES, PractitionerCaste } from '../data/triquelUniverseData';
import { Users, Sparkles, Wrench, Pickaxe, ShieldAlert, Award, Stethoscope, Clock, Check } from 'lucide-react';

export const PractitionersSection: React.FC = () => {
  const [selectedCasteId, setSelectedCasteId] = useState<string>(PRACTITIONER_CASTES[0].id);

  const selectedCaste = PRACTITIONER_CASTES.find(c => c.id === selectedCasteId) || PRACTITIONER_CASTES[0];

  const getRoleIcon = (id: string) => {
    switch (id) {
      case 'scion-adept': return Sparkles;
      case 'instrumentalist': return Wrench;
      case 'operator': return Pickaxe;
      default: return ShieldAlert;
    }
  };

  return (
    <section id="practitioners" className="scroll-mt-20 space-y-8">
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-2">
          <Users className="w-3.5 h-3.5 text-slate-700" />
          <span>Sociology of Power</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Who Can Use It: Castes, Biology & The Instrumentalist Divide
        </h2>
        <p className="text-slate-600 text-base max-w-3xl mt-2 leading-relaxed">
          Access to the Tri-Harmonic Weave defines the class structure of Triquel. While rare individuals possess innate neurological apertures, 
          the industrial revolution democratized resonance through mechanical conduits, splitting society into distinct operational castes.
        </p>
      </div>

      {/* Grid of 4 Castes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PRACTITIONER_CASTES.map((caste) => {
          const Icon = getRoleIcon(caste.id);
          const isSelected = selectedCasteId === caste.id;

          return (
            <div
              key={caste.id}
              onClick={() => setSelectedCasteId(caste.id)}
              className={`p-5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'border-slate-900 bg-slate-900 text-white shadow-md'
                  : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-lg ${isSelected ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-700'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                    isSelected ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {caste.prevalence.split(' ')[0]} pop.
                  </span>
                </div>
                <h3 className={`text-base font-bold mb-1 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                  {caste.role}
                </h3>
                <p className={`text-xs ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                  {caste.title}
                </p>
              </div>

              <div className={`mt-4 pt-3 border-t text-[11px] font-medium flex items-center justify-between ${
                isSelected ? 'border-slate-800 text-slate-300' : 'border-slate-100 text-slate-500'
              }`}>
                <span>Inspect Profile</span>
                <span className="font-mono">→</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Caste Profile Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between pb-6 border-b border-slate-100 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                Demographic Dossier
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium">
                {selectedCaste.prevalence}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">{selectedCaste.role}</h3>
            <p className="text-sm text-slate-500 font-medium mt-0.5">{selectedCaste.title}</p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 max-w-sm italic text-xs text-slate-700 self-start">
            {selectedCaste.quote}
          </div>
        </div>

        {/* Detailed Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6 text-xs">
          {/* Left Column: Requirements & Training */}
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 mb-2">
                <Award className="w-4 h-4 text-slate-700" />
                <span>Access Prerequisite & Biology</span>
              </h4>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                {selectedCaste.accessPrerequisite}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 mb-2">
                <Clock className="w-4 h-4 text-slate-700" />
                <span>Training & Indoctrination Regimen</span>
              </h4>
              <p className="text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                {selectedCaste.trainingPeriod}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 mb-2">
                <Wrench className="w-4 h-4 text-slate-700" />
                <span>Standard Conduits & Equipment</span>
              </h4>
              <div className="space-y-1.5">
                {selectedCaste.primaryTools.map((tool, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded border border-slate-100 text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
                    <span>{tool}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Physiological Toll & Social Standing */}
          <div className="space-y-5">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-red-900 flex items-center gap-1.5 mb-2">
                <Stethoscope className="w-4 h-4 text-red-600" />
                <span>Biological & Neurological Toll</span>
              </h4>
              <div className="p-3.5 rounded-lg bg-red-50/70 border border-red-200 text-red-950 leading-relaxed">
                {selectedCaste.biologicalToll}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-1.5 mb-2">
                <Users className="w-4 h-4 text-slate-700" />
                <span>Social Hierarchy & Geopolitical Leverage</span>
              </h4>
              <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 leading-relaxed">
                {selectedCaste.socialStanding}
              </div>
            </div>

            {/* Quick summary comparison box */}
            <div className="p-4 rounded-lg bg-indigo-50/60 border border-indigo-100">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-900 block mb-1">
                The Core Cultural Tension:
              </span>
              <p className="text-indigo-950 leading-relaxed text-xs">
                {selectedCaste.id === 'scion-adept' && 'Natural adepts fear obsolescence as machines replace traditional rituals, yet they remain essential for military vector improvisation.'}
                {selectedCaste.id === 'instrumentalist' && 'Engineers hold immense financial power through patents, yet they envy the direct, unmediated sensory connection that Scions experience.'}
                {selectedCaste.id === 'operator' && 'Miners pay with their lungs and lives to power the high spires of the capital, brewing revolutionary syndicalist sentiments.'}
                {selectedCaste.id === 'void-seeker' && 'Wielders of depleted slag weaponize the toxic aftermath of industrial greed, presenting an existential terror to municipal authorities.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
