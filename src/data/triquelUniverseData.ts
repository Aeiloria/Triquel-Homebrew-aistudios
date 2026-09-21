export interface VectorAspect {
  id: 'prime' | 'flux' | 'noetic';
  name: string;
  ancientName: string;
  domain: string;
  manifestation: string;
  color: string;
  badgeBg: string;
  badgeBorder: string;
  description: string;
  keyPrinciples: string[];
}

export interface ArcanotechAdvancement {
  id: string;
  title: string;
  subtitle: string;
  category: 'propulsion' | 'communication' | 'defense' | 'metallurgy' | 'biomancy' | 'energy';
  inventorOrGuild: string;
  era: string;
  coreMechanism: string;
  powerFuel: string;
  dailyImpact: string;
  militaryImpact: string;
  operationalRisk: string;
  schematicDetails: {
    primaryVector: string;
    secondaryVector: string;
    efficiencyRating: string;
    maintenanceCycle: string;
  };
}

export interface PractitionerCaste {
  id: string;
  role: string;
  title: string;
  prevalence: string;
  accessPrerequisite: string;
  primaryTools: string[];
  trainingPeriod: string;
  biologicalToll: string;
  socialStanding: string;
  quote: string;
}

export interface LimitationPeril {
  id: string;
  name: string;
  type: 'universal_law' | 'pathology' | 'ecological_toll';
  severity: 'Critical' | 'Catastrophic' | 'Chronic';
  description: string;
  consequences: string;
  prevention: string;
  historicalIncident: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  era: string;
  impactLevel: 'Regional' | 'Global' | 'Civilizational';
  summary: string;
  legacy: string;
  factionsInvolved: string[];
}

export interface DailyLifeSphere {
  id: string;
  domain: string;
  preConfluence: string;
  postConfluence: string;
  commonArtifact: string;
  unforeseenConsequence: string;
}

export const TRIAD_VECTORS: VectorAspect[] = [
  {
    id: 'prime',
    name: 'The Prime Vector',
    ancientName: 'Hylē (The Corporeal Weave)',
    domain: 'Tectonics, Matter, Mass & Geometry',
    manifestation: 'Density modification, crystalline structural bonding, geological shaping, biological lattice knitting.',
    color: '#059669', // Emerald / Malachite
    badgeBg: 'bg-emerald-50',
    badgeBorder: 'border-emerald-200',
    description: 'Governs physical form, atomic density, and spatial geometry. Prime manipulators do not summon matter from nothingness; they rearrange crystalline lattices, alter mass inertia, and dictate how physical substrates endure strain.',
    keyPrinciples: [
      'Inertial Anchoring: Suppressing or multiplying an object’s effective gravitational weight.',
      'Lattice Transmutation: Hardening common iron into diamond-hard Adamantine Steel.',
      'Somatic Knitting: Stimulating accelerated cellular regeneration at the expense of metabolic reserves.'
    ]
  },
  {
    id: 'flux',
    name: 'The Flux Vector',
    ancientName: 'Dynamis (The Prismatic Current)',
    domain: 'Kinetics, Thermodynamics, Light & Arc-Lightning',
    manifestation: 'Thermic gradient generation, graviton velocity, electromagnetic arc-discharge, acoustic shockwaves.',
    color: '#d97706', // Amber / Solar flame
    badgeBg: 'bg-amber-50',
    badgeBorder: 'border-amber-200',
    description: 'Governs kinetic motion, radiant illumination, and energetic transfer. In the Triquel universe, heat and cold are treated as directional vectors rather than simple temperature, allowing engines to siphon thermal potential directly into motion.',
    keyPrinciples: [
      'Gradient Inversion: Drawing ambient heat from a room to superheat a targeted projectile in milliseconds.',
      'Acoustic Wave-Casting: Focusing harmonic pressure waves that liquefy stone or project directional sound.',
      'Arc-Coil Cycling: Transforming pressurized mineral resonance into endless electrical current without combustion.'
    ]
  },
  {
    id: 'noetic',
    name: 'The Noetic Vector',
    ancientName: 'Nous (The Mnemonic Aether)',
    domain: 'Consciousness, Intent, Memory & Temporal Cadence',
    manifestation: 'Thought-telegraphy, sensory projection, memory transcription, predictive calculation, spatial intent fields.',
    color: '#4f46e5', // Indigo / Mind aether
    badgeBg: 'bg-indigo-50',
    badgeBorder: 'border-indigo-200',
    description: 'The cognitive medium through which physical laws are observed and altered. The Noetic Vector bridges mind and machine; it provides the intentional syntax that instructs the Prime and Flux vectors how to behave.',
    keyPrinciples: [
      'Sympathetic Tuning: Entangling two crystal cores so that action upon one instantaneously informs the other.',
      'Mnemonic Encoding: Burning mental calculations or memories directly into crystal phonograph cylinders.',
      'Chrono-Pacing: Subjectively dilating an operator’s cognitive reaction time during high-speed navigation.'
    ]
  }
];

