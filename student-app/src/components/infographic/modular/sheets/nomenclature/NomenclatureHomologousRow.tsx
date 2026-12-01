import React from "react";

export const NomenclatureHomologousRow: React.FC = () => {
  return (
    <div className="grid grid-cols-3 gap-2 text-left shrink-0">
      {/* Section 3: Alkanes */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1 shadow-2xs">
        <div className="bg-[#0B3B60] text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
          3. ALKANES (SATURATED)
        </div>
        <p className="text-[8.5px] text-slate-600 font-semibold">
          Formula: <span className="font-mono text-indigo-700 font-bold">CₙH₂ₙ₊₂</span> | Suffix: <b>-ane</b>
        </p>
        <table className="w-full text-[8.5px] border-collapse bg-white rounded-lg border border-slate-200">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-left">
              <th className="p-0.5 pl-1 w-4">C</th>
              <th className="p-0.5">Root</th>
              <th className="p-0.5">Name</th>
              <th className="p-0.5">Structure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-[8px]">
            <tr><td className="p-0.5 pl-1">1</td><td className="p-0.5">meth</td><td className="p-0.5 font-bold text-indigo-900">methane</td><td className="p-0.5">CH₄</td></tr>
            <tr><td className="p-0.5 pl-1">2</td><td className="p-0.5">eth</td><td className="p-0.5 font-bold text-indigo-900">ethane</td><td className="p-0.5">CH₃-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">3</td><td className="p-0.5">prop</td><td className="p-0.5 font-bold text-indigo-900">propane</td><td className="p-0.5">CH₃-CH₂-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">4</td><td className="p-0.5">but</td><td className="p-0.5 font-bold text-indigo-900">butane</td><td className="p-0.5">CH₃-(CH₂)₂-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">5</td><td className="p-0.5">pent</td><td className="p-0.5 font-bold text-indigo-900">pentane</td><td className="p-0.5">CH₃-(CH₂)₃-CH₃</td></tr>
          </tbody>
        </table>
      </div>

      {/* Section 4: Alkenes */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1 shadow-2xs">
        <div className="bg-[#0B3B60] text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
          4. ALKENES (DOUBLE BOND)
        </div>
        <p className="text-[8.5px] text-slate-600 font-semibold">
          Formula: <span className="font-mono text-indigo-700 font-bold">CₙH₂ₙ</span> | Suffix: <b>-ene</b>
        </p>
        <table className="w-full text-[8.5px] border-collapse bg-white rounded-lg border border-slate-200">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-left">
              <th className="p-0.5 pl-1 w-4">C</th>
              <th className="p-0.5">Root</th>
              <th className="p-0.5">Name</th>
              <th className="p-0.5">Structure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-[8px]">
            <tr><td className="p-0.5 pl-1">2</td><td className="p-0.5">eth</td><td className="p-0.5 font-bold text-emerald-900">ethene</td><td className="p-0.5">CH₂=CH₂</td></tr>
            <tr><td className="p-0.5 pl-1">3</td><td className="p-0.5">prop</td><td className="p-0.5 font-bold text-emerald-900">propene</td><td className="p-0.5">CH₂=CH-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">4</td><td className="p-0.5">but</td><td className="p-0.5 font-bold text-emerald-900">butene</td><td className="p-0.5">CH₂=CH-CH₂-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">5</td><td className="p-0.5">pent</td><td className="p-0.5 font-bold text-emerald-900">pentene</td><td className="p-0.5">CH₂=CH-(CH₂)₂-CH₃</td></tr>
            <tr className="text-slate-400 italic font-sans"><td className="p-0.5 pl-1" colSpan={4}>*Double bond position given lowest locant</td></tr>
          </tbody>
        </table>
      </div>

      {/* Section 5: Alkynes */}
      <div className="bg-slate-50 border border-slate-200/90 rounded-xl p-2 flex flex-col gap-1 shadow-2xs">
        <div className="bg-[#3B1F76] text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide inline-block">
          5. ALKYNES (TRIPLE BOND)
        </div>
        <p className="text-[8.5px] text-slate-600 font-semibold">
          Formula: <span className="font-mono text-purple-700 font-bold">CₙH₂ₙ₋₂</span> | Suffix: <b>-yne</b>
        </p>
        <table className="w-full text-[8.5px] border-collapse bg-white rounded-lg border border-slate-200">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-left">
              <th className="p-0.5 pl-1 w-4">C</th>
              <th className="p-0.5">Root</th>
              <th className="p-0.5">Name</th>
              <th className="p-0.5">Structure</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-[8px]">
            <tr><td className="p-0.5 pl-1">2</td><td className="p-0.5">eth</td><td className="p-0.5 font-bold text-purple-900">ethyne</td><td className="p-0.5">HC≡CH</td></tr>
            <tr><td className="p-0.5 pl-1">3</td><td className="p-0.5">prop</td><td className="p-0.5 font-bold text-purple-900">propyne</td><td className="p-0.5">CH≡C-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">4</td><td className="p-0.5">but</td><td className="p-0.5 font-bold text-purple-900">butyne</td><td className="p-0.5">HC≡C-CH₂-CH₃</td></tr>
            <tr><td className="p-0.5 pl-1">5</td><td className="p-0.5">pent</td><td className="p-0.5 font-bold text-purple-900">pentyne</td><td className="p-0.5">HC≡C-(CH₂)₂-CH₃</td></tr>
            <tr className="text-slate-400 italic font-sans"><td className="p-0.5 pl-1" colSpan={4}>*Linear geometry at C≡C (sp hybrid)</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
