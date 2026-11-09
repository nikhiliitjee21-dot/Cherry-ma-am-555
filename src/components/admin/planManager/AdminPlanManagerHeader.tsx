import React from "react";
import { Plus, RotateCcw } from "lucide-react";

interface AdminPlanManagerHeaderProps {
  planCount: number;
  onResetPlans: () => void;
  onOpenAddForm: () => void;
}

export const AdminPlanManagerHeader: React.FC<AdminPlanManagerHeaderProps> = ({
  planCount,
  onResetPlans,
  onOpenAddForm,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div className="flex items-center gap-2">
          <h3 className="text-base font-bold text-slate-900 tracking-tight">
            Pricing &amp; Subscription Plans
          </h3>
          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-[#796AEF] border border-indigo-100">
            {planCount} {planCount === 1 ? "Plan" : "Plans"} Active
          </span>
        </div>
        <p className="text-xs text-slate-500 mt-0.5">
          Set and customize the plans students see during registration and onboarding checkout.
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        <button
          type="button"
          onClick={onResetPlans}
          className="h-9 px-3 rounded-xl border border-slate-200 hover:bg-slate-50 active:scale-95 text-slate-600 font-semibold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
          title="Reset plans back to factory default amounts"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>

        <button
          type="button"
          onClick={onOpenAddForm}
          id="admin-add-new-plan-btn"
          className="h-9 px-4 rounded-xl bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Plan</span>
        </button>
      </div>
    </div>
  );
};
