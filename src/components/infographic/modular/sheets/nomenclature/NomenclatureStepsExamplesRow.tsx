import React from "react";

export const NomenclatureStepsExamplesRow: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-2 text-left flex-1 min-h-0 overflow-hidden items-stretch">
      {/* Section 8: Steps to Name a Hydrocarbon */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs overflow-hidden">
        <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          8. STEPS TO NAME A HYDROCARBON
        </div>
        <div className="bg-white border border-slate-200 px-2 py-1 rounded text-[8px] text-slate-600 font-semibold shrink-0">
          Priority: <span className="text-indigo-700 font-bold">Parent Chain ➔ Unsaturation ➔ Lowest Locants ➔ Alphabetical</span>
        </div>
        <div className="flex-1 flex flex-col justify-between gap-1 text-[8px] text-slate-700 leading-tight">
          {[
            { n: 1, title: "Longest Carbon Chain", desc: "Select longest continuous carbon chain containing maximum multiple bonds." },
            { n: 2, title: "Lowest Locant Numbering", desc: "Number chain from the end giving lowest numbers to double/triple bonds, then substituents." },
            { n: 3, title: "Identify Word Root", desc: "Determine root name by number of parent carbons: meth (1), eth (2), prop (3), but (4), pent (5)..." },
            { n: 4, title: "Assign Primary Suffix", desc: "Use -ane (single C–C), -ene (C=C), -yne (C≡C). If multiple bonds: -diene, -diyne." },
            { n: 5, title: "Identify Substituents", desc: "Name alkyl branches (methyl, ethyl) and assign positional locant numbers." },
            { n: 6, title: "Alphabetical Order", desc: "List substituents alphabetically (e.g. ethyl precedes methyl; ignore di-, tri- prefixes)." },
            { n: 7, title: "Punctuation & Assemble", desc: "Use hyphens between numbers & words (2-methyl), commas between numbers (2,3-dimethyl)." },
          ].map((s) => (
            <div key={s.n} className="bg-white/80 border border-slate-200/70 p-1 rounded-md flex items-start gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-teal-600 text-white font-bold text-[7.5px] flex items-center justify-center shrink-0 mt-0.5">
                {s.n}
              </span>
              <div className="min-w-0">
                <span className="font-bold text-slate-900 block text-[8px]">{s.title}</span>
                <span className="text-[7.5px] text-slate-600 leading-none">{s.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 9: 6 Worked Examples */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs overflow-hidden">
        <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          9. WORKED IUPAC EXAMPLES
        </div>
        <div className="bg-white border border-slate-200 px-2 py-1 rounded text-[8px] text-slate-600 font-semibold shrink-0">
          Methodology: <span className="text-sky-700 font-bold">Structure Formula ➔ Chain Locants ➔ IUPAC Standard Name</span>
        </div>
        <div className="flex-1 grid grid-cols-2 gap-1.5 text-[8px]">
          <div className="bg-sky-50 border border-sky-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="font-mono block text-slate-900 font-bold text-[8.5px]">CH₃-CH₂-CH₂-CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">4 carbons, saturated</span>
            <span className="text-sky-950 font-black block text-[8.5px] mt-0.5">IUPAC: Butane</span>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="font-mono block text-slate-900 font-bold text-[8.5px]">CH₂=CH-CH₂-CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">Double bond at C-1</span>
            <span className="text-emerald-950 font-black block text-[8.5px] mt-0.5">IUPAC: But-1-ene</span>
          </div>

          <div className="bg-purple-50 border border-purple-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="font-mono block text-slate-900 font-bold text-[8.5px]">CH≡C-CH₂-CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">Triple bond at C-1</span>
            <span className="text-purple-950 font-black block text-[8.5px] mt-0.5">IUPAC: But-1-yne</span>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="font-mono block text-slate-900 font-bold text-[8.5px]">CH₃-CH(CH₃)-CH₂-CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">4-C chain, methyl at C-2</span>
            <span className="text-amber-950 font-black block text-[8.5px] mt-0.5">IUPAC: 2-Methylbutane</span>
          </div>

          <div className="bg-teal-50 border border-teal-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="text-slate-800 block font-bold text-[8.5px]">Hexagon ring + CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">Cyclohexane parent ring</span>
            <span className="text-teal-950 font-black block text-[8.5px] mt-0.5">IUPAC: Methylcyclohexane</span>
          </div>

          <div className="bg-rose-50 border border-rose-200 p-1.5 rounded-md flex flex-col justify-between">
            <span className="text-slate-800 block font-bold text-[8.5px]">Benzene ring + CH₃</span>
            <span className="text-slate-600 block text-[7.5px]">Aromatic ring priority</span>
            <span className="text-rose-950 font-black block text-[8.5px] mt-0.5">IUPAC: Toluene (Methylbenzene)</span>
          </div>
        </div>
      </div>

      {/* Section 10: Important Exam Points & Traps */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1.5 shadow-2xs overflow-hidden">
        <div className="bg-[#0B3B60] text-white text-[9.5px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block shrink-0">
          10. HIGH-YIELD IUPAC RULES & TRAPS
        </div>
        <div className="bg-white border border-slate-200 px-2 py-1 rounded text-[8px] text-slate-600 font-semibold shrink-0">
          Standards: <span className="text-rose-700 font-bold">NCERT / JEE / NEET Examination Criteria</span>
        </div>
        <div className="flex-1 flex flex-col justify-between gap-1 text-[7.5px] text-slate-700 leading-tight">
          <div className="bg-rose-50/80 border border-rose-200 p-1 rounded-md">
            <span className="font-bold text-rose-900 block text-[8px]">❌ Lowest Sum Trap</span>
            <span>Always apply <b>Lowest Set of Locants</b> rule at first point of difference, NOT the arithmetic sum.</span>
          </div>
          <div className="bg-indigo-50/80 border border-indigo-200 p-1 rounded-md">
            <span className="font-bold text-indigo-950 block text-[8px]">★ Alphabetical Prefix Rule</span>
            <span>Multipliers like <i>di-, tri-, tetra-</i> are NOT considered alphabetically (ethyl before dimethyl).</span>
          </div>
          <div className="bg-amber-50/80 border border-amber-200 p-1 rounded-md">
            <span className="font-bold text-amber-950 block text-[8px]">★ Unsaturation Precedence</span>
            <span>A chain with multiple bonds (C=C / C≡C) is chosen as parent even if a saturated chain is longer.</span>
          </div>
          <div className="bg-emerald-50/80 border border-emerald-200 p-1 rounded-md">
            <span className="font-bold text-emerald-950 block text-[8px]">★ Ring vs Chain Priority</span>
            <span>If acyclic chain contains more carbons or unsaturation than the ring, chain becomes parent.</span>
          </div>
          <div className="bg-sky-50/80 border border-sky-200 p-1 rounded-md">
            <span className="font-bold text-sky-950 block text-[8px]">★ Punctuation Rigor</span>
            <span>Hyphens between numbers and letters (2-methyl), commas between numbers (2,3-dimethyl). Zero spaces.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
