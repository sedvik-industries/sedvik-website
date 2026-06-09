export type ProductSpec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  image?: string;
  specs: ProductSpec[];
  features: string[];
  applications: string[];
};

export const products: Product[] = [

  // ── Sections & Profiles ──────────────────────────────────────────
  {
    slug: "custom-rollforming-sections",
    name: "Custom Rollforming Sections",
    category: "Sections & Profiles",
    tagline: "Custom cold-formed steel sections to any specification",
    image: "/products/custom-rollforming-sections-v3.png",
    description:
      "Sedvik manufactures custom cold-formed steel sections using precision rollforming equipment and COPRA-designed tooling. Any section profile — C, Z, U, hat, omega, or bespoke shapes — can be produced from mild steel, stainless steel, or galvanized coil to exact customer drawings with tight dimensional tolerances. Ideal for OEM component manufacturers, machine builders, and fabricators requiring consistent rollformed sections.",
    specs: [
      { label: "Material", value: "MS / SS / GI" },
      { label: "Profile", value: "As per drawing" },
      { label: "Tolerance", value: "Tight dimensional" },
      { label: "Type", value: "Roll Formed Section" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Any section profile produced to customer drawing",
      "COPRA software tooling design for dimensional accuracy",
      "Mild steel, stainless steel, and GI material options",
      "Tight tolerances maintained across full production runs",
      "Custom lengths with automatic cut-to-length",
    ],
    applications: [
      "OEM machine component structural sections",
      "Shutter slat and shutter patti sections",
      "Industrial equipment frame sections",
      "General rollforming to customer specification",
    ],
  },

  // ── Rail & Mounting Sections ─────────────────────────────────────
  {
    slug: "c-rail-festoon-sections",
    name: "C Rail Festoon Sections",
    category: "Rail & Mounting Sections",
    tagline: "Industrial C-rail sections for overhead cable festoon systems",
    image: "/products/c-rail-festoon-system-v2.png",
    description:
      "Sedvik's C Rail Festoon Sections are precision roll-formed C-profile steel sections used in industrial overhead cable and hose festoon systems. Providing a smooth internal track surface for festoon trolleys, these sections are used in crane bridge systems, overhead conveyors, and automated machinery installations. Available in mild steel and galvanized finish to customer length requirements.",
    specs: [
      { label: "Profile", value: "C-Rail" },
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Finish", value: "As specified" },
      { label: "Length", value: "Custom" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Precision rollformed C-profile for smooth festoon travel",
      "Compatible with standard festoon trolley hardware",
      "GI and mild steel options available",
      "Custom lengths to project requirement",
      "Consistent internal track surface along full length",
    ],
    applications: [
      "Crane bridge and gantry cable festoon systems",
      "Overhead conveyor cable management",
      "Automated machinery cable and hose guiding",
      "Industrial power and signal cable management",
    ],
  },
  {
    slug: "solar-mounting-sections",
    name: "Solar Mounting Sections",
    category: "Rail & Mounting Sections",
    tagline: "Roll-formed sections for solar panel mounting structures",
    image: "/products/solar-mounting-sections-2.png",
    description:
      "Sedvik's Solar Mounting Sections are precision roll-formed channel sections used in fabricating solar panel mounting sub-structures for rooftop and ground-mounted photovoltaic installations. Available in galvanized steel for long-term outdoor corrosion resistance, these sections are engineered for structural strength, ease of on-site assembly, and compatibility with standard solar mounting hardware.",
    specs: [
      { label: "Profile", value: "C / Z / Hat Section" },
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Finish", value: "Galvanized" },
      { label: "Application", value: "Solar PV Mounting" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Galvanized finish for long-term outdoor corrosion resistance",
      "Compatible with standard solar panel mounting hardware",
      "Structural section geometry for mounting integrity",
      "Custom profile and length available",
      "Lightweight for easy rooftop handling and installation",
    ],
    applications: [
      "Rooftop solar panel mounting structures",
      "Ground-mounted utility-scale solar farms",
      "Commercial and industrial PV installations",
      "Agricultural solar shade and carport structures",
    ],
  },

  // ── Fencing & Security ───────────────────────────────────────────
  {
    slug: "security-fencing",
    name: "Security Fencing",
    category: "Fencing & Security",
    tagline: "Roll-formed steel security fencing sections and panels",
    image: "/products/security-fencing-v3.png",
    description:
      "Sedvik manufactures precision roll-formed steel security fencing sections, including palisade sections, mesh frame borders, and welded panel perimeter profiles. Formed from mild steel and galvanized for outdoor corrosion resistance, these sections are used in perimeter security installations at industrial, commercial, and institutional facilities. Custom section profiles and powder-coat finishes are available to specification.",
    specs: [
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Finish", value: "Galvanized / Powder Coat" },
      { label: "Type", value: "Roll Formed Sections" },
      { label: "Profile", value: "As per drawing" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Galvanized for long-term outdoor corrosion resistance",
      "Custom section profiles to customer drawing",
      "High-strength mild steel for security integrity",
      "Consistent dimensions for easy panel assembly",
      "Powder-coated finish options available",
    ],
    applications: [
      "Industrial perimeter security fencing",
      "Commercial property boundary fencing",
      "Institutional and government facility perimeters",
      "Road and highway safety barrier sections",
      "Warehouse and factory boundary enclosures",
    ],
  },

  // ── Sealing & Wipers ─────────────────────────────────────────────
  {
    slug: "weather-strip",
    name: "Weather Strip",
    category: "Sealing & Wipers",
    tagline: "Precision roll-formed sealing strip sections for doors and windows",
    image: "/products/weather-strip-v2.png",
    description:
      "Sedvik produces precision roll-formed weather strip sections used in door and window sealing systems. These thin-gauge steel sections serve as carrier profiles for rubber, foam, and synthetic weather seal assemblies, providing consistent compression and sealing performance across the full frame length. Used by door and window manufacturers, aluminium fabricators, and OEM hardware suppliers.",
    specs: [
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Gauge", value: "0.3 – 0.8 mm" },
      { label: "Type", value: "Roll Formed Strip" },
      { label: "Profile", value: "As per section" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Tight tolerances for consistent seal carrier performance",
      "Thin gauge forming for precise section geometry",
      "Compatible with rubber, foam, and synthetic seal assemblies",
      "Galvanized option for corrosion resistance",
      "Custom profile to customer drawing",
    ],
    applications: [
      "Door and window weather sealing systems",
      "Aluminium and UPVC door hardware",
      "Automotive door and window sealing carriers",
      "Refrigeration and cold storage door seals",
      "Industrial enclosure weatherproofing",
    ],
  },
  {
    slug: "cnc-machines-wiper-sections",
    name: "CNC Machines Wiper Sections",
    category: "Sealing & Wipers",
    tagline: "Custom roll-formed wiper carrier sections for CNC machine tools",
    image: "/products/cnc-machines-wiper-sections.png",
    description:
      "Sedvik manufactures precision roll-formed wiper carrier sections used in CNC machine tool guideways, linear rails, and telescopic covers. These thin-gauge steel sections serve as the structural backing carrier for felt, rubber, and synthetic wiper elements that protect machine tool slideways from swarf, coolant, and contamination. Designed to exact OEM drawings for precise fitment in any machine tool guideway system.",
    specs: [
      { label: "Material", value: "Mild Steel / Stainless" },
      { label: "Gauge", value: "0.3 – 1.0 mm" },
      { label: "Type", value: "Wiper Carrier Section" },
      { label: "Profile", value: "As per OEM drawing" },
      { label: "Tolerance", value: "±0.1 mm" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Precision formed to OEM machine tool drawings",
      "Tight tolerances for consistent wiper performance",
      "Stainless steel option for coolant-resistant applications",
      "Compatible with felt, rubber, and synthetic wiper elements",
      "Custom profile for any guideway or linear rail section",
    ],
    applications: [
      "CNC machining centre guideway wipers",
      "Linear rail and ballscrew protection covers",
      "Telescopic slideway cover wiper sections",
      "Grinding machine table wiper carriers",
      "Lathe and milling machine slideway protection",
    ],
  },

  // ── Building Sections ────────────────────────────────────────────
  {
    slug: "interior-partition-sections",
    name: "Interior Partition Sections",
    category: "Building Sections",
    tagline: "Roll-formed steel sections for interior drywall and partition systems",
    image: "/products/interior-partition-sections.png",
    description:
      "Sedvik manufactures precision roll-formed steel sections for interior partition and drywall framing systems. These include studs, tracks, channels, and jamb sections used in lightweight steel frame partition walls for commercial, institutional, and residential interiors. Rollformed from mild steel and galvanized coil to consistent cross-sections, ensuring straight, accurate sections for fast on-site assembly and reliable structural performance.",
    specs: [
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Profile", value: "Stud / Track / Channel" },
      { label: "Gauge", value: "0.5 – 1.2 mm" },
      { label: "Finish", value: "Galvanized" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Precision rollformed for consistent stud and track dimensions",
      "Galvanized finish for corrosion resistance in interior environments",
      "Lightweight sections for fast and easy on-site handling",
      "Compatible with standard drywall and partition hardware",
      "Custom profile and gauge available to project specification",
    ],
    applications: [
      "Commercial office interior partition systems",
      "Institutional building drywall framing",
      "Residential lightweight steel frame walls",
      "Hotel and hospital partition wall construction",
      "Industrial facility interior enclosures",
    ],
  },

  // ── Window & Door Frames ─────────────────────────────────────────
  {
    slug: "steel-window-frames-gi",
    name: "Steel Window Frames (GI)",
    category: "Window & Door Frames",
    tagline: "Roll-formed galvanized steel window frame sections",
    image: "/products/steel-window-frames-v2.png",
    description:
      "Sedvik manufactures precision roll-formed steel window frame sections in galvanized iron (GI) as job work for window frame manufacturers and builders. The rectangular frame sections are rollformed from mild steel GI coil to consistent dimensions, ensuring accurate fitment in masonry and structural openings. Available in white finish.",
    specs: [
      { label: "Material", value: "Mild Steel (GI)" },
      { label: "Style", value: "Rectangular" },
      { label: "Color", value: "White" },
      { label: "Availability", value: "Job Work" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Rollformed from GI coil for consistent dimensional accuracy",
      "Rectangular profile for standard window masonry openings",
      "White finish for clean, paintable surface",
      "Available as job work rollforming service",
      "Consistent cross-section for accurate on-site fitment",
    ],
    applications: [
      "Residential window frame production",
      "Commercial building window systems",
      "Low-cost and affordable housing schemes",
      "Institutional building window construction",
    ],
  },
  {
    slug: "metal-door-frame",
    name: "Metal Door Frame",
    category: "Window & Door Frames",
    tagline: "Precision roll-formed mild steel door frames",
    image: "/products/metal-door-frame-v2.png",
    description:
      "Sedvik's Metal Door Frames are precision rollformed from 1mm mild steel, producing consistent rectangular door frame sections for commercial and outdoor applications. The sliding style profile is suitable for both single and double door installations. Manufactured at our Peenya, Bangalore facility and available in custom sizes to suit site requirements.",
    specs: [
      { label: "Material", value: "Mild Steel" },
      { label: "Thickness", value: "1 mm" },
      { label: "Shape", value: "Rectangular" },
      { label: "Usage", value: "Commercial / Outdoor" },
      { label: "Style", value: "Sliding" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "1mm mild steel for structural rigidity and durability",
      "Consistent dimensions for accurate door installation",
      "Suitable for commercial and outdoor weatherproof use",
      "Custom size configuration available per site requirement",
      "Rollformed for superior straightness versus fabricated alternatives",
    ],
    applications: [
      "Commercial building entrance door frames",
      "Industrial facility door systems",
      "Outdoor and weatherproof door frame applications",
      "Residential exterior door construction",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categories = Array.from(new Set(products.map((p) => p.category)));
