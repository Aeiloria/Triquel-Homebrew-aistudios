import React, { useState } from 'react';
import { X, Copy, Check, Download, BookOpen, FileText } from 'lucide-react';

interface CampaignExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampaignExportModal: React.FC<CampaignExportModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const markdownLore = `# THE TRIQUEL HOMEBREW UNIVERSE: LORE BRIEFING
## Setting: The Tri-Harmonic Weave & Aethero-Mechanical Era

### 1. HOW MAGIC & TECHNOLOGY WORK
- Reality is a standing three-part chord vibrating across three co-equal vectors:
  1. The Prime Vector (Hylē): Tectonics, physical mass, density, atomic lattice bonding.
  2. The Flux Vector (Dynamis): Kinetics, heat, radiant light, arc electricity, gravity.
  3. The Noetic Vector (Nous): Intentionality, semantic memory, observer collapse, time cadence.
- Tricite (Azure Transducer Crystal): Trigonal crystal mineral that translates acoustic pitch into kinetic/electrical power and vice-versa.
- Cantus System: Spellcraft operates via harmonic intervals (choral tone), somatic geometry (angles), and cognitive cadence (mental focus).
- Unified Magitech Law: Magic and machines share identical physics. A spell is an organic vocal resonance; a machine is an acoustic brass reed resonance.

### 2. KEY TECHNOLOGICAL ADVANCEMENTS
- Aether-Chrono Turbines: Closed-loop heat/compression engines replacing combustion; powers locomotives and municipal grids without smoke.
- The Caelum Resonant Web: Entangled crystal telegraphs enabling instantaneous global messaging.
- Gyro-Static Skyship Keels: Inverted graviton alloy keels allowing massive aerial ironclads and trade skyships.
- Sympathetic Bio-Grafts: Living-metal prosthetics wired directly into peripheral nerves with tactile feedback.
- Acoustic Loom of Matter: Smokeless metallurgy forging diamond-hard Adamantine Steel.
- Null-Resonance Ward Anchors: Anti-resonant spherical generators creating magic-dead security bubbles.

### 3. WHO CAN USE IT (CASTES & BIOLOGY)
- Resonant Scions (3-5%): Born with the "Trifold Node" neural anomaly; cast innately without apparatus, but risk physical petrification.
- Guild Instrumentalists (65%): Non-gifted technicians using calibrated tuning torcs, acoustic wrenches, and punched copper program cards.
- Grid Operators & Miners (20%): Laborers extracting raw Tricite and regulating high-pressure steam pipelines; prone to Crystalline Lung.
- Null-Callers & Ash-Weavers (<1%): Outcasts weaponizing depleted inert Null-Slag to bypass magical wards.

### 4. LIMITATIONS, COSTS & PERILS
- Law of Triune Conservation: Energy must be paid from an adjacent vector. Flash of flame = immediate hypothermia or memory loss.
- Crystalline Bloom: Channeling excessive Prime turns vascular blood vessels into brittle sapphire quartz (petrification).
- Amnestic Drift: Channeling excessive Nous burns away autobiographical memories, language, and personal identity.
- Null-Slag Depletion: Exhausted fuel collapses into toxic deadening glass that permanently suppresses flora and machinery.

### 5. DAILY LIFE IMPACT
- Domestic: Acoustic boiling plates, Lumina peach-light globes, negative-flux ice-lockers.
- Transport: Suspended "Strand-Runner" monorails, cloud skyships cutting travel from months to days.
- Medicine: Vibration scalpels making bloodless incisions; sympathetic organ grafts; life expectancy doubling for elites.
- Socioeconomics: Displaced artisan labor riots; deep lifespan and wealth divide between Guild Barons and deep-drift miners.

### 6. GLOBAL CHRONICLES & GEOPOLITICS
- Year 0: The First Chord (Discovery of Tricite in Mount Oros).
- Year 42: The Industrial Ignition (First trans-continental locomotive).
- Year 84: The Great Resonance Schism (The Bio-Machine War between Iron Concordat and Sylvan Synod).
- Year 102: The Cataclysm of the Silent Decade (Implosion at High Spire of Vael; creation of the 400-league "Mute Expanse").
- Year 125 (Present): The Cold Aether War over abyssal deep-sea crystal trenches.
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(markdownLore);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([markdownLore], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Triquel-Universe-Campaign-Briefing.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-slate-100 text-slate-800">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Campaign Lore Dossier</h3>
              <p className="text-xs text-slate-500">Formatted for Game Masters, Players & Worldbuilders</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Preview */}
        <div className="p-6 overflow-y-auto font-mono text-xs text-slate-700 bg-slate-50 leading-relaxed select-all">
          <pre className="whitespace-pre-wrap font-sans">{markdownLore}</pre>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-500">Includes all 6 foundational universe pillars</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 active:bg-slate-100 transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Markdown'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download .md</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
