"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "38+", label: "Years Experience" },
  { value: "300+", label: "Machines Delivered" },
  { value: "Global", label: "Exports" },
];

// Shared SVG stroke style presets
const S  = { fill: "none", stroke: "#3B82F6",  strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const Sd = { fill: "none", stroke: "#1E3A8A",  strokeWidth: 0.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const St = { fill: "none", stroke: "#60A5FA",  strokeWidth: 1.0, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const TXT  = { fill: "#2563EB", fontFamily: "monospace", fontSize: 9,  letterSpacing: "1" } as const;
const TXTs = { fill: "#1D4ED8", fontFamily: "monospace", fontSize: 8,  letterSpacing: "2" } as const;

function SketchBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 810"
        className="absolute inset-0 w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* ── 1. Corrugated / sinusoidal roofing profile — top-left ── */}
        <g transform="translate(185, 148)" opacity={0.21}>
          <path {...S}
            d="M-200,0 C-178,-40 -152,-40 -130,0
               C-108,40  -82,40  -60,0
               C-38,-40  -12,-40  10,0
               C32,40    58,40    80,0
               C102,-40  128,-40  150,0
               C172,40   198,40   220,0" />
          <line {...Sd} x1="-130" y1="58" x2="10" y2="58" />
          <line {...Sd} x1="-130" y1="52" x2="-130" y2="64" />
          <line {...Sd} x1="10"   y1="52" x2="10"   y2="64" />
          <text {...TXT} x="-60" y="76" textAnchor="middle">PITCH 140mm</text>
          <line {...Sd} x1="248" y1="-40" x2="248" y2="40" />
          <line {...Sd} x1="242" y1="-40" x2="254" y2="-40" />
          <line {...Sd} x1="242" y1="40"  x2="254" y2="40" />
          <text {...TXT} x="262" y="5">H 80mm</text>
          <text {...TXTs} x="-200" y="-56">CORRUGATED ROOFING PROFILE</text>
        </g>

        {/* ── 2. Trapezoidal hat profile with dimensions — top-right ── */}
        <g transform="translate(1130, 195)" opacity={0.28}>
          <path {...S} d="M-110,30 L-78,30 L-54,-28 L54,-28 L78,30 L110,30" />
          <line {...St} x1="-110" y1="42" x2="110" y2="42" />
          <line {...Sd} x1="-54" y1="-46" x2="54" y2="-46" />
          <line {...Sd} x1="-54" y1="-52" x2="-54" y2="-40" />
          <line {...Sd} x1="54"  y1="-52" x2="54"  y2="-40" />
          <text {...TXT} x="0" y="-58" textAnchor="middle">108mm</text>
          <line {...Sd} x1="-110" y1="58" x2="110" y2="58" />
          <line {...Sd} x1="-110" y1="52" x2="-110" y2="64" />
          <line {...Sd} x1="110"  y1="52" x2="110"  y2="64" />
          <text {...TXT} x="0" y="76" textAnchor="middle">220mm</text>
          <line {...Sd} x1="130" y1="-28" x2="130" y2="30" />
          <line {...Sd} x1="124" y1="-28" x2="136" y2="-28" />
          <line {...Sd} x1="124" y1="30"  x2="136" y2="30" />
          <text {...TXT} x="148" y="5">58mm</text>
          <text {...TXTs} x="-110" y="-70">TRAPEZOIDAL ROOFING PROFILE</text>
        </g>

        {/* ── 3. W-Beam guard rail — mid-right ── */}
        <g transform="translate(1315, 435)" opacity={0.22}>
          <path {...S}
            d="M-125,5 L-125,-12
               L-100,-32 L-72,-12
               L-48,-32  L0,-12
               L48,-32   L72,-12
               L100,-32  L125,-12
               L125,5" />
          <line {...Sd} x1="-125" y1="24" x2="125" y2="24" />
          <line {...Sd} x1="-125" y1="18" x2="-125" y2="30" />
          <line {...Sd} x1="125"  y1="18" x2="125"  y2="30" />
          <text {...TXT} x="0" y="40" textAnchor="middle">W-BEAM 312mm</text>
          <text {...TXTs} x="-125" y="-50">GUARD RAIL PROFILE</text>
        </g>

        {/* ── 4. C-Channel — mid-left ── */}
        <g transform="translate(152, 472)" opacity={0.27}>
          <path {...S} d="M55,-65 L-35,-65 L-35,65 L55,65" />
          <line {...St} x1="-35" y1="-65" x2="-20" y2="-65" />
          <line {...Sd} x1="-52" y1="0" x2="-18" y2="0" />
          <line {...Sd} x1="-35" y1="-14" x2="-35" y2="14" />
          <line {...Sd} x1="-58" y1="-65" x2="-58" y2="65" />
          <line {...Sd} x1="-64" y1="-65" x2="-52" y2="-65" />
          <line {...Sd} x1="-64" y1="65"  x2="-52" y2="65" />
          <text {...TXT} x="-88" y="5" textAnchor="middle" transform="rotate(-90,-88,5)">130mm</text>
          <line {...Sd} x1="-35" y1="-84" x2="55" y2="-84" />
          <line {...Sd} x1="-35" y1="-90" x2="-35" y2="-78" />
          <line {...Sd} x1="55"  y1="-90" x2="55"  y2="-78" />
          <text {...TXT} x="10" y="-94" textAnchor="middle">90mm</text>
          <text {...TXTs} x="-35" y="84">C-CHANNEL</text>
        </g>

        {/* ── 5. Forming roller pair — upper-centre-left ── */}
        <g transform="translate(510, 208)" opacity={0.24}>
          <circle {...S}  cx={0} cy={-58} r={42} />
          <circle {...Sd} cx={0} cy={-58} r={25} />
          <circle {...St} cx={0} cy={-58} r={4}  />
          <line {...Sd} x1={0} y1={-100} x2={0} y2={-16} />
          <line {...Sd} x1={-25} y1={-58} x2={25} y2={-58} />
          <circle {...S}  cx={0} cy={58} r={42} />
          <circle {...Sd} cx={0} cy={58} r={25} />
          <circle {...St} cx={0} cy={58} r={4}  />
          <line {...Sd} x1={0} y1={16}  x2={0} y2={100} />
          <line {...Sd} x1={-25} y1={58} x2={25} y2={58} />
          <line {...S} x1={-90} y1={0} x2={90} y2={0} />
          <line {...Sd} x1={0} y1={-58} x2={30} y2={-28} />
          <text {...TXT} x={34} y={-24}>R42</text>
          <text {...TXTs} x={-42} y={120}>FORMING ROLLS</text>
        </g>

        {/* ── 6. Z-Section — bottom-centre ── */}
        <g transform="translate(730, 678)" opacity={0.25}>
          <path {...S} d="M-65,48 L10,48 L10,-48 L85,-48" />
          <line {...St} x1="-65" y1="36"  x2="10" y2="36"  />
          <line {...St} x1="10"  y1="-36" x2="85" y2="-36" />
          <line {...Sd} x1="-65" y1="65" x2="10" y2="65" />
          <line {...Sd} x1="-65" y1="59" x2="-65" y2="71" />
          <line {...Sd} x1="10"  y1="59" x2="10"  y2="71" />
          <text {...TXT} x="-28" y="80" textAnchor="middle">75mm</text>
          <line {...Sd} x1="28" y1="-48" x2="28" y2="48" />
          <line {...Sd} x1="22" y1="-48" x2="34" y2="-48" />
          <line {...Sd} x1="22" y1="48"  x2="34" y2="48"  />
          <text {...TXT} x="42" y="5">96mm</text>
          <text {...TXTs} x="-65" y="-64">Z-SECTION</text>
        </g>

        {/* ── 7. Rolling shutter slat — bottom-right ── */}
        <g transform="translate(1165, 712)" opacity={0.24}>
          <path {...S}  d="M-85,-8 C-85,28  85,28  85,-8" />
          <path {...St} d="M-85,-18 C-85,18 85,18 85,-18" />
          <path {...S} d="M-85,-8 L-85,-22 L-97,-22" />
          <path {...S} d="M85,-8  L85,-22  L97,-22"  />
          <line {...Sd} x1="-85" y1="48" x2="85" y2="48" />
          <line {...Sd} x1="-85" y1="42" x2="-85" y2="54" />
          <line {...Sd} x1="85"  y1="42" x2="85"  y2="54" />
          <text {...TXT} x="0" y="66" textAnchor="middle">170mm</text>
          <text {...TXTs} x="-85" y="-38">ROLLING SHUTTER SLAT</text>
        </g>

        {/* ── 8. Greenhouse / omega channel — bottom-left ── */}
        <g transform="translate(308, 716)" opacity={0.26}>
          <path {...S} d="M-85,22 L-85,0 L-62,0 C-62,-44 62,-44 62,0 L85,0 L85,22" />
          <line {...Sd} x1="0" y1="-44" x2="0" y2="0" />
          <text {...TXT} x="10" y="-20">R62</text>
          <line {...Sd} x1="-62" y1="-60" x2="62" y2="-60" />
          <line {...Sd} x1="-62" y1="-66" x2="-62" y2="-54" />
          <line {...Sd} x1="62"  y1="-66" x2="62"  y2="-54" />
          <text {...TXT} x="0" y="-70" textAnchor="middle">124mm</text>
          <text {...TXTs} x="-85" y="42">GREENHOUSE CHANNEL</text>
        </g>

        {/* ── 9. Lock joint hollow section — centre-right ── */}
        <g transform="translate(900, 522)" opacity={0.20}>
          <rect {...S}  x={-38} y={-32} width={76} height={64} rx={2} />
          <rect {...Sd} x={-28} y={-22} width={56} height={44} rx={1} />
          <path {...S} d="M-38,-32 L-38,-46 L-30,-46 L-30,-38" />
          <path {...S} d="M38,-32  L38,-46  L30,-46  L30,-38"  />
          <line {...Sd} x1={-55} y1={-32} x2={-55} y2={32} />
          <line {...Sd} x1={-61} y1={-32} x2={-49} y2={-32} />
          <line {...Sd} x1={-61} y1={32}  x2={-49} y2={32}  />
          <text {...TXT} x={-80} y={5} textAnchor="middle" transform="rotate(-90,-80,5)">64mm</text>
          <text {...TXTs} x={-38} y={54}>LOCK JOINT SECTION</text>
        </g>

        {/* ── 10. Standard roll-formed hat channel — top-centre ── */}
        <g transform="translate(788, 142)" opacity={0.22}>
          <path {...S} d="M-65,35 L-65,-35 L-45,-35 L-45,25 L45,25 L45,-35 L65,-35 L65,35" />
          <line {...Sd} x1="-65" y1="52" x2="65" y2="52" />
          <line {...Sd} x1="-65" y1="46" x2="-65" y2="58" />
          <line {...Sd} x1="65"  y1="46" x2="65"  y2="58" />
          <text {...TXT} x="0" y="68" textAnchor="middle">130mm</text>
          <line {...Sd} x1="82" y1="-35" x2="82" y2="25" />
          <line {...Sd} x1="76" y1="-35" x2="88" y2="-35" />
          <line {...Sd} x1="76" y1="25"  x2="88" y2="25"  />
          <text {...TXT} x="96" y="-2">60mm</text>
          <text {...TXTs} x="-65" y="-52">STANDARD ROLLFORMING</text>
        </g>

        {/* ── 11. Second roller pair — far-right mid ── */}
        <g transform="translate(1418, 308)" opacity={0.18}>
          <circle {...S}  cx={0} cy={-38} r={28} />
          <circle {...Sd} cx={0} cy={-38} r={16} />
          <circle {...S}  cx={0} cy={38}  r={28} />
          <circle {...Sd} cx={0} cy={38}  r={16} />
          <line {...S} x1={-60} y1={0} x2={60} y2={0} />
        </g>

        {/* ── 12. Faint large corrugated texture layer ── */}
        <g transform="translate(720, 445)" opacity={0.055}>
          <path fill="none" stroke="#3B82F6" strokeWidth={1} strokeLinecap="round"
            d="M-400,0 C-368,-58 -312,-58 -280,0
               C-248,58  -192,58  -160,0
               C-128,-58 -72,-58  -40,0
               C-8,58    48,58    80,0
               C112,-58  168,-58  200,0
               C232,58   288,58   320,0
               C352,-58  408,-58  440,0" />
        </g>

        {/* ── Engineering centre marks ── */}
        {([[430,568],[660,358],[1012,608],[336,214],[580,698]] as [number,number][]).map(([cx,cy],i) => (
          <g key={i} transform={`translate(${cx},${cy})`} opacity={0.14}>
            <line {...Sd} x1={-9} y1={0}  x2={9}  y2={0} />
            <line {...Sd} x1={0}  y1={-9} x2={0}  y2={9} />
            <circle {...Sd} cx={0} cy={0} r={5.5} />
          </g>
        ))}

        {/* ── Stray construction lines ── */}
        <line {...Sd} x1={152} y1={392} x2={152} y2={542} opacity={0.11} />
        <line {...Sd} x1={510} y1={118} x2={510} y2={168} opacity={0.11} />
        <line {...Sd} x1={1100} y1={294} x2={1140} y2={344} opacity={0.11} />
        <line {...Sd} x1={720} y1={588} x2={730} y2={638} opacity={0.11} />
      </svg>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col overflow-hidden bg-white dark:bg-[#0A0A0A]"
      aria-label="Hero"
    >
      {/* Subtle engineering grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#000000 1px, transparent 1px), linear-gradient(90deg, #000000 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      {/* Rollforming sketch illustrations */}
      <SketchBackground />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="font-display leading-none mb-8"
        >
          <span className="block text-[clamp(5rem,22vw,20rem)] tracking-tight text-slate-900 dark:text-white leading-[0.88]">
            SEDVIK
          </span>
          <span className="block text-[clamp(2rem,12vw,11rem)] text-blue-600 tracking-[0.1em] leading-[0.92]">
            INDUSTRIES
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.35 }}
          className="text-slate-500 dark:text-gray-400 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed"
        >
          Custom rollforming machines for roofing, guard rails, rolling shutters,
          greenhouse sections, and more. Designed in Bangalore. Delivered worldwide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href="#products"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px"
          >
            Explore Products
          </a>
          <a
            href="#capabilities"
            className="inline-block border border-slate-300 dark:border-[#1F2937] text-slate-700 dark:text-gray-300 hover:border-blue-600 dark:hover:border-blue-600 hover:text-blue-600 dark:hover:text-blue-400 font-bold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:-translate-y-px"
          >
            Explore Machines
          </a>
        </motion.div>
      </div>

      {/* Stat bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10 border-t border-slate-200 dark:border-[#1F2937] mt-auto"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-[#1F2937]">
            {stats.map((stat) => (
              <div key={stat.label} className="py-5 px-4 sm:px-8 text-center">
                <div className="font-display text-3xl lg:text-4xl text-slate-900 dark:text-white">{stat.value}</div>
                <div className="text-slate-400 dark:text-gray-500 text-xs tracking-widest uppercase mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
