export type GlossaryTerm = {
  term: string;
  slug: string;
  category: "Process" | "Tooling & Software" | "Quality & Defects" | "Profiles & Machinery";
  definition: string;
  relatedPath?: string;
  relatedLabel?: string;
};

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Cold Roll Forming",
    slug: "cold-roll-forming",
    category: "Process",
    definition:
      "A continuous metal-bending process in which flat steel or non-ferrous coil passes through consecutive pairs of contoured, hardened forming rolls at room temperature. Each station incrementally bends the strip until the exact target cross-sectional profile is achieved at high speed and tight tolerance.",
    relatedPath: "/blog/cold-roll-forming-vs-press-brake-vs-extrusion",
    relatedLabel: "Roll Forming vs Press Brake vs Extrusion",
  },
  {
    term: "COPRA RF (Roll Forming Software)",
    slug: "copra-rf",
    category: "Tooling & Software",
    definition:
      "Industry-standard CAD/CAE software developed by dataM Sheet Metal Solutions (Germany) for designing roll forming flower patterns, simulating longitudinal strip edge strain, calculating springback, and generating CNC roll machining profiles. Sedvik Industries uses COPRA RF in-house to achieve ±0.1 mm tolerances.",
    relatedPath: "/blog/copra-roll-tooling-vs-traditional-rollforming",
    relatedLabel: "COPRA vs Traditional Tooling",
  },
  {
    term: "Flower Pattern",
    slug: "flower-pattern",
    category: "Tooling & Software",
    definition:
      "A superimposed cross-sectional engineering drawing showing the progressive bending shape of the metal strip at every forming station from flat coil (station 0) to the finished profile. The flower pattern determines total station count, strip edge strain, and forming stability.",
    relatedPath: "/blog/copra-roll-tooling-vs-traditional-rollforming",
    relatedLabel: "How COPRA Flower Patterns Work",
  },
  {
    term: "Springback",
    slug: "springback",
    category: "Quality & Defects",
    definition:
      "The elastic recovery of cold-formed metal after passing through a forming roll station, causing bend angles to open slightly beyond the roll angle. High-Strength Steel (HSS) exhibits significantly higher springback than mild steel and requires calculated over-bending in the final stations.",
    relatedPath: "/machines/automotive-roll-forming-machine",
    relatedLabel: "Automotive HSS Roll Forming",
  },
  {
    term: "Edge Wave",
    slug: "edge-wave",
    category: "Quality & Defects",
    definition:
      "A wavy ripple defect along the outer edges of a roll-formed section caused when longitudinal membrane strain exceeds the steel's elastic limit during overly aggressive bending between stations. Prevented by adding intermediate forming passes verified via COPRA strain analysis.",
  },
  {
    term: "Oil Canning",
    slug: "oil-canning",
    category: "Quality & Defects",
    definition:
      "Visible elastic buckling or waviness across wide, flat surfaces of thin-gauge roofing or cladding panels (typically 0.3–0.6 mm GI/PPGI). Minimized through proper roll clearance, balanced web tension, and stiffening ribs.",
    relatedPath: "/machines/roofing-roll-forming-machine",
    relatedLabel: "Roofing Roll Forming Machine",
  },
  {
    term: "Camber, Bow, and Twist",
    slug: "camber-bow-twist",
    category: "Quality & Defects",
    definition:
      "Longitudinal straightness deviations in finished sections: bow is vertical curvature, camber is horizontal side sweep, and twist is helical rotation along the part length. Corrected via symmetrical roll pressure and a multi-axis Turk's head straightening unit at the mill exit.",
  },
  {
    term: "End Flare",
    slug: "end-flare",
    category: "Quality & Defects",
    definition:
      "Outward or inward distortion of a section's profile at the leading and trailing cut ends caused by release of residual longitudinal forming stress during cut-off. Controlled through optimized pass progression and sharp, profile-matched shear dies.",
  },
  {
    term: "W-Beam Highway Guard Rail",
    slug: "w-beam-guard-rail",
    category: "Profiles & Machinery",
    definition:
      "A two-corrugation heavy-gauge highway crash barrier profile (typically 312 mm wide, 83 mm deep, 3.0 mm thick high-strength steel under Indian MORTH Section 811 / IRC:119 standards) engineered to absorb vehicle impact energy and redirect errant traffic safely.",
    relatedPath: "/machines/guard-rail-roll-forming-machine",
    relatedLabel: "Guard Rail Roll Forming Machine",
  },
  {
    term: "Thrie-Beam Guard Rail",
    slug: "thrie-beam-guard-rail",
    category: "Profiles & Machinery",
    definition:
      "A three-corrugation heavy-duty highway barrier profile (approximately 506 mm wide, 2.5–4.0 mm high-strength steel) offering higher impact containment than W-beam for expressways, bridge approaches, and heavy commercial truck corridors.",
    relatedPath: "/blog/highway-guard-rail-roll-forming-machine-buyers-guide-india",
    relatedLabel: "Guard Rail Machine Buyer's Guide",
  },
  {
    term: "Pre-Punching vs Post-Punching",
    slug: "pre-punching-vs-post-punching",
    category: "Process",
    definition:
      "Pre-punching pierces bolt holes, slots, or notches into the flat steel strip before it enters the forming rolls (faster, simpler tooling); post-punching pierces holes after forming to hold tighter hole-to-bend tolerances when forming deformation would otherwise distort nearby cutouts.",
  },
  {
    term: "Flying Cut-Off vs Stop-to-Cut",
    slug: "flying-cut-off",
    category: "Process",
    definition:
      "In a stop-to-cut line, the forming rolls briefly pause while the hydraulic shear cuts the profile; in a flying cut-off line, a servo-synchronized shear carriage accelerates to match strip speed and cuts continuously without halting production, maximizing metres per minute.",
  },
  {
    term: "Decoiler (Uncoiler)",
    slug: "decoiler",
    category: "Profiles & Machinery",
    definition:
      "The coil-handling machine positioned at the entry of a roll forming line that supports heavy slit steel coils (typically 3 to 10+ metric tonnes) on an expanding mandrel and feeds flat strip smoothly into the entry guide or pre-punch press.",
  },
  {
    term: "K-Factor & Neutral Axis",
    slug: "k-factor-neutral-axis",
    category: "Tooling & Software",
    definition:
      "The neutral axis is the plane inside a metal sheet thickness that experiences neither tension nor compression during bending. The K-factor (ratio of neutral axis distance from inside surface to total thickness) is used to calculate exact flat coil strip width before slitting.",
  },
  {
    term: "PPGI / PPGL Coil",
    slug: "ppgi-ppgl-coil",
    category: "Profiles & Machinery",
    definition:
      "Pre-Painted Galvanized Iron (PPGI) and Pre-Painted Galvalume Steel (PPGL) — factory colour-coated corrosion-resistant steel coils widely roll-formed into trapezoidal roofing, sinusoidal corrugated sheets, rolling shutters, and acoustic noise barrier panels.",
    relatedPath: "/machines/corrugated-sheet-roll-forming-machine",
    relatedLabel: "Corrugated Sheet Roll Forming Machine",
  },
  {
    term: "Pittsburgh Lock Seam",
    slug: "pittsburgh-lock-seam",
    category: "Profiles & Machinery",
    definition:
      "An interlocking folded pocket seam roll-formed along the edge of galvanized sheet metal ducts so rectangular HVAC duct sections lock tightly together without welding, minimizing air leakage in commercial and cleanroom ventilation.",
    relatedPath: "/machines/air-ducts-roll-forming-machine",
    relatedLabel: "Air Ducts Roll Forming Machine",
  },
  {
    term: "C-Rail Festoon Section",
    slug: "c-rail-festoon-section",
    category: "Profiles & Machinery",
    definition:
      "A precision cold-formed C-shaped steel track profile that guides wheeled festoon trolleys carrying power cables and pneumatic hoses along overhead crane bridges, hoists, and automated industrial conveyors.",
    relatedPath: "/products/c-rail-festoon-sections",
    relatedLabel: "C Rail Festoon Sections",
  },
  {
    term: "Wiper Carrier Section (CNC Guideway)",
    slug: "wiper-carrier-section",
    category: "Profiles & Machinery",
    definition:
      "A tight-tolerance thin-gauge (0.3–1.0 mm) stainless or mild steel roll-formed profile that holds polyurethane, rubber, or felt wiper lips on CNC machine tool telescopic slideway covers to seal out hot chips and coolant.",
    relatedPath: "/products/cnc-machines-wiper-sections",
    relatedLabel: "CNC Machines Wiper Sections",
  },
  {
    term: "UPVC Reinforcement Section",
    slug: "upvc-reinforcement-section",
    category: "Profiles & Machinery",
    definition:
      "A galvanized roll-formed steel channel (typically 1.0–2.0 mm thick in U, C, G, or closed-box shapes) inserted inside extruded UPVC window and door frames to provide wind-load rigidity and hardware screw retention.",
    relatedPath: "/machines/upvc-reinforcement-machine",
    relatedLabel: "UPVC Reinforcement Machine",
  },
  {
    term: "Pass Line (Forming Line Datum)",
    slug: "pass-line",
    category: "Tooling & Software",
    definition:
      "The fixed horizontal and vertical reference axis running through all roll forming stands along which the bottom web of the profile travels smoothly without vertical jogging, ensuring consistent forming torque and minimum strip distortion.",
  },
];
