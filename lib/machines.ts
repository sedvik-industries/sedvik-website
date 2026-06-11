export type MachineSpec = { label: string; value: string };

export type Machine = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  specs: MachineSpec[];
  features: string[];
  applications: string[];
};

export const machines: Machine[] = [
  {
    slug: "standard-roll-forming-machine",
    name: "Standard Roll Forming Machine",
    tagline: "Precision rollforming for any section profile",
    description:
      "Sedvik's Standard Roll Forming Machine is a fully automatic, heavy-duty machine designed for precision rollforming of a wide range of structural section profiles. Built with mild steel construction and CNC-machined components, each machine is designed using COPRA roll tooling software (dataM, Germany) to meet exact customer specifications. From simple C/Z sections to highly sophisticated custom profiles, these machines deliver consistent accuracy and high output across every production run.",
    image: "/products/custom-rollforming-sections-v4.png",
    specs: [
      { label: "Power", value: "Customised" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "Mild Steel" },
      { label: "Stations", value: "Customised" },
      { label: "Profile", value: "As per drawing" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Designed using COPRA software (dataM, Germany) for accurate tooling",
      "CNC-machined forming rolls for tight dimensional tolerances",
      "Fully automatic operation with PLC control",
      "Configurable for simple to highly sophisticated profiles",
      "In-house designed and manufactured at Bangalore",
    ],
    applications: [
      "Structural C and Z purlins",
      "Cable trays and cable management sections",
      "Solar panel mounting rails",
      "Agricultural greenhouse channel structures",
      "General industrial rollformed sections",
    ],
  },
  {
    slug: "roofing-roll-forming-machine",
    name: "Roofing Roll Forming Machine",
    tagline: "High-speed trapezoidal and corrugated roofing sheet production",
    description:
      "A purpose-built fully automatic rollforming machine for producing trapezoidal and corrugated roofing profiles at high speed. Featuring 18 forming stations and an automatic cut-to-length system, this machine handles GI and colour-coated steel for residential, industrial, and agricultural roofing applications. Designed and manufactured at Sedvik's Peenya, Bangalore facility to deliver reliable, high-output roofing sheet production.",
    image: "/products/roofing-roll-forming-machine-v2.png",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Stations", value: "18" },
      { label: "Power", value: "20 HP" },
      { label: "Voltage", value: "500V" },
      { label: "Material", value: "GI / Colour-Coated Steel" },
      { label: "Cutting", value: "Fully Automatic" },
    ],
    features: [
      "18-station progressive forming for precise profile geometry",
      "Fully automatic cut-to-length system",
      "Handles GI and pre-painted colour-coated coil stock",
      "High output suited for industrial-scale production",
      "Custom roofing profile tooling available",
    ],
    applications: [
      "Industrial warehouse and factory roofing",
      "Residential roofing sheet manufacturing",
      "Agricultural shed and barn roofing",
      "Cold storage facility cladding",
      "Pre-engineered building systems",
    ],
  },
  {
    slug: "corrugated-sheet-roll-forming-machine",
    name: "Corrugated Sheet Roll Forming Machine",
    tagline: "High-speed rollforming for corrugated steel sheet profiles",
    description:
      "Sedvik's Corrugated Sheet Roll Forming Machine is purpose-built for producing sinusoidal corrugated sheet profiles from GI and colour-coated steel coil at high production speeds. The machine features precision-machined corrugated forming rolls across multiple stations, delivering consistent wave pitch and depth across the full sheet width. Designed and manufactured at Sedvik's Peenya, Bangalore facility, it is widely used by roofing sheet manufacturers, cladding fabricators, and pre-engineered building suppliers.",
    image: "/products/corrugated-sheet-machine.png",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "GI / Colour-Coated Steel / SS" },
      { label: "Gauge", value: "0.3 – 0.8 mm" },
      { label: "Profile", value: "Sinusoidal Corrugated" },
      { label: "Cutting", value: "Automatic Cut-to-Length" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Precision-machined corrugated forming rolls for consistent wave profile",
      "Handles GI and pre-painted colour-coated coil stock",
      "Fully automatic cut-to-length for any sheet size",
      "High-speed production suitable for industrial-scale output",
      "Custom corrugation pitch and depth available to specification",
    ],
    applications: [
      "Industrial warehouse and factory roofing sheets",
      "Agricultural shed and barn roofing and cladding",
      "Pre-engineered building roof and wall cladding",
      "Residential roofing sheet manufacturing",
      "Cold storage and refrigeration facility cladding",
    ],
  },
  {
    slug: "guard-rail-roll-forming-machine",
    name: "Guard Rail Roll Forming Machine",
    tagline: "Heavy-duty rollforming for highway and safety guard rail sections",
    description:
      "Sedvik's Guard Rail Roll Forming Machine is purpose-built for producing W-beam and thrie-beam highway guard rail sections from high-strength steel coil. The machine forms the distinctive corrugated W-profile guard rail at high production speeds, incorporating in-line punching for the bolt fixing holes required in highway safety barrier installations. Built with a heavy-duty green steel frame and precision hydraulic forming tooling, this machine is designed for continuous high-output production of road safety guard rail sections to national highway standards.",
    image: "/products/guard-rail-roll-forming-machine.png",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "High Strength Steel" },
      { label: "Gauge", value: "2.5 – 4.0 mm" },
      { label: "Profile", value: "W-Beam / Thrie-Beam" },
      { label: "Punching", value: "In-line Automatic" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Heavy-duty frame construction for high-strength steel forming",
      "Produces W-beam and thrie-beam highway guard rail profiles",
      "In-line automatic punching for bolt fixing holes",
      "High-speed production for road infrastructure projects",
      "Hydraulic forming tooling for consistent profile geometry",
    ],
    applications: [
      "National highway safety barrier manufacture",
      "Expressway and motorway guard rail production",
      "Bridge parapet and road divider guard rail sections",
      "Mountain road crash barrier fabrication",
      "Toll plaza and traffic management barrier systems",
    ],
  },
  {
    slug: "door-frame-roll-forming-machine",
    name: "Door Frame Roll Forming Machine",
    tagline: "Dedicated rollforming for steel door frame sections",
    description:
      "A specialised rollforming machine designed and built for the continuous production of steel door frame sections from mild steel coil stock. Engineered to produce consistently dimensioned door frame profiles, this machine is used by door frame manufacturers across India. Configurable to single or double rabbet profiles as per customer drawing, it delivers uniform output with minimal operator intervention.",
    image: "/products/door-frame-roll-forming-machine-v3.png",
    specs: [
      { label: "Type", value: "Roll Forming Machine" },
      { label: "Material", value: "Mild Steel" },
      { label: "Profile", value: "As per drawing" },
      { label: "Output", value: "Customer specified" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Configured to customer's door frame profile drawing",
      "Consistent dimensional accuracy for uniform door fit",
      "Suitable for single and double rabbet door profiles",
      "Mild steel construction for long machine life",
      "Low maintenance, continuous production design",
    ],
    applications: [
      "Residential building door frame manufacturing",
      "Commercial building door frame production",
      "Industrial facility entrance door systems",
      "Pre-hung door set manufacturing lines",
    ],
  },
  {
    slug: "automotive-roll-forming-machine",
    name: "Automotive Roll Forming Machine",
    tagline: "High-precision rollforming for automotive body and structural sections",
    description:
      "Sedvik's Automotive Roll Forming Machine is engineered for the high-precision demands of the automotive industry. Producing door channels, window guide rails, bumper reinforcements, and structural body sections from high-strength steel, this machine meets the tight dimensional tolerances required by automotive OEMs and Tier-1 suppliers. Tooling is designed using COPRA software for exact profile compliance.",
    image: "/products/automotive-roll-forming-machine-v2.png",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "High Strength Steel" },
      { label: "Tolerance", value: "±0.1mm" },
      { label: "Stations", value: "Up to 24" },
      { label: "Control", value: "PLC / CNC" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Tight dimensional tolerances for OEM compliance",
      "COPRA-designed tooling for automotive profile accuracy",
      "Handles high-strength and ultra-high-strength steel grades",
      "PLC / CNC control for repeatable production quality",
      "In-line punching and notching options available",
    ],
    applications: [
      "Door channel and window guide rail production",
      "Bumper reinforcement beam manufacturing",
      "Seat rail and structural body section forming",
      "Bus body section and frame manufacture",
      "Automotive Tier-1 component supply",
    ],
  },
  {
    slug: "upvc-reinforcement-machine",
    name: "UPVC Reinforcement Machine",
    tagline: "Steel reinforcement strip rollforming for UPVC profiles",
    description:
      "The Sedvik UPVC Reinforcement Machine produces precision-formed steel reinforcement strips inserted into UPVC window and door profiles. These thin-gauge steel sections are rollformed to tight tolerances to ensure a perfect fit within standard UPVC extrusion channels. Available in galvanized steel for corrosion resistance, this machine is widely used by UPVC window and door fabricators across India.",
    image: "/products/upvc2.png",
    specs: [
      { label: "Material", value: "Galvanized Steel" },
      { label: "Gauge", value: "1.0 – 2.0 mm" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Profile", value: "As per UPVC section" },
      { label: "Finish", value: "Galvanized" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Rollformed to exact UPVC extrusion channel dimensions",
      "Galvanized steel for corrosion resistance",
      "Consistent cross-section for reliable insertion fit",
      "Produces straight lengths with auto cut-to-length",
      "Custom profile tooling for any UPVC section size",
    ],
    applications: [
      "UPVC window frame reinforcement strips",
      "UPVC door frame structural inserts",
      "Sliding window channel reinforcement",
      "UPVC partition system structural sections",
    ],
  },
  {
    slug: "greenhouse-roll-forming-machine",
    name: "Greenhouse Roll Forming Machine",
    tagline: "Omega and hip channel rollforming for greenhouse structures",
    description:
      "Sedvik's Greenhouse Roll Forming Machine produces the galvanized channel sections used in modern agricultural greenhouse structures — including omega profiles, hip sections, gutter channels, and purlin sections. Manufactured from 0.8–1.2mm GI coil, these sections are designed for a 15+ year service life in humid agricultural environments. The machine is configured to produce the full range of greenhouse structural sections required by greenhouse fabricators and farmers.",
    image: "/products/greenhouse-roll-forming-machine-v3.png",
    specs: [
      { label: "Material", value: "Galvanized Iron" },
      { label: "Gauge", value: "0.5 – 1.2 mm" },
      { label: "Profile", value: "Omega / Hip / Gutter" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Finish", value: "Galvanized" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Produces omega, hip, gutter, and purlin channel sections",
      "GI coil input for corrosion-resistant output sections",
      "Designed for 15+ year greenhouse service life",
      "Fully automatic production with auto cut-to-length",
      "Custom section profiles for any greenhouse system",
    ],
    applications: [
      "Polyhouse and greenhouse structural framework",
      "Agricultural tunnel structure sections",
      "Shade net house framing channels",
      "Hydroponic greenhouse structural systems",
      "Floriculture and horticulture greenhouse construction",
    ],
  },
  {
    slug: "air-ducts-roll-forming-machine",
    name: "Air Ducts Roll Forming Machine",
    tagline: "Rectangular and flat-oval duct section rollforming for HVAC",
    description:
      "Sedvik's Air Duct Roll Forming Machine produces the rectangular and flat-oval duct sections used in building HVAC (Heating, Ventilation and Air Conditioning) systems. Forming galvanized steel coil into precise duct profiles at high speed, this machine is used by ductwork fabricators supplying commercial buildings, industrial facilities, and cleanroom installations. Custom duct sizes and lock-seam profiles are available to specification.",
    image: "/products/air-ducts-roll-forming-machine.jpg",
    specs: [
      { label: "Material", value: "Galvanized Steel" },
      { label: "Gauge", value: "0.5 – 1.5 mm" },
      { label: "Profile", value: "Rectangular / Flat-Oval" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Seam", value: "Pittsburgh / Snap Lock" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "High-speed production of rectangular duct sections",
      "Pittsburgh and snap-lock seam options available",
      "Handles 0.5–1.5mm galvanized steel coil",
      "Fully automatic with cut-to-length control",
      "Custom duct size profiles to specification",
    ],
    applications: [
      "Commercial building HVAC ductwork fabrication",
      "Industrial ventilation system duct sections",
      "Cleanroom and pharmaceutical facility air systems",
      "Data centre precision cooling duct manufacture",
      "Cold storage and refrigeration duct systems",
    ],
  },
  {
    slug: "rolling-shutter-roll-forming-machine",
    name: "Rolling Shutter Roll Forming Machine",
    tagline: "High-speed rollforming of rolling shutter slat profiles",
    description:
      "Sedvik's Rolling Shutter Roll Forming Machine produces the interlocking slat profiles used in rolling shutter doors and shutters for commercial, industrial, and residential applications. Available for standard curved, flat, and perforated shutter slat profiles, this machine handles GI and colour-coated coil up to 0.8mm thickness at high production speed. Widely used by rolling shutter manufacturers across India and exported internationally.",
    image: "/products/rolling-shutter-roll-forming-machine-v2.png",
    specs: [
      { label: "Material", value: "GI / Colour-Coated Steel" },
      { label: "Gauge", value: "Up to 0.8 mm" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Profile", value: "Curved / Flat / Perforated" },
      { label: "Cutting", value: "Automatic" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Produces curved, flat, and perforated shutter slat profiles",
      "Handles GI and pre-painted colour-coated coil",
      "Automatic cut-to-length for any shutter height",
      "High-speed production for commercial-scale output",
      "Tooling configurable for multiple slat profile types",
    ],
    applications: [
      "Commercial rolling shutter door manufacturing",
      "Industrial facility security shutter production",
      "Garage door shutter slat forming",
      "Retail shop front rolling shutter systems",
      "Perforated ventilated shutter fabrication",
    ],
  },
  {
    slug: "noise-barrier-roll-forming-machine",
    name: "Noise Barrier Roll Forming Machine",
    tagline: "Heavy-duty rollforming for highway and railway noise barrier panels",
    description:
      "Sedvik's Noise Barrier Roll Forming Machine is a heavy-duty machine purpose-built for producing the profiled steel panels used in highway, expressway, and railway noise barrier wall systems. Featuring a robust blue steel frame with precision hydraulic forming tooling, the machine forms thick-gauge galvanized or colour-coated steel coil into the corrugated or trapezoidal panel profiles required for acoustic barrier installations. Designed and manufactured at Sedvik's Peenya, Bangalore facility and branded with the Sedvik nameplate, this machine is built for long-service continuous production in noise barrier panel manufacturing environments.",
    image: "/products/noise-barrier-roll-forming-machine.png",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "GI / Colour-Coated Steel" },
      { label: "Gauge", value: "1.0 – 3.0 mm" },
      { label: "Profile", value: "Corrugated / Trapezoidal" },
      { label: "Frame", value: "Heavy-Duty Steel" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Heavy-duty blue steel frame for high-gauge steel forming",
      "Precision hydraulic tooling for consistent panel geometry",
      "Handles GI and pre-painted colour-coated coil stock",
      "Produces corrugated and trapezoidal noise barrier profiles",
      "Sedvik-engineered and branded machine — in-house manufactured",
    ],
    applications: [
      "National highway and expressway noise barrier panels",
      "Railway corridor acoustic barrier wall fabrication",
      "Urban road noise barrier construction",
      "Industrial noise enclosure panel production",
      "Airport perimeter acoustic barrier systems",
    ],
  },
  {
    slug: "storage-rack-roll-forming-machine",
    name: "Storage Rack Roll Forming Machine",
    tagline: "Heavy-duty rollforming for pallet rack uprights and beams",
    description:
      "Sedvik's Storage Rack Roll Forming Machine produces the structural sections used in heavy-duty pallet racking and industrial storage rack systems — including upright columns, horizontal beams, diagonal braces, and base plates. Designed for high-strength steel input to meet the load-bearing requirements of warehouse racking systems, this machine delivers consistent section geometry and high output for rack manufacturers.",
    image: "/products/storage-rack-roll-forming-machine-v2.png",
    specs: [
      { label: "Material", value: "High Strength Steel" },
      { label: "Gauge", value: "1.5 – 3.0 mm" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Sections", value: "Upright / Beam / Brace" },
      { label: "Control", value: "PLC" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Produces pallet rack uprights, beams, and diagonal braces",
      "Handles 1.5–3.0mm high-strength steel coil",
      "PLC-controlled for consistent dimensional output",
      "Fully automatic with cut-to-length and punching",
      "Custom section profiles for any rack system design",
    ],
    applications: [
      "Warehouse pallet racking system manufacture",
      "Heavy-duty industrial storage rack production",
      "Cold storage and freezer racking sections",
      "Retail display shelving system sections",
      "Automated storage and retrieval system (ASRS) rack manufacture",
    ],
  },
];

export function getMachine(slug: string): Machine | undefined {
  return machines.find((m) => m.slug === slug);
}
