"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { openQuoteModal, trackEvent } from "@/lib/analytics";

type MaterialKey = "ms_gi" | "hss" | "ss" | "al";

const MATERIALS: Record<
  MaterialKey,
  { label: string; densityGcm3: number; strengthFactor: number; springbackRisk: string }
> = {
  ms_gi: {
    label: "Mild Steel / Galvanized Iron (MS / GI / PPGI)",
    densityGcm3: 7.85,
    strengthFactor: 1.0,
    springbackRisk: "Low–Moderate",
  },
  hss: {
    label: "High-Strength Steel (HSS / IS 2062 E350)",
    densityGcm3: 7.85,
    strengthFactor: 1.45,
    springbackRisk: "High (COPRA over-bend required)",
  },
  ss: {
    label: "Stainless Steel (SS 304 / 409 / 430)",
    densityGcm3: 7.93,
    strengthFactor: 1.35,
    springbackRisk: "High (Work-hardening)",
  },
  al: {
    label: "Aluminium Coil",
    densityGcm3: 2.7,
    strengthFactor: 0.65,
    springbackRisk: "Low",
  },
};

const APPLICATIONS = [
  { key: "custom", label: "Custom Structural C / Z / U / Hat Section", slug: "standard-roll-forming-machine", name: "Standard Roll Forming Machine" },
  { key: "roofing", label: "Roofing / Corrugated Cladding Sheet", slug: "roofing-roll-forming-machine", name: "Roofing Roll Forming Machine" },
  { key: "guardrail", label: "Highway W-Beam / Thrie-Beam Guard Rail", slug: "guard-rail-roll-forming-machine", name: "Guard Rail Roll Forming Machine" },
  { key: "automotive", label: "Automotive Channel / Bus Body (±0.1 mm)", slug: "automotive-roll-forming-machine", name: "Automotive Roll Forming Machine" },
  { key: "rack", label: "Warehouse Pallet Storage Rack Upright/Beam", slug: "storage-rack-roll-forming-machine", name: "Storage Rack Roll Forming Machine" },
  { key: "greenhouse", label: "Greenhouse Omega / Hip / Gutter Channel", slug: "greenhouse-roll-forming-machine", name: "Greenhouse Roll Forming Machine" },
  { key: "hvac", label: "HVAC Rectangular / Flat-Oval Air Duct", slug: "air-ducts-roll-forming-machine", name: "Air Ducts Roll Forming Machine" },
  { key: "shutter", label: "Rolling Shutter Slat (Curved/Flat/Embossed)", slug: "rolling-shutter-roll-forming-machine", name: "Rolling Shutter Roll Forming Machine" },
  { key: "upvc", label: "UPVC Window & Door Steel Reinforcement", slug: "upvc-reinforcement-machine", name: "UPVC Reinforcement Machine" },
  { key: "noise", label: "Highway / Railway Acoustic Noise Barrier", slug: "noise-barrier-roll-forming-machine", name: "Noise Barrier Roll Forming Machine" },
] as const;

