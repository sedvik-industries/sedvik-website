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
  // ── Roll Forming Machines ────────────────────────────────────────
  {
    slug: "standard-roll-forming-machine",
    name: "Standard Roll Forming Machine",
    category: "Roll Forming Machines",
    tagline: "Precision rollforming for any section profile",
    image: "/products/standard-roll-forming-machine.jpg",
    description:
      "Sedvik's Standard Roll Forming Machine is a fully automatic, heavy-duty machine designed for precision rollforming of a wide range of structural section profiles. Built with mild steel construction and CNC-machined components, each machine is designed using COPRA roll tooling software (dataM, Germany) to meet exact customer specifications. From simple C/Z sections to highly sophisticated custom profiles, these machines deliver consistent accuracy and high output across every production run.",
    specs: [
      { label: "Power", value: "110W" },
      { label: "Type", value: "Fully Automatic" },
      { label: "Material", value: "Mild Steel" },
      { label: "Stations", value: "Up to 18" },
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
    category: "Roll Forming Machines",
    tagline: "High-speed trapezoidal roofing sheet production",
    image: "/products/roofing-roll-forming-machine.jpg",
    description:
      "A purpose-built fully automatic rollforming machine for producing trapezoidal and corrugated roofing profiles at high speed. Featuring 18 forming stations and an automatic cut-to-length system, this machine handles GI and colour-coated steel for residential, industrial, and agricultural roofing applications. Designed and manufactured at Sedvik's Peenya, Bangalore facility to deliver reliable, high-output roofing sheet production.",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Stations", value: "18" },
      { label: "Power", value: "100W" },
      { label: "Voltage", value: "500V" },
      { label: "Material", value: "Mild Steel" },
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
    slug: "door-frame-roll-forming-machine",
    name: "Door Frame Roll Forming Machine",
    category: "Roll Forming Machines",
    tagline: "Dedicated rollforming for steel door frame sections",
    image: "/products/door-frame-roll-forming-machine.jpg",
    description:
      "A specialised rollforming machine designed and built for the continuous production of steel door frame sections from mild steel coil stock. Engineered to produce consistently dimensioned door frame profiles, this machine is used by door frame manufacturers across India. Configurable to single or double rabbet profiles as per customer drawing, it delivers uniform output with minimal operator intervention.",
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

  // ── Crimping & Sheet Making ──────────────────────────────────────
  {
    slug: "roofing-crimping-machine",
    name: "Roofing Crimping Machine",
    category: "Crimping Machines",
    tagline: "Semi-automatic cap crimping for corrugated roofing",
    image: "/products/roofing-crimping-machine.jpg",
    description:
      "The Sedvik Roofing Crimping Machine is a semi-automatic cap crimping machine designed specifically for corrugated roofing sheet profiles. With 18 crimping stations and a forming speed of 8 metres per minute, it handles sheet thicknesses up to 0.6mm with precision. Widely used by roofing contractors and sheet metal fabricators for reliable crimping of installed corrugated roofing systems.",
    specs: [
      { label: "Type", value: "Cap Crimping Machine" },
      { label: "Stations", value: "18" },
      { label: "Speed", value: "8 m/min" },
      { label: "Thickness", value: "0.6 mm" },
      { label: "Profile", value: "Corrugated" },
      { label: "Automation", value: "Semi-Automatic" },
    ],
    features: [
      "18 forming stations for accurate corrugated profile",
      "8 m/min production speed for high throughput",
      "Handles up to 0.6mm GI sheet",
      "Semi-automatic operation for precise operator control",
      "Compact and robust for site and workshop use",
    ],
    applications: [
      "Corrugated roofing sheet crimping",
      "On-site roofing sheet fabrication",
      "Sheet metal roofing contractors",
      "Industrial and agricultural roofing projects",
    ],
  },
  {
    slug: "corrugated-sheet-making-machine",
    name: "Corrugated Sheet Making Machine",
    category: "Crimping Machines",
    tagline: "Fully automatic corrugated sheet production",
    image: "/products/corrugated-sheet-making-machine.jpg",
    description:
      "A high-capacity fully automatic corrugated sheet making machine with a production capacity of 1 tonne per day. Designed to handle sheet stock from 0.5mm thickness for consistent corrugated profile production, this machine minimises labour requirements while maintaining uniform sheet quality across the full production run. Made in India for Indian manufacturing conditions.",
    specs: [
      { label: "Type", value: "Fully Automatic" },
      { label: "Capacity", value: "1 ton / day" },
      { label: "Thickness", value: "0.5 mm" },
      { label: "Profile", value: "Corrugated" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "1 tonne per day production capacity",
      "Fully automatic operation — minimal manpower required",
      "Handles 0.5mm sheet stock",
      "Consistent corrugation geometry across full production run",
      "Designed for Indian manufacturing and operating conditions",
    ],
    applications: [
      "GI corrugated roofing sheet manufacturing",
      "Pre-painted corrugated sheet production",
      "Agricultural shed cladding sheets",
      "Industrial roofing and wall cladding production",
    ],
  },

  // ── Formed Sections ──────────────────────────────────────────────
  {
    slug: "lock-joint-sections",
    name: "Lock Joint Sections",
    category: "Formed Sections",
    tagline: "Precision roll-formed lock joint hollow sections",
    image: "/products/lock-joint-sections.jpg",
    description:
      "Sedvik's Lock Joint Sections are precision roll-formed hollow sections with integrated lock-joint geometry, manufactured from stainless steel with an anodized silver finish. Designed for curtain rod systems, greenhouse channel frameworks, gutter systems, and general industrial applications requiring a clean-locking hollow profile. Custom lengths and profile dimensions are available to customer drawing.",
    specs: [
      { label: "Material", value: "Stainless Steel" },
      { label: "Finish", value: "Anodized" },
      { label: "Color", value: "Silver" },
      { label: "Power", value: "50W" },
      { label: "Voltage", value: "250V" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Integrated lock-joint geometry for secure mechanical assembly",
      "Anodized stainless steel finish for corrosion resistance",
      "Custom profile dimensions available to drawing",
      "Consistent cross-section along full produced length",
      "Suitable for interior and exterior applications",
    ],
    applications: [
      "Curtain rod and curtain track systems",
      "Greenhouse channel structural frameworks",
      "Gutter and drainage channel systems",
      "Industrial cable and conduit management",
      "Architectural trim and casing sections",
    ],
  },
  {
    slug: "cold-formed-section",
    name: "Cold Formed Section",
    category: "Formed Sections",
    tagline: "Custom cold-formed steel sections to specification",
    image: "/products/cold-formed-section.jpg",
    description:
      "Sedvik manufactures custom cold-formed steel sections using precision rollforming equipment and COPRA-designed tooling. Available in stainless steel with a silver finish, these sections are suitable for machine components, shutter systems, and general industrial rollforming applications. Sections are produced to any profile per customer drawing with tight dimensional tolerances.",
    specs: [
      { label: "Material", value: "Stainless Steel" },
      { label: "Color", value: "Silver" },
      { label: "Power", value: "50W" },
      { label: "Profile", value: "As per drawing" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Rollformed to customer's section drawing",
      "Stainless steel for structural strength and corrosion resistance",
      "Precise dimensional tolerances maintained",
      "COPRA software designed tooling for accuracy",
      "Available in custom lengths",
    ],
    applications: [
      "Machine component structural sections",
      "Shutter patti (shutter slat) systems",
      "General industrial rollforming applications",
      "Custom structural profiles to specification",
    ],
  },

  // ── Rail & Mounting Systems ──────────────────────────────────────
  {
    slug: "c-rail-festoon-system",
    name: "C Rail Festoon System",
    category: "Rail & Mounting Systems",
    tagline: "Industrial C-rail cable festoon management",
    image: "/products/c-rail-festoon-system.jpg",
    description:
      "The Sedvik C Rail Festoon System is a roll-formed C-rail profile designed for industrial cable and hose management in overhead festoon systems. Used in cranes, overhead conveyors, and automated machinery to guide and support moving cable loops, the C-rail profile provides a smooth internal track surface compatible with standard festoon trolleys and cable clips.",
    specs: [
      { label: "Profile", value: "C-Rail" },
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Finish", value: "As specified" },
      { label: "Length", value: "Custom" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Precision rollformed C-profile for smooth festoon travel",
      "Suitable for crane and conveyor cable management",
      "Custom lengths available per project requirement",
      "Compatible with standard festoon trolley hardware",
      "GI or mild steel options available",
    ],
    applications: [
      "Crane bridge and gantry cable management",
      "Overhead conveyor festoon systems",
      "Automated machinery cable guiding",
      "Industrial hose and cable management",
    ],
  },
  {
    slug: "c-channel-solar-mounting-structure",
    name: "C Channel Solar Mounting Structure",
    category: "Rail & Mounting Systems",
    tagline: "Roll-formed C-channel for solar panel mounting",
    image: "/products/c-channel-solar-mounting-structure.jpg",
    description:
      "Sedvik's C Channel Solar Mounting Structure is a precision rollformed C-channel section used in fabricating solar panel mounting frameworks. Engineered for structural strength and easy on-site assembly, these sections form the sub-structure for rooftop and ground-mounted photovoltaic solar installations. Available in galvanized finish for outdoor corrosion resistance.",
    specs: [
      { label: "Profile", value: "C-Channel" },
      { label: "Material", value: "Mild Steel / GI" },
      { label: "Finish", value: "Galvanized" },
      { label: "Application", value: "Solar Panel Mounting" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Structural C-channel profile for mounting integrity",
      "Galvanized finish for long-term outdoor corrosion resistance",
      "Compatible with standard solar mounting hardware",
      "Custom profile and length available",
      "Lightweight for ease of rooftop installation",
    ],
    applications: [
      "Rooftop solar panel mounting structures",
      "Ground-mounted utility solar farms",
      "Commercial and industrial PV installations",
      "Agricultural solar shade structures",
    ],
  },

  // ── Window & Door Frames ─────────────────────────────────────────
  {
    slug: "steel-window-frames-gi",
    name: "Steel Window Frames (GI)",
    category: "Window & Door Frames",
    tagline: "Roll-formed galvanized steel window frame sections",
    image: "/products/steel-window-frames-gi.jpg",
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
    image: "/products/metal-door-frame.png",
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
  {
    slug: "gi-window-frame",
    name: "GI Window Frame",
    category: "Window & Door Frames",
    tagline: "Galvanized rectangular window frame sections",
    image: "/products/gi-window-frame.jpg",
    description:
      "Precision rollformed GI window frame sections in a rectangular profile with 1mm frame thickness. Available in gray finish, these sections are suitable for residential and commercial window systems requiring a galvanized corrosion-resistant frame. Produced at Sedvik's Bangalore facility to consistent dimensional tolerances across every production run.",
    specs: [
      { label: "Material", value: "Galvanized Iron" },
      { label: "Style", value: "Rectangular" },
      { label: "Color", value: "Gray" },
      { label: "Thickness", value: "1 mm" },
      { label: "Origin", value: "Made in India" },
    ],
    features: [
      "Galvanized coating for rust and corrosion resistance",
      "Rectangular profile for standard window openings",
      "1mm frame thickness for structural strength",
      "Consistent dimensions across full production run",
      "Natural gray metallic finish",
    ],
    applications: [
      "Residential window frame manufacturing",
      "Commercial building window systems",
      "Industrial facility window construction",
      "Replacement window frame production",
    ],
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export const categories = Array.from(new Set(products.map((p) => p.category)));
