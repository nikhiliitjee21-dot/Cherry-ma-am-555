import React from "react";
import { Trash2 } from "lucide-react";
import { SubscriptionPlan } from "../../../utils/subscriptionStore";

interface AdminPlanDeleteModalProps {
  planToDelete: SubscriptionPlan | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export const AdminPlanDeleteModal: React.FC<AdminPlanDeleteModalProps> = ({
  planToDelete,
  onCancel,
  onConfirm,
}) => {
  if (!planToDelete) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-sm rounded-3xl p-5 shadow-2xl border border-slate-200 text-center space-y-3 animate-in fade-in zoom-in-95">
        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>

        <div>
          <h4 className="text-base font-bold text-slate-900">
            Delete &quot;{planToDelete.name}&quot;?
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            Students will no longer see this plan during onboarding and registration. This action can be reversed by adding it again or resetting defaults.
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="h-9 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-9 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-bold text-xs shadow-md transition-all cursor-pointer"
          >
            Yes, Delete Plan
          </button>
        </div>
      </div>
    </div>
  );
};
