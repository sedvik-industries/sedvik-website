export type Industry = {
  slug: string;
  name: string;
  headline: string;
  tagline: string;
  description: string;
  standards: string[];
  challenges: string[];
  solutions: string[];
  specs: { label: string; value: string }[];
  machineSlugs: string[];
  productSlugs: string[];
  blogSlugs: string[];
  faqs: { question: string; answer: string }[];
};

export const industries: Industry[] = [
  {
    slug: "construction-roofing",
    name: "Construction & Roofing",
    headline: "ROLL FORMING FOR CONSTRUCTION, ROOFING & PEB",
    tagline:
      "High-speed roofing sheet machines, corrugated cladding lines, rolling shutters, drywall studs, and steel door/window frames.",
    description:
      "Pre-engineered building (PEB) fabricators, roofing coil service centers, and commercial contractors across India and the Middle East rely on Sedvik Industries for high-output cold roll forming lines and precision building sections. From 18-station trapezoidal and sinusoidal roofing machines to India's first embossed rolling shutter systems and interior drywall framing, Sedvik delivers durable machinery engineered for continuous multi-shift operation.",
    standards: [
      "IS 14246 / IS 277 Galvanized & Pre-Painted Steel Coils",
      "Uniform rib height and pitch for weather-tight overlap",
      "Zero-scratch forming on PPGI / PPGL colour-coated finishes",
    ],
    challenges: [
      "Paint scuffing and zinc flaking on pre-painted roofing coils at high line speeds",
      "Length-to-length inconsistency causing site overlap leakage on long-span PEB roofs",
      "High scrap during profile changeovers across residential and industrial orders",
    ],
    solutions: [
      "COPRA-simulated progressive 18-station pass geometry eliminates paint film stress",
      "Hardened CNC-turned rolls with polished surfaces preserve colour-coated finishes",
      "PLC automatic cut-to-length systems hold precise sheet lengths across full coils",
    ],
    specs: [
      { label: "Typical Gauges", value: "0.3 – 1.2 mm" },
      { label: "Materials", value: "GI / PPGI / PPGL / MS" },
      { label: "Profiles", value: "Trapezoidal, Corrugated, Stud/Track, Shutter Slat, Door Frame" },
      { label: "Notable Client", value: "Kirby, Kuwait (PEB Leader)" },
    ],
    machineSlugs: [
      "roofing-roll-forming-machine",
      "corrugated-sheet-roll-forming-machine",
      "rolling-shutter-roll-forming-machine",
      "door-frame-roll-forming-machine",
      "upvc-reinforcement-machine",
    ],
    productSlugs: [
      "interior-partition-sections",
      "steel-window-frames-gi",
      "metal-door-frame",
      "weather-strip",
    ],
    blogSlugs: [
      "roofing-solar-storage-rack-roll-forming-machines-comparison",
      "top-roll-forming-machine-manufacturers-india-2026",
    ],
    faqs: [
      {
        question: "What steel thickness do Sedvik roofing and shutter machines handle?",
        answer:
          "Sedvik roofing, corrugated sheet, and rolling shutter roll forming machines process 0.3 mm to 0.8 mm GI, PPGI, colour-coated, and stainless steel coils, while door frame and UPVC reinforcement machines handle 1.0 mm to 2.0 mm.",
      },
      {
        question: "Does Sedvik manufacture embossed rolling shutter machines?",
        answer:
          "Yes. Sedvik Industries pioneered embossed rolling shutter roll forming machinery — the first of its kind in India — alongside curved, flat, and perforated shutter slat lines.",
      },
    ],
  },
  {
    slug: "highway-infrastructure",
    name: "Highway & Road Infrastructure",
    headline: "HEAVY-DUTY GUARD RAIL & NOISE BARRIER MACHINERY",
    tagline:
      "W-beam & Thrie-beam highway crash barrier lines and acoustic noise barrier roll forming machines for expressways and railways.",
    description:
      "National highway corridors, expressways, bridges, and railway projects require heavy-gauge cold roll forming machinery capable of forming 2.5 mm to 4.0 mm high-strength steel without frame deflection or hole-pitch drift. Sedvik Industries builds turnkey W-beam and Thrie-beam guard rail lines with integrated hydraulic in-line punching, alongside corrugated and trapezoidal acoustic noise barrier roll formers.",
    standards: [
      "MORTH Section 811 & IRC:119 Metal Beam Crash Barrier Compliance",
      "IS 2062 E250 / E350 & Fe410 High-Strength Steel Forming",
      "Synchronized splice-bolt and post-mounting hole pitch accuracy",
    ],
    challenges: [
      "Massive separating forces in 3.0–4.0 mm HSS causing light-duty shafts to deflect",
      "Manual offline punching of 45+ kg guard rails creating major factory bottlenecks",
      "Camber and bow preventing clean bolt-up across 4-metre expressway spans",
    ],
    solutions: [
      "Heavy-duty structural steel stands and oversized alloy shafts engineered for 4.0 mm HSS",
      "Integrated PLC hydraulic in-line punching for splice and post slots in a single pass",
      "COPRA RF springback modeling ensures true wave depth and zero-camber straightness",
    ],
    specs: [
      { label: "Typical Gauges", value: "1.0 – 4.0 mm" },
      { label: "Materials", value: "High-Strength Steel / GI / Colour-Coated" },
      { label: "Profiles", value: "W-Beam, Thrie-Beam, Acoustic Noise Barrier, Fencing" },
      { label: "Automation", value: "In-line Hydraulic Punching + PLC Cut-to-Length" },
    ],
    machineSlugs: [
      "guard-rail-roll-forming-machine",
      "noise-barrier-roll-forming-machine",
      "standard-roll-forming-machine",
    ],
    productSlugs: ["security-fencing", "custom-rollforming-sections"],
    blogSlugs: [
      "highway-guard-rail-roll-forming-machine-buyers-guide-india",
      "roll-forming-machine-price-india-2026-cost-breakdown",
    ],
    faqs: [
      {
        question: "Are Sedvik Guard Rail Roll Forming Machines compliant with NHAI / MORTH standards?",
        answer:
          "Yes. Sedvik builds heavy-duty guard rail lines engineered to form 2.5–4.0 mm high-strength steel into standard MORTH/IRC W-beam and Thrie-beam highway crash barrier profiles with synchronized in-line bolt-hole punching.",
      },
      {
        question: "Does Sedvik also supply machines for highway acoustic noise barriers?",
        answer:
          "Yes. Our Noise Barrier Roll Forming Machine forms 1.0–3.0 mm GI and colour-coated steel into corrugated and trapezoidal acoustic panels for expressways, railways, and urban corridors.",
      },
    ],
  },
  {
    slug: "automotive-oem",
    name: "Automotive & Commercial Vehicles",
    headline: "OEM-GRADE ±0.1 MM AUTOMOTIVE ROLL FORMING",
    tagline:
      "Up to 24-station PLC/CNC roll forming lines for bus body frames, door channels, bumper reinforcements, and CNC wiper carriers.",
    description:
      "Automotive OEMs and Tier-1 commercial vehicle body builders require repeatable ±0.1 mm tolerances in high-strength and ultra-high-strength steels so sections drop seamlessly into robotic weld jigs. Backed by leadership experience from Chicago Roll Company (USA), Shape Corporation (USA), and DEMAG AG (Germany), Sedvik Industries has supplied roll forming machinery and precision profiles to Volvo, JBM, Tata Marcopolo, MG Auto, and ACGL Goa.",
    standards: [
      "±0.1 mm cross-sectional tolerance across production coils",
      "COPRA RF finite-element edge-strain verification for HSS/UHSS",
      "Repeatable CNC-machined spare rolls with digital twin geometry",
    ],
    challenges: [
      "Severe springback and twist when cold-forming High-Strength Steel (HSS) channels",
      "Multi-flange asymmetric bus body and window guide profiles failing manual tooling trials",
      "Strict Tier-1 PPAP dimensional consistency across high-volume vehicle programmes",
    ],
    solutions: [
      "Up to 24 progressive forming stations engineered in COPRA RF (dataM, Germany)",
      "In-house CNC turning centers ensure concentric hardened alloy rolls",
      "Integrated PLC/CNC in-line punching, notching, and precision sweep/cut-off options",
    ],
    specs: [
      { label: "Tolerance", value: "±0.1 mm" },
      { label: "Stations", value: "Up to 24 Stations" },
      { label: "Materials", value: "HSS / UHSS / MS / SS" },
      { label: "Notable Clients", value: "Volvo, JBM, Tata Marcopolo, MG Auto, ACGL Goa" },
    ],
    machineSlugs: [
      "automotive-roll-forming-machine",
      "standard-roll-forming-machine",
    ],
    productSlugs: [
      "custom-rollforming-sections",
      "cnc-machines-wiper-sections",
      "weather-strip",
    ],
    blogSlugs: [
      "automotive-roll-forming-india-oem-tolerance-guide",
      "copra-roll-tooling-vs-traditional-rollforming",
    ],
    faqs: [
      {
        question: "Which automotive companies have worked with Sedvik Industries?",
        answer:
          "Sedvik Industries has worked with leading commercial vehicle and automotive manufacturers including Volvo, JBM, Tata Marcopolo, MG Auto, and ACGL (Goa).",
      },
      {
        question: "What tolerances can Sedvik hold on automotive roll formed sections?",
        answer:
          "Using COPRA roll tooling design software (dataM, Germany) and in-house CNC turning centers, Sedvik achieves dimensional tolerances down to ±0.1 mm on automotive structural and guide rail sections.",
      },
    ],
  },
  {
    slug: "solar-renewable-energy",
    name: "Solar PV & Industrial Racking",
    headline: "SOLAR MOUNTING & HEAVY STORAGE RACK SOLUTIONS",
    tagline:
      "Galvanized solar PV mounting C/strut sections, pallet racking upright/beam machines, and industrial C-rail festoon tracks.",
    description:
      "India's utility-scale solar farms, commercial rooftop PV EPCs, and automated warehousing facilities rely on corrosion-resistant galvanized channels and load-bearing high-strength pallet rack uprights. Sedvik Industries supplies both finished Solar Mounting Sections and C-Rail Festoon tracks as well as turnkey PLC-controlled roll forming machines with in-line slot punching.",
    standards: [
      "Galvanized (GI) corrosion resistance for 25-year solar PV field life",
      "1.5–3.0 mm High-Strength Steel pallet rack upright & beam forming",
      "Accurate slot and teardrop hole pitch for fast site bolting & ASRS racks",
    ],
    challenges: [
      "Hole-pitch drift in pre-punched solar struts and pallet rack columns",
      "Torsional twist in deep C-channels and slotted struts under structural wind loads",
      "Balancing capital cost between buying job-work sections vs an in-house line",
    ],
    solutions: [
      "Encoder-synchronized PLC in-line punching and hydraulic cut-to-length",
      "COPRA pass design eliminates flange flare and twist on structural C/Z channels",
      "Flexible pathway: start with Sedvik job-work sections and scale to a turnkey line",
    ],
    specs: [
      { label: "Typical Gauges", value: "1.2 – 3.0 mm" },
      { label: "Materials", value: "GI / High-Strength Steel / MS" },
      { label: "Profiles", value: "Solar C/Strut, Pallet Upright/Beam/Brace, C-Rail Festoon" },
      { label: "Control", value: "PLC with In-Line Punching" },
    ],
    machineSlugs: [
      "storage-rack-roll-forming-machine",
      "standard-roll-forming-machine",
    ],
    productSlugs: [
      "solar-mounting-sections",
      "c-rail-festoon-sections",
      "custom-rollforming-sections",
    ],
    blogSlugs: [
      "solar-mounting-structure-roll-forming-guide-india",
      "roofing-solar-storage-rack-roll-forming-machines-comparison",
    ],
    faqs: [
      {
        question: "Can Sedvik supply both solar mounting channels and the machine to manufacture them?",
        answer:
          "Yes. Sedvik manufactures galvanized Solar Mounting Sections (C/Strut profiles) in Bangalore and builds turnkey Standard Roll Forming Machines with in-line punching for solar EPCs and module-mounting manufacturers.",
      },
      {
        question: "What steel thickness does Sedvik's Storage Rack Roll Forming Machine support?",
        answer:
          "Sedvik's Storage Rack Roll Forming Machine forms 1.5 mm to 3.0 mm high-strength steel coil into pallet rack upright columns, horizontal beams, diagonal braces, and base plates.",
      },
    ],
  },
  {
    slug: "agriculture-greenhouse",
    name: "Agriculture, Polyhouse & HVAC",
    headline: "GREENHOUSE CHANNELS & HVAC DUCT ROLL FORMING",
    tagline:
      "Omega, hip, and gutter channel machines built for 15+ year polyhouse life, plus high-speed rectangular & flat-oval HVAC duct lines.",
    description:
      "Modern protected-cultivation greenhouses, hydroponic farms, cold storages, and cleanroom HVAC contractors depend on accurate galvanized sections that resist humid, corrosive environments for decades. Sedvik Industries builds dedicated Greenhouse Roll Forming Machines (omega, hip, gutter, and purlin profiles) and HVAC Air Duct Roll Forming Machines with Pittsburgh and snap-lock seams.",
    standards: [
      "15+ year outdoor corrosion resistance on GI & colour-coated greenhouse sections",
      "Precision Pittsburgh and snap-lock seams for air-tight HVAC ductwork",
      "Cleanroom, pharmaceutical, data-centre, and cold-storage compatibility",
    ],
    challenges: [
      "Inconsistent lock-seam geometry causing air leakage in commercial HVAC ducts",
      "Premature zinc coating damage shortening greenhouse structural life in humid polyhouses",
      "High manual labour cost when bending gutters and duct sections on press brakes",
    ],
    solutions: [
      "Dedicated progressive forming stations protect GI coating integrity",
      "High-speed automated lock-seam and cut-to-length control",
      "Single-pass continuous profiles cut fabrication labour by over 60%",
    ],
    specs: [
      { label: "Typical Gauges", value: "0.5 – 1.5 mm" },
      { label: "Materials", value: "Galvanized Iron (GI) / Galvanized Steel" },
      { label: "Profiles", value: "Omega, Hip, Gutter, Purlin, Rectangular/Flat-Oval HVAC Duct" },
      { label: "Service Life", value: "15+ Year Agricultural Durability" },
    ],
    machineSlugs: [
      "greenhouse-roll-forming-machine",
      "air-ducts-roll-forming-machine",
      "roofing-roll-forming-machine",
    ],
    productSlugs: ["custom-rollforming-sections", "security-fencing"],
    blogSlugs: [
      "roofing-solar-storage-rack-roll-forming-machines-comparison",
      "cold-roll-forming-vs-press-brake-vs-extrusion",
    ],
    faqs: [
      {
        question: "What profiles can Sedvik's Greenhouse Roll Forming Machine manufacture?",
        answer:
          "It manufactures galvanized omega profiles, hip sections, gutter channels, and purlin sections from 0.5–1.2 mm GI coil engineered for 15+ year polyhouse and greenhouse service life.",
      },
      {
        question: "Which seam types are supported on Sedvik's Air Ducts Roll Forming Machine?",
        answer:
          "Sedvik's Air Ducts Roll Forming Machine supports both Pittsburgh and snap-lock seam profiles across 0.5–1.5 mm galvanized steel for rectangular and flat-oval HVAC ducts.",
      },
    ],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
