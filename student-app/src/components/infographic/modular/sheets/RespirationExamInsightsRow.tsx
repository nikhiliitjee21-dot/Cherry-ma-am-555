import React from "react";

export const RespirationExamInsightsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-2 text-left flex-1 min-h-0 overflow-hidden items-stretch">
      {/* Section 7: Exam Pitfalls */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs">
        <div className="bg-[#881337] text-white text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          7. HIGH-YIELD EXAM PITFALLS
        </div>
        <div className="flex-1 flex flex-col justify-between gap-1 text-[7.5px] text-slate-700 leading-tight">
          <div className="bg-rose-50 border border-rose-200 p-1.5 rounded-md">
            <span className="font-bold text-rose-800 block">❌ Breathing ≠ Respiration</span>
            <span>Breathing is mechanical ventilation; Respiration is biochemical ATP synthesis.</span>
          </div>
          <div className="bg-rose-50 border border-rose-200 p-1.5 rounded-md">
            <span className="font-bold text-rose-800 block">❌ Dead Space Trap</span>
            <span>Trachea/bronchi (≈150 mL) only conduct; diffusion occurs solely in alveoli.</span>
          </div>
          <div className="bg-rose-50 border border-rose-200 p-1.5 rounded-md">
            <span className="font-bold text-rose-800 block">❌ Residual Volume</span>
            <span>Lungs never empty 100% (≈1200 mL remains to prevent alveolar collapse).</span>
          </div>
        </div>
      </div>

      {/* Section 8: Clinical Applications */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs">
        <div className="bg-[#0B3B60] text-white text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          8. CLINICAL & REAL-WORLD LINKS
        </div>
        <div className="flex-1 flex flex-col justify-between gap-1 text-[7.5px] text-slate-700 leading-tight">
          <div className="bg-sky-50 border border-sky-200 p-1.5 rounded-md">
            <span className="font-bold text-sky-950 block">Asthma & Bronchoconstriction</span>
            <span>Smooth muscle spasms narrow airways; treated with bronchodilators.</span>
          </div>
          <div className="bg-purple-50 border border-purple-200 p-1.5 rounded-md">
            <span className="font-bold text-purple-950 block">Carbon Monoxide (CO) Poisoning</span>
            <span>CO binds Hb 200x tighter than O₂, blocking oxygen delivery.</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 p-1.5 rounded-md">
            <span className="font-bold text-emerald-950 block">High Altitude Adaptation</span>
            <span>Low atmospheric pO₂ triggers hypoxia; kidneys release EPO to raise RBCs.</span>
          </div>
        </div>
      </div>

      {/* Section 9: 5 High-Value Insights */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs">
        <div className="bg-[#4C1D95] text-white text-[9px] font-black px-1.5 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          9. 5 HIGH-VALUE EXAM INSIGHTS
        </div>
        <ul className="flex-1 flex flex-col justify-between text-[7.5px] text-slate-700 leading-tight space-y-0.5">
          <li className="bg-white/80 p-1 rounded border border-slate-200/60">• <b>Active vs Passive:</b> Inhalation is muscular; quiet exhalation is elastic recoil.</li>
          <li className="bg-white/80 p-1 rounded border border-slate-200/60">• <b>C-Rings:</b> Cartilage rings are open posteriorly to allow esophagus dilation.</li>
          <li className="bg-white/80 p-1 rounded border border-slate-200/60">• <b>Surfactant:</b> Reduces alveolar surface tension to prevent wall adhesion.</li>
          <li className="bg-white/80 p-1 rounded border border-slate-200/60">• <b>Diffusion Speed:</b> Gas exchange completes in 0.25s (capillary transit = 0.75s).</li>
          <li className="bg-white/80 p-1 rounded border border-slate-200/60">• <b>Control Center:</b> Medulla oblongata senses blood CO₂ / pH, not oxygen levels!</li>
        </ul>
      </div>
    </div>
  );
};