export const ARCANOTECH_ADVANCEMENTS: ArcanotechAdvancement[] = [
  {
    id: 'chrono-engine',
    title: 'Aether-Chrono Turbines',
    subtitle: 'Closed-Loop Thermal Resonance Propulsion',
    category: 'propulsion',
    inventorOrGuild: 'Consortium of the Iron Spire (Guild of Ironwrights)',
    era: 'Year 42 Post-Confluence',
    coreMechanism: 'Utilizes pressurized vaporized Tricite inside counter-oscillating silver chambers. Rather than burning chemical fuel, the engine alternates between Flux thermal induction and Prime compression, generating hundreds of metric tons of torque with zero smoke or soot.',
    powerFuel: 'Refined Grade-IV Azure Tricite canisters (300 operating hours per cell)',
    dailyImpact: 'Powers municipal district boilers, intercontinental passenger rail-dreadnoughts, and subterranean mining boring rigs.',
    militaryImpact: 'Allows land-ironclads and heavy siege crawlers to operate indefinitely behind enemy lines without coal supply chains.',
    operationalRisk: 'Over-frequency redline can cause "Harmonic Cavitation"—an acoustic implosion that collapses the turbine housing into an instantaneous vacuum.',
    schematicDetails: {
      primaryVector: 'Flux (Thermodynamics)',
      secondaryVector: 'Prime (Chamber Pressure)',
      efficiencyRating: '94.2% Kinetic Output',
      maintenanceCycle: 'Every 2,000 leagues'
    }
  },
  {
    id: 'caelum-telegraph',
    title: 'The Caelum Resonant Web',
    subtitle: 'Noetic Entanglement Long-Distance Telephony',
    category: 'communication',
    inventorOrGuild: 'The Scribe-Collegium of Oros',
    era: 'Year 67 Post-Confluence',
    coreMechanism: 'Pairs of synthetically cleaved Tricite crystal wafers are synchronized at sub-harmonic frequencies. When a typist strikes a noetic keyboard in the capital, the resonant needles in distant outposts mirror the vibrations instantly via sympathetic Noetic linkage.',
    powerFuel: 'Ambient electrostatic charge + low-draw distilled brine battery',
    dailyImpact: 'Commodity market prices, weather alarms, disaster warnings, and diplomatic treaties travel across continents in fractions of a second.',
    militaryImpact: 'Eliminated fog-of-war for field marshals; created the world’s first coordinated multi-front naval offensives.',
    operationalRisk: 'Unshielded relay towers occasionally suffer "Noetic Cross-Bleed"—capturing nightmares, phantom thoughts, or dying whispers of nearby townsfolk.',
    schematicDetails: {
      primaryVector: 'Noetic (Sympathetic Mind)',
      secondaryVector: 'Flux (Micro-Oscillation)',
      efficiencyRating: '99.8% Signal Fidelity',
      maintenanceCycle: 'Quarterly crystal re-cleaving'
    }
  },
  {
    id: 'gyro-keels',
    title: 'Gyro-Static Skyship Keels',
    subtitle: 'Inverted Graviton Displacement Ribs',
    category: 'propulsion',
    inventorOrGuild: 'Aeronautical League of Zephyria',
    era: 'Year 78 Post-Confluence',
    coreMechanism: 'Massive keel-beams forged from crystallized Adamantine-Tricite alloy are energized with reverse-polarity Flux currents. This creates a localized repulsive shell against planetary tectonic mass, making a 5,000-ton galleon buoyant in the atmosphere.',
    powerFuel: 'Central Twin-Core Flux Dynamo with liquid mercury coolant',
    dailyImpact: 'Opened high-altitude trade corridors over uncrossable mountain ranges and toxic volcanic salt flats, cutting travel times from months to three days.',
    militaryImpact: 'Airborne bombardment platforms, cloud-skiff interceptors, and high-altitude troop drops behind fortress bastions.',
    operationalRisk: 'Lightning strikes during severe squalls can ground the polarity grid, causing immediate catastrophic gravitational descent.',
    schematicDetails: {
      primaryVector: 'Flux (Graviton Repulsion)',
      secondaryVector: 'Prime (Structural Alloy)',
      efficiencyRating: '88.5% Gravitational Negation',
      maintenanceCycle: 'Pre-flight acoustic inspection'
    }
  },
  {
    id: 'bio-harmonic-grafts',
    title: 'Sympathetic Bio-Harmonic Grafts',
    subtitle: 'Living-Metal Neural Interfaced Prosthetics',
    category: 'biomancy',
    inventorOrGuild: 'The Guild of Ascendant Healers & Chirurgeons',
    era: 'Year 91 Post-Confluence',
    coreMechanism: 'Fine threads of spun silver-Tricite are woven into the living peripheral nerves of amputees. The prosthetic limb responds directly to motor intent with sub-millisecond precision, transmitting synthetic tactile sensation via micro-acoustic feedback.',
    powerFuel: 'Endogenous biological bio-electricity + internal kinetic rewinding',
    dailyImpact: 'Restores labor capabilities and fine dexterity to wounded factory workers, veterans, and artisans with sensory fidelity surpassing natural limbs.',
    militaryImpact: 'Elite shock troops equipped with reinforced pneumatic forearm pistons capable of breaching stone masonry with bare fists.',
    operationalRisk: '"Phantom Resonance Syndrome"—the graft begins echoing surrounding environmental vibrations, causing muscular tremors if near heavy engines.',
    schematicDetails: {
      primaryVector: 'Noetic (Neural Intent)',
      secondaryVector: 'Prime (Micro-Articulated Alloys)',
      efficiencyRating: '96.8% Neural Sync Rate',
      maintenanceCycle: 'Bi-annual nerve-oil calibration'
    }
  },
  {
    id: 'resonant-foundry',
    title: 'Acoustic Loom of Matter',
    subtitle: 'Zero-Emission Vibrational Metallurgy',
    category: 'metallurgy',
    inventorOrGuild: 'Triumvirate Forge-Guilds of Kael',
    era: 'Year 58 Post-Confluence',
    coreMechanism: 'Suspends molten ingots inside standing acoustic sound fields generated by massive tuning steles. Impurities are literally vibrated out of the liquid matrix without blast-smoke or toxic slag, forming hyper-dense metals with zero crystalline grain faults.',
    powerFuel: 'Geothermal steam vents driving acoustic steam horns',
    dailyImpact: 'Plentiful ultra-durable farming plows, pressure vessels, culinary knives that never dull, and hurricane-proof structural girders.',
    militaryImpact: 'Lightweight body armor that can deflect high-velocity rifle projectiles without denting.',
    operationalRisk: 'Auditory destruction: Foundry workers must wear lead-baffled acoustic helmets; accidental harmonic resonance can shatter all glass in a two-mile radius.',
    schematicDetails: {
      primaryVector: 'Prime (Molecular Density)',
      secondaryVector: 'Flux (Harmonic Vibration)',
      efficiencyRating: '99.1% Purity Index',
      maintenanceCycle: 'Constant stele recalibration'
    }
  },
  {
    id: 'null-field-arrays',
    title: 'Null-Resonance Ward Anchors',
    subtitle: 'Harmonic Damping & Magic-Dead Enclosures',
    category: 'defense',
    inventorOrGuild: 'The Sovereign Inquisitorial Directorate',
    era: 'Year 105 Post-Confluence',
    coreMechanism: 'Casts an acoustic anti-phase frequency that neutralizes all Tricite excitation within a spherical perimeter. Inside the ward, spells fizzle into smoke, Aether-Chrono engines stall, and magical communications are severed.',
    powerFuel: 'Depleted Null-Slag cores mounted in counter-rotating lead gyroscopes',
    dailyImpact: 'Installed in courtrooms, maximum-security sanitariums, bank treasuries, and diplomatic treaty pavilions to ensure peace.',
    militaryImpact: 'Portable dampening cannons deployed on battlefields to instantly ground enemy skyships and silence opposing battle-mages.',
    operationalRisk: 'Prolonged exposure induces profound psychological nausea, chronic depression, and severe disorientation in naturally sensitive adepts.',
    schematicDetails: {
      primaryVector: 'Noetic Damping (Phase Cancellation)',
      secondaryVector: 'Flux Suppression',
      efficiencyRating: '100% Magic Deadening',
      maintenanceCycle: 'Weekly slag disposal'
    }
  }
];

