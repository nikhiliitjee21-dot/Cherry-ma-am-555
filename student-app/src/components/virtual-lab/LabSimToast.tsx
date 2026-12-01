import React, { useEffect } from "react";
import { Sparkles, AlertCircle, CheckCircle, X } from "lucide-react";

export interface LabToastData {
  type: "info" | "warning" | "success";
  message: string;
}

interface LabSimToastProps {
  toast: LabToastData | null;
  onDismiss: () => void;
}

export const LabSimToast: React.FC<LabSimToastProps> = ({ toast, onDismiss }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onDismiss();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) return null;

  const isSuccess = toast.type === "success";
  const isWarning = toast.type === "warning";

  return (
    <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-sm transition-all duration-300 animate-in fade-in slide-in-from-top-3">
      <div
        className={`px-3.5 py-2.5 rounded-2xl shadow-lg border backdrop-blur-md flex items-center justify-between gap-2.5 text-xs ${
          isSuccess
            ? "bg-emerald-950/90 text-emerald-100 border-emerald-500/40"
            : isWarning
            ? "bg-amber-950/90 text-amber-100 border-amber-500/40"
            : "bg-slate-900/95 text-slate-100 border-indigo-500/40"
        }`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {isSuccess ? (
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : isWarning ? (
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
          )}
          <span className="font-medium truncate leading-tight">{toast.message}</span>
        </div>

        <button
          type="button"
          onClick={onDismiss}
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          aria-label="Dismiss toast"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};

export default LabSimToast;