export default function RollFormingEstimator() {
  const [material, setMaterial] = useState<MaterialKey>("ms_gi");
  const [thickness, setThickness] = useState<number>(1.5);
  const [stripWidth, setStripWidth] = useState<number>(250);
  const [bends, setBends] = useState<number>(6);
  const [application, setApplication] = useState<string>("custom");
  const [inlinePunching, setInlinePunching] = useState<boolean>(true);
  const [annualMeters, setAnnualMeters] = useState<number>(50000);

  const result = useMemo(() => {
    const mat = MATERIALS[material];
    const weightPerMeterKg = (thickness * stripWidth * mat.densityGcm3) / 1000;
    const annualTonnes = (weightPerMeterKg * annualMeters) / 1000;

    // Engineering station heuristic: ~1.8–2.2 passes per 90° bend + calibration + HSS compensation
    const baseStations = Math.max(
      10,
      Math.round((bends * 1.9 + 4) * (material === "hss" || material === "ss" ? 1.2 : 1))
    );
    const minStations = Math.min(26, Math.max(10, baseStations - 2));
    const maxStations = Math.min(28, baseStations + 2);

    // Recommended drive power heuristic (HP)
    const rawHp =
      (thickness * thickness * (stripWidth / 250) * (baseStations / 12) * 8 * mat.strengthFactor) +
      5;
    const standardHpSteps = [7.5, 10, 15, 20, 25, 30, 40, 50, 60, 75];
    const recommendedHp =
      standardHpSteps.find((hp) => hp >= rawHp) || 75;

    const processRecommendation =
      annualMeters >= 15000
        ? "Dedicated In-House Roll Forming Machine"
        : annualMeters >= 4000
        ? "Job-Work Roll Forming (Scale to Dedicated Line Later)"
        : "Job-Work Roll Forming at Sedvik Peenya Facility";

    const appMeta =
      APPLICATIONS.find((a) => a.key === application) || APPLICATIONS[0];

    return {
      mat,
      weightPerMeterKg,
      annualTonnes,
      minStations,
      maxStations,
      recommendedHp,
      processRecommendation,
      appMeta,
    };
  }, [material, thickness, stripWidth, bends, application, annualMeters]);

  function handleSendSpecToQuote() {
    const summary = [
      `Estimated via sedvik.com Roll Forming Calculator:`,
      `- Application: ${result.appMeta.label}`,
      `- Material: ${result.mat.label}`,
      `- Coil Thickness: ${thickness} mm | Strip Width: ${stripWidth} mm | Bends: ${bends}`,
      `- In-Line Punching: ${inlinePunching ? "Yes" : "No"}`,
      `- Target Volume: ${annualMeters.toLocaleString("en-IN")} m/year (~${result.annualTonnes.toFixed(1)} MT/year)`,
      `- Estimated Line: ${result.minStations}-${result.maxStations} stations, ~${result.recommendedHp} HP`,
    ].join("\n");

    trackEvent("tool_quote_cta", {
      tool_name: "roll_forming_estimator",
      recommended_machine: result.appMeta.name,
      material,
      thickness_mm: thickness,
      annual_tonnes: Math.round(result.annualTonnes),
    });

    openQuoteModal({
      trigger: "estimator_tool",
      interest: result.appMeta.name,
      prefillMessage: summary,
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Inputs */}
      <div className="lg:col-span-7 border border-slate-200 dark:border-[#1F2937] p-6 lg:p-8 space-y-6">
        <h2 className="font-display text-3xl text-slate-900 dark:text-white">
          1. ENTER PROFILE &amp; PRODUCTION PARAMETERS
        </h2>

        <div>
          <label
            htmlFor="est-app"
            className="block text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
          >
            Target Application
          </label>
          <select
            id="est-app"
            value={application}
            onChange={(e) => {
              setApplication(e.target.value);
              trackEvent("tool_interaction", {
                tool_name: "roll_forming_estimator",
                field: "application",
                value: e.target.value,
              });
            }}
            className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] text-slate-900 dark:text-white text-sm px-4 pr-9 py-3 truncate"
          >
            {APPLICATIONS.map((a) => (
              <option key={a.key} value={a.key}>
                {a.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="est-mat"
            className="block text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
          >
            Coil Material Grade
          </label>
          <select
            id="est-mat"
            value={material}
            onChange={(e) => setMaterial(e.target.value as MaterialKey)}
            className="w-full bg-slate-50 dark:bg-[#111827] border border-slate-200 dark:border-[#1F2937] text-slate-900 dark:text-white text-sm px-4 pr-9 py-3 truncate"
          >
            {Object.entries(MATERIALS).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="est-thickness"
              className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
            >
              <span>Coil Thickness</span>
              <span className="font-mono text-blue-600 dark:text-blue-400">{thickness} mm</span>
            </label>
            <input
              id="est-thickness"
              type="range"
              min={0.3}
              max={4.0}
              step={0.1}
              value={thickness}
              onChange={(e) => setThickness(parseFloat(e.target.value))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
              <span>0.3 mm</span>
              <span>2.0 mm</span>
              <span>4.0 mm</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="est-width"
              className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
            >
              <span>Unfolded Strip Width</span>
              <span className="font-mono text-blue-600 dark:text-blue-400">{stripWidth} mm</span>
            </label>
            <input
              id="est-width"
              type="range"
              min={40}
              max={1250}
              step={10}
              value={stripWidth}
              onChange={(e) => setStripWidth(parseInt(e.target.value, 10))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
              <span>40 mm</span>
              <span>600 mm</span>
              <span>1250 mm</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="est-bends"
              className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
            >
              <span>Number of Profile Bends</span>
              <span className="font-mono text-blue-600 dark:text-blue-400">{bends} bends</span>
            </label>
            <input
              id="est-bends"
              type="range"
              min={2}
              max={14}
              step={1}
              value={bends}
              onChange={(e) => setBends(parseInt(e.target.value, 10))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
              <span>2 (Simple)</span>
              <span>8 (Complex)</span>
              <span>14 (OEM)</span>
            </div>
          </div>

          <div>
            <label
              htmlFor="est-volume"
              className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-gray-400 mb-2"
            >
              <span>Annual Volume (Metres)</span>
              <span className="font-mono text-blue-600 dark:text-blue-400">
                {annualMeters.toLocaleString("en-IN")} m
              </span>
            </label>
            <input
              id="est-volume"
              type="range"
              min={1000}
              max={250000}
              step={1000}
              value={annualMeters}
              onChange={(e) => setAnnualMeters(parseInt(e.target.value, 10))}
              className="w-full accent-blue-600"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500 mt-1">
              <span>1,000 m</span>
              <span>100k m</span>
              <span>250k m</span>
            </div>
          </div>
        </div>

        <label className="flex items-center gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={inlinePunching}
            onChange={(e) => setInlinePunching(e.target.checked)}
            className="w-4 h-4 accent-blue-600"
          />
          <span className="text-sm text-slate-700 dark:text-gray-300">
            Requires in-line hydraulic punching / slotting / notching
          </span>
        </label>
      </div>

      {/* Live Engineering Output */}
      <div className="lg:col-span-5 border border-blue-600/40 bg-slate-50 dark:bg-[#0D1117] p-6 lg:p-8 flex flex-col justify-between space-y-6">
        <div>
          <h2 className="font-display text-3xl text-slate-900 dark:text-white mb-6">
            2. ESTIMATED ENGINEERING SPEC
          </h2>

          <dl className="divide-y divide-slate-200 dark:divide-[#1F2937] border-y border-slate-200 dark:border-[#1F2937] text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Coil Weight / Metre</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white">
                {result.weightPerMeterKg.toFixed(2)} kg/m
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Est. Annual Steel Tonnage</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white">
                {result.annualTonnes.toFixed(1)} Metric Tonnes / yr
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Est. Forming Stations</dt>
              <dd className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                {result.minStations} – {result.maxStations} Stations
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Est. Main Drive Power</dt>
              <dd className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                ~{result.recommendedHp} HP{inlinePunching ? " + Hydraulic Power Pack" : ""}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Springback Profile</dt>
              <dd className="font-mono text-right text-slate-800 dark:text-gray-200">
                {result.mat.springbackRisk}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-600 dark:text-gray-400">Recommended Path</dt>
              <dd className="font-semibold text-right text-slate-900 dark:text-white">
                {result.processRecommendation}
              </dd>
            </div>
          </dl>

          <div className="mt-6 p-4 bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-[#1F2937]">
            <div className="text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Matched Sedvik Machine Line
            </div>
            <div className="font-display text-2xl text-slate-900 dark:text-white mt-1">
              {result.appMeta.name}
            </div>
            <Link
              href={`/machines/${result.appMeta.slug}`}
              className="inline-block mt-2 text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 hover:underline"
            >
              View Machine Specifications →
            </Link>
          </div>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={handleSendSpecToQuote}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs tracking-widest uppercase py-4 px-6 transition-colors"
          >
            Send This Spec for Free COPRA Review
          </button>
          <p className="text-[11px] text-slate-500 dark:text-gray-400 leading-relaxed">
            * Preliminary engineering estimate. Final station count, shaft sizing, and HP are
            verified in COPRA RF (dataM, Germany) against your exact cross-section drawing.
          </p>
        </div>
      </div>
    </div>
  );
}