export const PRACTITIONER_CASTES: PractitionerCaste[] = [
  {
    id: 'scion-adept',
    role: 'The Resonant Scions (Natural Adepts)',
    title: 'Spontaneous Chiro-Mages & Harmonic Conductors',
    prevalence: '3% to 5% of all live births',
    accessPrerequisite: 'Possession of the "Trifold Node"—a congenital neural bifurcation connecting the auditory cortex directly to the pineal gland, verified through acoustic chime diagnostics at age seven.',
    primaryTools: [
      'Personal Tuning Torc (worn around neck to safeguard the voice)',
      'Acoustic Focus Rods or Somatic Gloves with embedded crystal prisms',
      'Cranial Resonance Dampeners'
    ],
    trainingPeriod: '12 to 15 years in state-sanctioned Harmonic Conservatories',
    biologicalToll: 'Severe chronic migraine, progressive tinnitus, premature greying, and risk of "Crystalline Bloom" in extremities.',
    socialStanding: 'Revered as living national assets, but closely monitored and conscripted into royal academies or military command staff.',
    quote: '“We do not cast magic; we merely become the violin string across which the universe drags its bow.”'
  },
  {
    id: 'instrumentalist',
    role: 'The Guild Instrumentalists (Artificers)',
    title: 'Aether-Mechanics, Clocksmiths & Vector Engineers',
    prevalence: 'Roughly 65% of the skilled urban workforce',
    accessPrerequisite: 'Rigorous education in advanced mathematics, harmonic acoustic geometry, and mineral resonance physics. No biological magic gift required.',
    primaryTools: [
      'Vernier Resonance Calipers',
      'Pneumatic Tuning Wrenches',
      'Acoustic Wave-Prism Goggles',
      'Pre-Etched Runic Punch-Cards'
    ],
    trainingPeriod: '6-year apprenticeship culminating in the submission of a Master Harmonic Device',
    biologicalToll: 'Occasional industrial deafness from turbine testing; mild mercury and crystal-fume inhalation toxicity.',
    socialStanding: 'The dominant middle-to-high economic caste; their guild halls rival nobility in wealth and political influence.',
    quote: '“Let the Scions boast of their bloodlines. With three gears and a calibrated crystal, a tailor can forge a storm.”'
  },
  {
    id: 'operator',
    role: 'The Grid Operators & Deep-Drift Miners',
    title: 'Tricite Extraction Technicians & Pipeline Regulators',
    prevalence: 'Approximately 20% of the industrial populace',
    accessPrerequisite: 'Physical endurance, resistance to high-pressure environments, and basic certification in hazard safety protocols.',
    primaryTools: [
      'Lead-Lined Sealed Hazard Suits',
      'Acoustic Slag-Picks and Resonance Drills',
      'Color-Metric Tricite Radiation Badges'
    ],
    trainingPeriod: '6 months on-the-job training in deep mountain fissures',
    biologicalToll: 'High incidence of "Crystalline Lung" (silicosis equivalent from Tricite dust); shortened life expectancy if working raw veins.',
    socialStanding: 'Working class forming militant labor syndicates; frequent strikes threaten to shut down national energy grids.',
    quote: '“Without our picks in the dark, the high towers of Zephyria would fall out of the clouds tomorrow.”'
  },
  {
    id: 'void-seeker',
    role: 'The Null-Callers & Ash-Weavers (Outcasts)',
    title: 'Illicit Null-Slag Alchemists & Underground Siphoners',
    prevalence: 'Less than 1% (operating covertly)',
    accessPrerequisite: 'Desperation, banishment from guilds, or ideological rejection of the Triune Concord. Many are burned-out former Scions.',
    primaryTools: [
      'Siphon-Cages crafted from blackened lead and bone',
      'Dissonance Needles designed to puncture commercial aether pipes',
      'Null-Glass Daggers'
    ],
    trainingPeriod: 'Oral tradition passed down in shadowy sewer networks and lawless frontier boomtowns',
    biologicalToll: 'Total sensory deadening, emotional numbness, immune collapse, and constant surveillance by state inquisitors.',
    socialStanding: 'Branded as heretics, terrorists, and saboteurs; hunted on sight by the Sovereign Inquisitorial Directorate.',
    quote: '“The Triad claims balance, but it only balances your comfort on the backs of poisoned miners. The Void is the only true equalizer.”'
  }
];

