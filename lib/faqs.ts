import type { Machine } from "@/lib/machines";
import type { Product } from "@/lib/products";
import { COMPANY } from "@/lib/site";

export type FaqItem = {
  question: string;
  answer: string;
  category: "Company & Capabilities" | "Machines & Tooling" | "Products & Job Work" | "Ordering & Exports";
};

export const globalFaqs: FaqItem[] = [
  {
    category: "Company & Capabilities",
    question: "Who is Sedvik Industries and what do they manufacture?",
    answer: `Sedvik Industries is a precision cold roll forming machine manufacturer and custom roll-formed metal profile supplier based in Peenya Industrial Area, Phase IV, Bengaluru (Bangalore), India. Established in 1986 by A.S. Shetty (formerly of DEMAG AG, Germany and Tube Products of India), Sedvik has delivered over ${COMPANY.stats.machinesDelivered} roll forming machines across ${COMPANY.stats.machineTypesBuilt} machine types to domestic OEMs and global export clients.`,
  },
  {
    category: "Machines & Tooling",
    question: "Why does Sedvik Industries use COPRA roll tooling software from dataM, Germany?",
    answer:
      "COPRA RF (from dataM Sheet Metal Solutions, Germany) is the global engineering benchmark for roll forming flower-pattern design and finite element simulation. Using COPRA eliminates trial-and-error roll commissioning, predicts springback and edge strain in high-strength steels, and enables Sedvik Industries to hold dimensional tolerances as tight as ±0.1 mm on complex automotive, CNC wiper, and structural profiles.",
  },
  {
    category: "Machines & Tooling",
    question: "What types of roll forming machines does Sedvik Industries build?",
    answer:
      "Sedvik designs and manufactures 11 primary machine lines plus bespoke custom machines: Standard Roll Forming Machines (C/Z purlins, cable trays, solar rails), Roofing Roll Forming Machines (18-station trapezoidal/corrugated), Corrugated Sheet Machines, Highway Guard Rail Machines (W-beam and thrie-beam), Door Frame Machines, Automotive Roll Forming Lines (up to 24 stations, ±0.1 mm), UPVC Reinforcement Strip Machines, Greenhouse Channel Machines, HVAC Air Duct Machines, Rolling Shutter Machines, Highway/Railway Noise Barrier Machines, and Pallet Storage Rack Machines.",
  },
  {
    category: "Machines & Tooling",
    question: "What steel thicknesses and materials can Sedvik roll forming machines process?",
    answer:
      "Depending on machine configuration, Sedvik roll forming lines process coil thicknesses from 0.3 mm thin-gauge weather strips and CNC wiper carriers up to 4.0 mm heavy-duty high-strength steel for highway W-beam guard rails. Supported materials include Mild Steel (MS), Galvanized Iron (GI), Stainless Steel (SS), pre-painted colour-coated coil (PPGI/PPGL), and High-Strength / Ultra-High-Strength Steel (HSS/UHSS).",
  },
  {
    category: "Products & Job Work",
    question: "Does Sedvik Industries supply roll-formed metal sections as job work, or only machines?",
    answer:
      "Sedvik Industries offers both turnkey roll forming machines and custom cold-formed metal sections (including job-work rollforming). Available section lines include Custom Rollforming Sections (C, Z, U, hat, omega, bespoke profiles), C Rail Festoon Sections, Solar Mounting Sections, Security Fencing Profiles, Weather Strips, CNC Machine Wiper Carrier Sections, Interior Drywall Partition Sections, GI Steel Window Frames, and 1 mm Mild Steel Door Frames.",
  },
  {
    category: "Machines & Tooling",
    question: "Can Sedvik integrate in-line punching, notching, and PLC automatic cut-to-length?",
    answer:
      "Yes. Sedvik engineers complete turnkey lines featuring hydraulic or servo in-line pre-punching and post-punching, notching, embossing (including embossed rolling shutters), PLC/CNC length control, and flying or stop-to-cut hydraulic cut-to-length systems matched to customer production targets.",
  },
  {
    category: "Ordering & Exports",
    question: "Does Sedvik Industries export roll forming machines outside India?",
    answer:
      "Yes. Sedvik Industries has over 20 years of global export experience, supplying custom roll forming machines and tooling to industrial clients across the Middle East (including Kirby in Kuwait), Asia, Africa, and international markets. Machines are pre-tested on customer-grade coil at our Peenya, Bangalore factory prior to export dispatch.",
  },
  {
    category: "Ordering & Exports",
    question: "How do I request a quotation or technical proposal for a custom roll forming machine or profile?",
    answer:
      "Share your section cross-section drawing (CAD/PDF), coil material grade, thickness range, and target line speed via our Request a Quote form on sedvik.com, email sedvikind@gmail.com, or call +91-9880593093 / +91-80-25452669. Our Peenya, Bangalore engineering team reviews your profile and responds with a station count, tooling layout, and commercial proposal.",
  },
  {
    category: "Company & Capabilities",
    question: "Which major industrial clients have worked with Sedvik Industries?",
    answer:
      "Sedvik Industries has supplied roll forming machinery and precision metal sections to leading automotive, commercial vehicle, and pre-engineered building manufacturers including Volvo, JBM, Tata Marcopolo, Kirby (Kuwait), MG Auto, ACGL (Goa), and RHEAU, alongside highway infrastructure and roofing manufacturers across India.",
  },
  {
    category: "Products & Job Work",
    question: "When should a manufacturer choose cold roll forming over press brake bending?",
    answer:
      "Cold roll forming becomes significantly more economical and accurate than press brake bending for continuous profiles longer than 3 metres, complex multi-bend cross-sections, tight tolerances (±0.1 mm), and medium-to-high annual volumes where consistent cross-sectional geometry and in-line punching eliminate secondary labour.",
  },
];

