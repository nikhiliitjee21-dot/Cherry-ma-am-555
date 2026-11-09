import React from "react";
import { EquationsHtml } from "./types";

interface GraphFormulaBarProps {
  equationsHtml: EquationsHtml;
}

export const GraphFormulaBar: React.FC<GraphFormulaBarProps> = ({ equationsHtml }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#111f1d] border border-teal-500/10 rounded-2xl p-4">
      <div className="space-y-1">
        <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
          Current Function / फ़ंक्शन समीकरण
        </div>
        <div 
          className="text-white text-sm md:text-base font-medium select-all"
          dangerouslySetInnerHTML={{ __html: equationsHtml.eqMain }}
        />
      </div>

      <div className="h-px w-full sm:h-8 sm:w-px bg-white/10" />

      <div className="space-y-1">
        <div className="text-[10px] font-mono text-[#c4f500] font-bold uppercase tracking-wider">
          Definite Integral Area / निश्चित समाकलन क्षेत्रफल
        </div>
        <div 
          className="text-white text-xs md:text-sm font-medium select-all"
          dangerouslySetInnerHTML={{ __html: equationsHtml.eqIntegral }}
        />
      </div>
    </div>
  );
};
