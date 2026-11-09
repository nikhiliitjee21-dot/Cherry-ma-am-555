import React from "react";
import { Trash2, CheckCircle2 } from "lucide-react";

interface LabObservationLogSectionProps {
  logRecords: any[];
  onClearLogs: () => void;
}

export const LabObservationLogSection: React.FC<LabObservationLogSectionProps> = ({
  logRecords,
  onClearLogs,
}) => {
  if (logRecords.length === 0) {
    return (
      <div className="py-6 sm:py-8 text-center space-y-1.5 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
        <p className="font-bold text-xs sm:text-sm text-slate-700">
          No observation readings logged yet
        </p>
        <p className="text-[11px] text-slate-400 max-w-xs mx-auto">
          Adjust parameters and click the &quot;+ Log&quot; button in the top HUD to record live telemetry trials.
        </p>
      </div>
    );
  }

  const handleExportCSV = () => {
    const txt = logRecords
      .map(
        (r, i) =>
          `#${logRecords.length - i} | ${r.timestamp} | ${Object.entries(r.inputs || {})
            .map(([k, v]) => `${k}=${v}`)
            .join(", ")}`
      )
      .join("\n");
    const blob = new Blob([txt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "experiment_observations.txt";
    a.click();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-bold">Recorded Trials ({logRecords.length})</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            className="text-[10.5px] font-bold text-[#796AEF] hover:underline cursor-pointer"
          >
            Export Logs
          </button>
          <button
            type="button"
            onClick={onClearLogs}
            className="text-[10.5px] font-bold text-red-500 hover:text-red-700 flex items-center gap-0.5 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
        {logRecords.map((r, i) => (
          <div
            key={r.id || i}
            className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs flex items-center justify-between gap-2"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-[#796AEF] block">
                Trial #{logRecords.length - i} • {r.timestamp}
              </span>
              <p className="text-[11px] text-slate-700 font-mono truncate mt-0.5">
                {Object.entries(r.inputs || {})
                  .map(([k, v]) => `${k}: ${v}`)
                  .join(", ")}
              </p>
            </div>
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabObservationLogSection;