export const LIMITATIONS_AND_PERILS: LimitationPeril[] = [
  {
    id: 'law-of-conservation',
    name: 'The Law of Triune Conservation',
    type: 'universal_law',
    severity: 'Critical',
    description: 'Energy, matter, and intent cannot be birthed ex nihilo. If an adept commands a sudden flash of thermal kinetic energy (Flux), the equilibrium must be repaid: the ambient physical environment is plunged into sub-zero frost (Prime), or the caster sacrifices acute autobiographical memories (Noetic).',
    consequences: 'Improvised or untrained spellcraft almost always results in immediate physical thermal shock, structural collapse of surrounding buildings, or psychological trauma.',
    prevention: 'Pre-balanced ritual arrays and calibrated mechanical heat-sinks that route the reactive vector displacement into water baths or sacrificial stone blocks.',
    historicalIncident: 'The Siege of Alden (Year 88): An adept unleashed a localized heat-wave to melt opposing siege engines, but unintentionally froze his own platoon’s heartbeats solid.'
  },
  {
    id: 'crystalline-bloom',
    name: 'The Crystalline Bloom (Petrification Pathology)',
    type: 'pathology',
    severity: 'Catastrophic',
    description: 'Repeatedly funneling Prime Vector forces through biological nervous tissue causes microscopic crystalline seeds to germinate in the vascular walls. Over years, veins harden into translucent sapphire-blue quartz.',
    consequences: 'Initial symptoms include tingling fingers, iridescent eyes, and stiff joints; terminal stages result in the complete calcification of internal organs into an inanimate, resonant statue.',
    prevention: 'Strict statutory limits on weekly channeling hours; regular chelation infusions with sulfurous mineral brines; using mechanical wands rather than bare skin.',
    historicalIncident: 'The Silent Choir of Saint Valery: A monastery of healing adepts who willingly treated plague victims until all thirty-two monks petrified into sacred singing statues.'
  },
  {
    id: 'amnestic-drift',
    name: 'Amnestic Drift (The Emptying)',
    type: 'pathology',
    severity: 'Chronic',
    description: 'Over-extending Noetic power pulls directly upon the caster’s cognitive reserve. The mind burns its own memory pathways to sustain the energetic feedback loop.',
    consequences: 'Practitioners first lose trivial data (names of colleagues, yesterday’s breakfast), followed by language skills, love for family members, and eventually core self-identity, leaving behind an empty, vacant shell.',
    prevention: 'Mnemonic Anchors: Heavy silver pocket watches or engraved lockets containing handwritten journals that the caster rereads every sunrise to verify their identity.',
    historicalIncident: 'Grand Scholar Judith of Oros: Penned the seminal 12-volume encyclopedia on Harmonic Physics, but woke on the day of publication unable to recognize her own written name.'
  },
  {
    id: 'null-slag-toxicity',
    name: 'Ecological Depletion & Null-Slag Blight',
    type: 'ecological_toll',
    severity: 'Catastrophic',
    description: 'Once high-grade Tricite has exhausted its harmonic cycle inside industrial engines, it collapses into a slag-like, pitch-black amorphous glass known as "Null-Slag". This waste radiates an ambient deadening field that inhibits plant growth, halts clockwork, and induces madness.',
    consequences: 'Vast dead zones where wildlife perishes, mechanical navigation needles spin helplessly, and rainfall turns into acidic mineral sleet.',
    prevention: 'Deep borehole encapsulation inside lead-sheathed basalt vaults; inter-guild recycling initiatives seeking methods to re-tune inert slag.',
    historicalIncident: 'The Great Rust of the Veldt: An illegal dumping ground of 40,000 engine cores caused a thriving farming province of 200,000 people to turn completely barren in three planting seasons.'
  }
];

