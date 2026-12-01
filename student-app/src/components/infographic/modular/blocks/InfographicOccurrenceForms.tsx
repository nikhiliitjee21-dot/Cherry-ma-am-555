import React from "react";
import { Cloud, Beaker, Droplet, Cylinder, FlaskConical, Wind } from "lucide-react";

export interface OccurrenceItem {
  iconType?: "cloud" | "beaker" | "bio" | "droplet";
  title: string;
  description: string;
}

export interface FormItem {
  number: number;
  title: string;
  description: string;
  badgeLabel?: string;
}

export interface InfographicOccurrenceFormsProps {
  mode: "occurrence" | "forms";
  occurrenceItems?: OccurrenceItem[];
  formItems?: FormItem[];
}

export const InfographicOccurrenceForms: React.FC<InfographicOccurrenceFormsProps> = ({
  mode,
  occurrenceItems,
  formItems,
}) => {
  const renderOccurrenceIcon = (type?: string) => {
    switch (type) {
      case "cloud":
        return <Cloud className="w-5 h-5 text-sky-500" />;
      case "beaker":
        return <Beaker className="w-5 h-5 text-emerald-600" />;
      case "droplet":
        return <Droplet className="w-5 h-5 text-blue-500" />;
      case "bio":
      default:
        return <FlaskConical className="w-5 h-5 text-teal-600" />;
    }
  };

  if (mode === "occurrence" && occurrenceItems) {
    return (
      <div className="space-y-2 text-left text-xs">
        <div className="divide-y divide-dashed divide-slate-200">
          {occurrenceItems.map((item, idx) => (
            <div key={idx} className="py-2 first:pt-0 last:pb-0 flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 shadow-3xs">
                {renderOccurrenceIcon(item.iconType)}
              </div>
              <div className="flex-1 text-[11px] leading-snug">
                <span className="font-bold text-slate-900">{item.title}: </span>
                <span className="text-slate-700">{item.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === "forms" && formItems) {
    return (
      <div className="space-y-2 text-left text-xs">
        <div className="space-y-2">
          {formItems.map((item, idx) => (
            <div
              key={idx}
              className="p-2 px-3 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-3 shadow-3xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-purple-700 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                  {item.number}
                </span>
                <div className="text-[11px] leading-snug">
                  <span className="font-bold text-purple-950">{item.title}: </span>
                  <span className="text-slate-700">{item.description}</span>
                </div>
              </div>

              {item.badgeLabel && (
                <div className="px-2 py-1 rounded-lg bg-white border border-purple-200 font-mono font-bold text-[10px] text-purple-900 shrink-0 shadow-3xs">
                  {item.badgeLabel}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
