import React from "react";
import { Lightbulb, AlertTriangle, Activity, Stethoscope, Sparkles } from "lucide-react";
import { RespiratoryPathwaySVG } from "../schematics/RespiratoryPathwaySVG";
import { RespirationExamInsightsRow } from "./RespirationExamInsightsRow";
import { renderKatexNode } from "../../katexUtils";

export interface RespirationA4SheetProps {
  posterRef?: React.RefObject<HTMLDivElement | null>;
  renderKatex?: (latex: string, displayMode?: boolean) => React.ReactNode;
}

export const RespirationA4Sheet: React.FC<RespirationA4SheetProps> = ({
  posterRef,
  renderKatex = renderKatexNode,
}) => {
  return (
    <div
      ref={posterRef}
      data-poster-root="true"
      className="w-[820px] min-w-[820px] max-w-[820px] h-[1160px] min-h-[1160px] max-h-[1160px] bg-white text-slate-900 rounded-3xl border border-slate-200/90 shadow-2xl p-3.5 flex flex-col justify-between gap-1.5 relative overflow-hidden box-border font-sans select-none"
      style={{ width: "820px", height: "1160px", maxHeight: "1160px", aspectRatio: "820 / 1160" }}
    >
      {/* 1. Header Banner */}
      <div className="w-full bg-[#0B2545] rounded-xl px-4 py-2 text-white flex items-center justify-between text-center relative border border-slate-900 shrink-0">
        <div className="w-28 text-left italic text-[10.5px] font-serif leading-tight text-sky-200 hidden sm:block">
          <span>Simple Rules</span>
          <span className="block text-sky-400 font-sans">➔</span>
          <span className="text-amber-200 font-semibold">Systematic Logic</span>
        </div>

        <div className="flex-1 px-2">
          <h2 className="text-[10px] font-black tracking-widest text-sky-200 uppercase">
            COMPLETE REVISION CHEAT SHEET • BIOLOGY
          </h2>
          <h1 className="text-xl sm:text-[22px] font-black tracking-tight text-white uppercase leading-none my-0.5">
            RESPIRATION & THE RESPIRATORY PATHWAY
          </h1>
          <p className="text-[9.5px] text-sky-100/90 font-medium max-w-xl mx-auto leading-tight truncate">
            Science – Class 8 & 10 | Pathway of Inhalation ➔ Alveolar Diffusion ➔ Cellular Bioenergetics
          </p>
        </div>

        <div className="w-28 text-right italic text-[10.5px] font-serif leading-tight text-sky-200 hidden sm:block">
          <span>Breathe In</span>
          <span className="block text-sky-400 font-sans">➔ Diffuse</span>
          <span className="text-emerald-300 font-semibold">➔ Power Up!</span>
        </div>
      </div>

      {/* 2. Row 1: Metrics Strip & Vector Schematic (2 Columns) */}
      <div className="grid grid-cols-2 gap-2 text-left shrink-0">
        {/* Section 1: Metrics */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5 flex flex-col justify-between">
          <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block mb-1">
            1. 4-SECOND ANATOMICAL PATHWAY & KINETICS
          </div>
          <div className="grid grid-cols-2 gap-1 text-center">
            <div className="bg-white p-1 rounded-lg border border-slate-200">
              <span className="text-[8px] font-bold uppercase text-slate-500 block">Transit Time</span>
              <span className="text-[11px] font-black text-indigo-900 block font-mono">≈ 4 Seconds</span>
              <span className="text-[7.5px] text-slate-600 block">Nose to alveolar sac</span>
            </div>
            <div className="bg-white p-1 rounded-lg border border-slate-200">
              <span className="text-[8px] font-bold uppercase text-slate-500 block">Total Alveolar Area</span>
              <span className="text-[11px] font-black text-emerald-900 block font-mono">≈ 80 m²</span>
              <span className="text-[7.5px] text-slate-600 block">Tennis court surface</span>
            </div>
            <div className="bg-white p-1 rounded-lg border border-slate-200">
              <span className="text-[8px] font-bold uppercase text-slate-500 block">Diffusion Membrane</span>
              <span className="text-[11px] font-black text-purple-900 block font-mono">0.2 - 0.5 µm</span>
              <span className="text-[7.5px] text-slate-600 block">Single-cell capillary wall</span>
            </div>
            <div className="bg-white p-1 rounded-lg border border-slate-200">
              <span className="text-[8px] font-bold uppercase text-slate-500 block">Tidal Volume</span>
              <span className="text-[11px] font-black text-sky-900 block font-mono">≈ 500 mL</span>
              <span className="text-[7.5px] text-slate-600 block">Normal quiet breath</span>
            </div>
          </div>
        </div>

        {/* Section 2: Vector Schematic Transit SVG */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5 flex flex-col justify-between">
          <div className="bg-[#3B1F76] text-white text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block mb-0.5">
            2. ANATOMICAL TRANSIT ROUTE (~4 SECONDS)
          </div>
          <RespiratoryPathwaySVG />
        </div>
      </div>

      {/* 3. Row 2: Step-by-Step Table & Breathing Mechanics Contrast (2 Columns) */}
      <div className="grid grid-cols-2 gap-2 text-left shrink-0">
        {/* Section 3: Anatomical Passageway Table */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5">
          <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide mb-1">
            3. STEP-BY-STEP PASSAGEWAY: NOSE TO ALVEOLI
          </div>
          <table className="w-full text-[8px] border-collapse bg-white rounded border border-slate-200">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th className="p-0.5 text-left">Station</th>
                <th className="p-0.5 text-left">Primary Role</th>
                <th className="p-0.5 text-left">Biological Significance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Nasal Cavity</td>
                <td className="p-0.5 text-slate-700">Ciliated mucosa & mucus</td>
                <td className="p-0.5 text-slate-600">Filters dust, warms to 37°C, humidifies</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Pharynx/Epiglottis</td>
                <td className="p-0.5 text-slate-700">Crossroad for food/air</td>
                <td className="p-0.5 text-slate-600">Epiglottis guards larynx during swallowing</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Larynx (Voice Box)</td>
                <td className="p-0.5 text-slate-700">Vocal cords vibrate</td>
                <td className="p-0.5 text-slate-600">Sound modulation; thyroid cartilage</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Trachea (Windpipe)</td>
                <td className="p-0.5 text-slate-700">C-shaped cartilage rings</td>
                <td className="p-0.5 text-slate-600">Prevents collapse under low pressure</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Bronchioles</td>
                <td className="p-0.5 text-slate-700">Smooth muscle network</td>
                <td className="p-0.5 text-slate-600">Regulates airway resistance & airflow</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-slate-900">Alveoli (Air Sacs)</td>
                <td className="p-0.5 text-slate-700">Clusters (~300M)</td>
                <td className="p-0.5 text-slate-600">Primary site of rapid O₂/CO₂ blood diffusion</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Section 4: Breathing Mechanics */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5 flex flex-col justify-between">
          <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide mb-1">
            4. MECHANICS OF BREATHING (BOYLE'S LAW)
          </div>
          <div className="grid grid-cols-2 gap-1 text-[8px]">
            <div className="bg-sky-50 border border-sky-200 p-1.5 rounded-lg space-y-0.5">
              <span className="font-bold text-sky-950 block text-[9px]">Inhalation (Active)</span>
              <p className="text-sky-800 leading-tight"><b>Diaphragm:</b> Contracts & flattens downward.</p>
              <p className="text-sky-800 leading-tight"><b>Intercostals:</b> Ribcage moves up & outward.</p>
              <p className="text-slate-700 font-semibold pt-0.5">✔ Thoracic volume increases</p>
              <p className="text-slate-700 font-semibold">✔ Palv &lt; Patm (Air rushes in)</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-1.5 rounded-lg space-y-0.5">
              <span className="font-bold text-amber-950 block text-[9px]">Exhalation (Passive)</span>
              <p className="text-amber-800 leading-tight"><b>Diaphragm:</b> Relaxes & domes upward.</p>
              <p className="text-amber-800 leading-tight"><b>Intercostals:</b> Ribcage moves down & inward.</p>
              <p className="text-slate-700 font-semibold pt-0.5">✔ Thoracic volume decreases</p>
              <p className="text-slate-700 font-semibold">✔ Palv &gt; Patm (Air pushed out)</p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Row 3: Cellular Bioenergetics & Partial Pressure Gradients (2 Columns) */}
      <div className="grid grid-cols-2 gap-2 text-left shrink-0">
        {/* Section 5: Cellular Bioenergetics */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5">
          <div className="bg-[#064E3B] text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide mb-1">
            5. CELLULAR RESPIRATION BIOENERGETICS
          </div>
          <div className="bg-white p-1.5 rounded-lg border border-slate-200 text-[8.5px] space-y-1">
            <div className="bg-emerald-50 border border-emerald-200 text-center py-0.5 font-mono font-bold text-emerald-950 text-[9.5px] rounded">
              {renderKatex("\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\xrightarrow{\\text{Enzymes}} 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + 38\\,\\text{ATP}")}
            </div>
            <div className="grid grid-cols-2 gap-1 text-[8px]">
              <div className="bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-slate-800 block">Aerobic (Mitochondria)</span>
                <span className="text-slate-600 block">High Yield: 38 ATP per glucose</span>
              </div>
              <div className="bg-slate-50 p-1 rounded border border-slate-200">
                <span className="font-bold text-slate-800 block">Anaerobic (Muscle)</span>
                <span className="text-rose-700 font-bold block">2 Lactic Acid + 2 ATP (Cramp)</span>
              </div>
            </div>
            <p className="text-slate-600 text-[7.5px] leading-tight">
              <b>Transport:</b> O₂ bound to Hemoglobin (Hb+4O₂). CO₂ dissolved as Bicarbonate (HCO₃⁻) in plasma.
            </p>
          </div>
        </div>

        {/* Section 6: Gas Diffusion Gradients Table */}
        <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-1.5">
          <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide mb-1">
            6. GAS PARTIAL PRESSURE GRADIENTS (mmHg)
          </div>
          <table className="w-full text-[8px] border-collapse bg-white rounded border border-slate-200 text-center">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                <th className="p-0.5 text-left">Gas</th>
                <th className="p-0.5">Atmosphere</th>
                <th className="p-0.5">Alveoli</th>
                <th className="p-0.5">Blood (Venous)</th>
                <th className="p-0.5">Blood (Arterial)</th>
                <th className="p-0.5">Tissues</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[7.5px]">
              <tr>
                <td className="p-0.5 font-bold text-left text-sky-900">pO₂</td>
                <td className="p-0.5">159</td>
                <td className="p-0.5 font-bold text-emerald-700 bg-emerald-50/50">104</td>
                <td className="p-0.5 text-slate-600">40</td>
                <td className="p-0.5 font-bold text-emerald-700">95</td>
                <td className="p-0.5 text-rose-700">40</td>
              </tr>
              <tr>
                <td className="p-0.5 font-bold text-left text-amber-900">pCO₂</td>
                <td className="p-0.5">0.3</td>
                <td className="p-0.5 font-bold text-sky-700 bg-sky-50/50">40</td>
                <td className="p-0.5 text-rose-700">45</td>
                <td className="p-0.5 font-bold text-sky-700">40</td>
                <td className="p-0.5 font-bold text-rose-700">45</td>
              </tr>
            </tbody>
          </table>
          <p className="text-[7.5px] text-slate-600 mt-1 leading-tight">
            <b>Fick's Law:</b> Diffusion Rate ∝ (Alveolar Surface Area × ΔP) / Membrane Thickness.
          </p>
        </div>
      </div>

      {/* 5. Row 4: Exam Pitfalls, Clinical Applications, 5 High-Value Insights (3 Columns) */}
      <RespirationExamInsightsRow />

      {/* 6. Bottom Rapid Recall Chain & Dark Bar */}
      <div className="w-full space-y-1 shrink-0 text-left pt-0.5 border-t border-slate-100">
        <div className="px-2.5 py-1 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-1 text-[8px]">
          <span className="font-mono font-bold text-slate-600 uppercase shrink-0">RAPID RECALL:</span>
          <div className="flex items-center gap-1 overflow-x-auto">
            {[
              { s: "NOSE", d: "Warm & filter (37°C)" },
              { s: "TRACHEA", d: "Cartilage C-rings" },
              { s: "ALVEOLI", d: "80 m² membrane" },
              { s: "HEMOGLOBIN", d: "Hb + 4 O₂" },
              { s: "MITOCHONDRIA", d: "38 ATP yield" },
            ].map((st, i) => (
              <React.Fragment key={i}>
                <span className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-bold text-indigo-900 shrink-0">
                  {st.s}: <span className="text-slate-600 font-normal">{st.d}</span>
                </span>
                {i < 4 && <span className="text-slate-400">➔</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="w-full bg-[#0B2545] rounded-xl px-3 py-1.5 text-white flex items-center justify-between gap-2 border border-slate-900">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="p-0.5 rounded bg-amber-400/20 text-amber-300 shrink-0">
              <Lightbulb className="w-3 h-3 fill-amber-300" />
            </span>
            <span className="text-[9.5px] font-bold text-sky-100 truncate block">
              QUICK TRICK: “4 SECONDS OF AIR ➔ 38 MOLECULES OF ATP ➔ INFINITE ENERGY”
            </span>
          </div>
          <div className="shrink-0 bg-white text-slate-900 px-2 py-0.5 rounded-full shadow-md transform rotate-[-2deg] border border-amber-300">
            <span className="text-[8.5px] font-black text-[#0B2545] block">
              Name it right, think it systematic!
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