export const DAILY_LIFE_SPHERES: DailyLifeSphere[] = [
  {
    id: 'domestic',
    domain: 'Home, Hearth & Nutrition',
    preConfluence: 'Smoky wood stoves, guttering tallow candles, salt-cured meats that spoiled in summer.',
    postConfluence: 'Acoustic thermal-plates that boil tea in four seconds without open flame; soft lumina globes glowing warm peach via low-draw crystal filaments; cold-storage ice-lockers fueled by continuous negative-flux pumps.',
    commonArtifact: 'The "Hearth-Chime": A small tabletop bronze cylinder that absorbs room noise and converts it into gentle evening heating.',
    unforeseenConsequence: 'Noise pollution sensitivity: Citizens living near municipal railway hubs suffer insomnia due to low-frequency background hums.'
  },
  {
    id: 'transport',
    domain: 'Transit, Commute & Urban Mobility',
    preConfluence: 'Muddy cobblestones, horse-drawn carts taking three weeks between province capitals, dangerous mountain trails.',
    postConfluence: 'Suspended monorail lines ("Strand-Runners") traveling at 90 mph; friction-canceling river canal barges carrying mountain lumber; pressurized air-ferries connecting hilltop skyscrapers.',
    commonArtifact: 'The Commuter Token: A miniature stamped brass disc attuned to turnstile resonance gates, deducting municipal fare automatically without paper.',
    unforeseenConsequence: 'Skyway congestion and aerial piracy: Merchant airships falling from cloud banks onto suburban rooftops during sudden storms.'
  },
  {
    id: 'medicine',
    domain: 'Public Health, Chirurgery & Longevity',
    preConfluence: 'Amputations with bone saws, high child mortality from bacterial sepsis, untreatable spinal paralysis.',
    postConfluence: 'Acoustic frequency scalpel arrays that make bloodless micro-incisions; bio-harmonic nerve-knitting baths; sympathetic prosthetic limb grafts; rapid water sterilization via ultrasonic reservoirs.',
    commonArtifact: 'The Pulse-Tuned Vial: Medicine bottles whose contents are agitated by harmonic hum to maintain active freshness for decades.',
    unforeseenConsequence: 'Severe socioeconomic lifespan gap: Wealthy guild elites regularly live to 140 with synthetic organ replacements, while mine operators perish at 45.'
  },
  {
    id: 'industry',
    domain: 'Labor, Manufacturing & Agriculture',
    preConfluence: 'Back-breaking hand weaving, horse-drawn plows, blast furnaces cloaked in choking carbon smoke.',
    postConfluence: 'Automated textile looms guided by punched noetic pattern plates; resonant agricultural plows that break frozen winter soil with sonic tremors; completely smokeless acoustic metal smelting.',
    commonArtifact: 'The Mason’s Tuning Hammer: A handheld mallet that tests structural stone integrity by singing a note that exposes hidden internal fractures.',
    unforeseenConsequence: 'Widespread labor riots: "The Luddite Rebellion of Year 82", where displaced dockworkers smashed automated pneumatic cranes.'
  }
];

