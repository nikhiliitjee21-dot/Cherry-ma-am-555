import React from "react";
import { Info, Sparkles } from "lucide-react";

export interface SchematicTooltipBadgeProps {
  label: string | null;
  detail?: string | null;
  defaultHint?: string;
}

export const SchematicTooltipBadge: React.FC<SchematicTooltipBadgeProps> = ({
  label,
  detail,
  defaultHint = "Hover or tap diagram elements to inspect formulas & apparatus parts",
}) => {
  if (!label) {
    return (
      <div className="flex items-center justify-center gap-1.5 py-1 px-2.5 rounded-lg bg-slate-100/80 text-[10px] text-slate-500 font-medium">
        <Info className="w-3 h-3 text-slate-400 shrink-0" />
        <span>{defaultHint}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 py-1 px-2.5 rounded-lg bg-[#796AEF]/10 border border-[#796AEF]/30 text-[10.5px] text-indigo-950 font-semibold animate-fade-in shadow-3xs">
      <Sparkles className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
      <div className="flex-1 min-w-0">
        <span className="font-bold text-[#796AEF] mr-1.5">{label}:</span>
        <span className="text-slate-700">{detail}</span>
      </div>
    </div>
  );
};
