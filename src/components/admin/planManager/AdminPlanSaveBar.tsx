import React from "react";
import { Save } from "lucide-react";

interface AdminPlanSaveBarProps {
  planCount: number;
  hasChanges: boolean;
  isSaving: boolean;
  onResetPlans: () => void;
  onSaveAllPlans: () => Promise<void>;
}

export const AdminPlanSaveBar: React.FC<AdminPlanSaveBarProps> = ({
  planCount,
  hasChanges,
  isSaving,
  onResetPlans,
  onSaveAllPlans,
}) => {
  return (
    <div className="p-3.5 bg-white rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 sticky bottom-3 z-10">
      <div className="text-xs">
        <span className="font-bold text-slate-800">{planCount} Tiers Configured</span>
        <p className="text-[10px] text-slate-400">
          {hasChanges ? "Changes pending save" : "All plans synced with Cloud Firestore"}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onResetPlans}
          className="h-10 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold text-xs transition-colors cursor-pointer"
        >
          Reset Defaults
        </button>
        <button
          type="button"
          onClick={() => onSaveAllPlans()}
          disabled={isSaving}
          className="h-10 px-5 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? "Saving..." : "Save Pricing & Validity"}</span>
        </button>
      </div>
    </div>
  );
};