export const TIMELINE_CHRONICLES: TimelineEvent[] = [
  {
    year: 'Year 0',
    title: 'The Great Confluence & The First Chord',
    era: 'The Dawning Era',
    impactLevel: 'Civilizational',
    summary: 'Natural philosopher Master Theron accidentally struck an alloy of silver, bismuth, and raw azure quartz with an acoustic tuning fork, discovering the triple-phase energy transducer now known as Tricite. Magic transitioned from mystical religion into an empirical science.',
    legacy: 'Established the Tri-Vector framework and dissolved the traditional clerical monopolies over ancient rituals.',
    factionsInvolved: ['The Early Guild of Alchemists', 'The Scholastic Monasteries']
  },
  {
    year: 'Year 42',
    title: 'The Industrial Ignition (First Aether Locomotive)',
    era: 'Era of Iron & Steam-Arcana',
    impactLevel: 'Global',
    summary: 'The maiden voyage of the Iron Sovereign, the world’s first closed-loop aether-chrono locomotive, traversed the 600 leagues between Kael and Zephyria in under 28 hours, breaking all historical transport records.',
    legacy: 'Triggered the planetary Tricite Gold Rush and the rapid colonization of the mountain crags and deep ocean basins.',
    factionsInvolved: ['Consortium of the Iron Spire', 'The Zephyrian Freehold']
  },
  {
    year: 'Year 84',
    title: 'The Great Resonance Schism (The Bio-Machine War)',
    era: 'The Iron War',
    impactLevel: 'Global',
    summary: 'A bitter ideological war erupted between the Iron Concordat (who championed mechanical conduits and artificial engines) and the Sylvan Synod (adepts who believed channeling should remain organic and biologically pure). Devastating air raids and biomechanical chimeras clashed across the continental plains.',
    legacy: 'Resulted in the Treaty of the Three Chimes, legally segregating municipal engineering jurisdictions and banning biological weapon synthesis.',
    factionsInvolved: ['The Iron Concordat', 'The Sylvan Synod', 'The Free League of Artisans']
  },
  {
    year: 'Year 102',
    title: 'The Cataclysm of the Silent Decade',
    era: 'The Era of Reckoning',
    impactLevel: 'Civilizational',
    summary: 'A catastrophic over-frequency runaway at the High Spire of Vael resulted in a 400-league harmonic explosion. Rather than fire, the blast produced a permanent acoustic vacuum: the "Mute Expanse", where sound cannot carry, engines cannot start, and noetic communication dies.',
    legacy: 'Created an uninhabitable quarantine zone in the center of the world and led to the creation of the Sovereign Inquisitorial Directorate.',
    factionsInvolved: ['High Spire Research Council', 'All Continental Kingdoms']
  },
  {
    year: 'Year 125 (Present Day)',
    title: 'The Cold Aether Arms Race & Deep Benthic Claims',
    era: 'The Modern Standoff',
    impactLevel: 'Global',
    summary: 'High-altitude mountain veins of Tricite are nearing commercial exhaustion. The superpower states have mobilized submarine dreadnoughts to stake claim on massive glowing crystal forests on the abyssal ocean floor, while secretly testing "Resonant Dissolver" warheads.',
    legacy: 'The geopolitical climate is poised on a razor’s edge: any skirmish in the deep trenches could detonate global warfare or collapse oceanic food chains.',
    factionsInvolved: ['The Zephyrian Sky-Directorate', 'The Abyssal Mineral Combine', 'The Iron Sovereign League']
  }
];