export function getMachineFaqs(machine: Machine): { question: string; answer: string }[] {
  const specSummary = machine.specs.map((s) => `${s.label}: ${s.value}`).join("; ");
  return [
    {
      question: `What are the key technical specifications of the Sedvik ${machine.name}?`,
      answer: `The Sedvik ${machine.name} is manufactured in Peenya, Bangalore with specifications including ${specSummary}. Custom station counts, coil widths, and PLC automation options can be tailored to your profile drawing.`,
    },
    {
      question: `What applications is the ${machine.name} built for?`,
      answer: `Primary industrial applications include ${machine.applications.join(", ")}.`,
    },
    {
      question: `How is the roll tooling designed for the ${machine.name}?`,
      answer: `Every Sedvik ${machine.name} uses roll tooling engineered in COPRA software (dataM, Germany) and CNC-machined in-house in Bangalore to ensure consistent dimensional accuracy and minimal setup scrap.`,
    },
    {
      question: `Can Sedvik Industries customise and export the ${machine.name}?`,
      answer: `Yes. Sedvik Industries custom-configures the ${machine.name} to exact customer section drawings, runs trial testing at our Bangalore plant, and supplies both domestic Indian buyers and international export clients.`,
    },
  ];
}

export function getProductFaqs(product: Product): { question: string; answer: string }[] {
  const specSummary = product.specs.map((s) => `${s.label}: ${s.value}`).join("; ");
  return [
    {
      question: `What specifications are available for Sedvik ${product.name}?`,
      answer: `Sedvik manufactures ${product.name} in Peenya, Bangalore with core specs: ${specSummary}. Custom profile cross-sections and cut-to-length dimensions are produced to customer drawing.`,
    },
    {
      question: `Where are ${product.name} commonly used?`,
      answer: `${product.name} are widely specified for ${product.applications.join(", ")}.`,
    },
    {
      question: `How does Sedvik ensure dimensional consistency on ${product.name}?`,
      answer: `All roll tooling is designed in COPRA (dataM, Germany) and machined on in-house CNC turning centers in Bangalore, delivering repeatable profile geometry and straightness across full production runs.`,
    },
  ];
}