export interface SynthesizerFormula {
  id: string;
  name: string;
  type: 'Arcanotech Apparatus' | 'Chiro-Mantic Spell' | 'Industrial Process';
  primeInput: string;
  fluxInput: string;
  noeticInput: string;
  frequency: string;
  outputDescription: string;
  conservationToll: string;
  tacticalApplication: string;
}

export const PRESET_FORMULAS: SynthesizerFormula[] = [
  {
    id: 'sonomantic-carbine',
    name: 'Sonomantic Rail-Carbine',
    type: 'Arcanotech Apparatus',
    primeInput: 'Ferrous Adamantine Core',
    fluxInput: 'Acoustic Shockwave (Supersonic)',
    noeticInput: 'Predictive Targeting Reticle',
    frequency: '1,420 Hz (Tri-Phase)',
    outputDescription: 'A shoulder-fired rifle that accelerates cold-forged flechettes to Mach 4 using acoustic standing waves rather than chemical gunpowder. Operates in total silence, producing only a faint metallic ping.',
    conservationToll: 'Produces intense localized sub-zero cooling along the barrel; the shooter’s gloves must be insulated to prevent frostbite.',
    tacticalApplication: 'High-precision sniper reconnaissance and breaching armored skyship observation domes.'
  },
  {
    id: 'cellular-loom',
    name: 'Biomantic Regeneration Loom',
    type: 'Industrial Process',
    primeInput: 'Cultured Bio-Collagen Lattice',
    fluxInput: 'Cellular Vibrational Thermal Bath',
    noeticInput: 'Somatic Memory Template (DNA Echo)',
    frequency: '432 Hz (Harmonic Restorative)',
    outputDescription: 'A glass-lined immersion tank where patients suffering shattered limbs or ruptured organs are suspended. The Tri-Harmonic field reconstructs bone and tissue along the exact noetic memory of their healthy youth.',
    conservationToll: 'Burns tremendous caloric energy from the patient; requires intravenous nutrient broths and induces 48 hours of intense hunger.',
    tacticalApplication: 'Rapid hospital restoration of critically wounded frontline officers and civilian trauma survivors.'
  },
  {
    id: 'graviton-lance',
    name: 'Sky-Shatter Inversion Lance',
    type: 'Chiro-Mantic Spell',
    primeInput: 'Crystalline Ground Anchor',
    fluxInput: 'Graviton Polarity Inversion',
    noeticInput: 'Spatial Vector Imprint',
    frequency: '7,890 Hz (Disruptive High-Pitch)',
    outputDescription: 'The adept drives an acoustic focus spear into the bedrock, instantly creating an upward gravitational geyser in a 50-meter radius. Enemy cavalry, vehicles, and fortifications are hurled 300 feet into the air.',
    conservationToll: 'The adept experiences temporary cognitive blindness and forgets the faces of their closest companions for 24 hours.',
    tacticalApplication: 'Battlefield area denial and defensive perimeter defense against mass mechanized assault.'
  },
  {
    id: 'noetic-cipher-globe',
    name: 'Autonomous Mnemonic Sentinel',
    type: 'Arcanotech Apparatus',
    primeInput: 'Orichalcum Clockwork Spherical Shell',
    fluxInput: 'Electrostatic Hover-Current',
    noeticInput: 'Intruder Intent Sentry Script',
    frequency: '2,160 Hz (Analytical Cadence)',
    outputDescription: 'A floating brass orb that scans the biometric frequencies of approaching individuals. If hostile cognitive intent is detected, it deploys non-lethal acoustic concussive pulses.',
    conservationToll: 'Requires weekly wiping of accumulated memory dust; if neglected, the sentinel develops nervous paranoia.',
    tacticalApplication: 'Autonomous palace perimeter surveillance and vault protection.'
  }
];
