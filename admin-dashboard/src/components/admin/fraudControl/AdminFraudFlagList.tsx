import React from "react";
import { Flag, CheckCircle, Trash2 } from "lucide-react";
import { FraudFlag } from "../../../utils/referralStore";

interface AdminFraudFlagListProps {
  flags: FraudFlag[];
  showAddFlagForm: boolean;
  setShowAddFlagForm: (val: boolean) => void;
  newFlagType: FraudFlag["type"];
  setNewFlagType: (type: FraudFlag["type"]) => void;
  newFlagSeverity: "high" | "medium" | "low";
  setNewFlagSeverity: (severity: "high" | "medium" | "low") => void;
  newFlagReason: string;
  setNewFlagReason: (reason: string) => void;
  onAddFlag: (e: React.FormEvent) => void;
  onDismissFlag: (flagId: string) => void;
}

export const AdminFraudFlagList: React.FC<AdminFraudFlagListProps> = ({
  flags,
  showAddFlagForm,
  setShowAddFlagForm,
  newFlagType,
  setNewFlagType,
  newFlagSeverity,
  setNewFlagSeverity,
  newFlagReason,
  setNewFlagReason,
  onAddFlag,
  onDismissFlag,
}) => {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Flag className="w-4 h-4 text-rose-600" />
          <span className="text-xs font-bold text-slate-900">
            Security Risk Flags ({flags.length})
          </span>
        </div>
        <button
          type="button"
          onClick={() => setShowAddFlagForm(!showAddFlagForm)}
          className="text-[11px] font-bold text-[#796AEF] hover:text-indigo-800 cursor-pointer"
        >
          {showAddFlagForm ? "Cancel" : "+ Add Security Flag"}
        </button>
      </div>

      {/* Add Flag Sub-Form */}
      {showAddFlagForm && (
        <form
          onSubmit={onAddFlag}
          className="p-3.5 bg-rose-50/50 border border-rose-200 rounded-2xl space-y-3"
        >
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                Violation Type
              </label>
              <select
                value={newFlagType}
                onChange={(e) => setNewFlagType(e.target.value as any)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 cursor-pointer"
              >
                <option value="self_referral">Self-Referral Loop</option>
                <option value="duplicate_upi">Duplicate UPI Reuse</option>
                <option value="rapid_claims">Rapid Automated Claims</option>
                <option value="suspicious_ip">Same Device / IP Clone</option>
                <option value="frozen_account">Policy Violation</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
                Severity Level
              </label>
              <select
                value={newFlagSeverity}
                onChange={(e) => setNewFlagSeverity(e.target.value as any)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-800 cursor-pointer"
              >
                <option value="high">High (Clawback Required)</option>
                <option value="medium">Medium (Under Watch)</option>
                <option value="low">Low (Notice)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-600 uppercase block mb-1">
              Audit Finding Description
            </label>
            <input
              type="text"
              required
              value={newFlagReason}
              onChange={(e) => setNewFlagReason(e.target.value)}
              placeholder="e.g. 3 new accounts registered from same device ID within 10 minutes..."
              className="w-full px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs text-slate-800 focus:outline-hidden"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowAddFlagForm(false)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-lg cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-lg shadow-2xs cursor-pointer"
            >
              Confirm Flag
            </button>
          </div>
        </form>
      )}

      {/* List of Flags */}
      {flags.length === 0 ? (
        <div className="p-4 text-center bg-slate-50 border border-slate-200 rounded-2xl">
          <CheckCircle className="w-6 h-6 text-emerald-500 mx-auto mb-1.5" />
          <p className="text-xs font-bold text-slate-700">Clean Integrity Record</p>
          <p className="text-[11px] text-slate-500 mt-0.5">
            No automated abuse flags or suspicious anomalies detected for this scholar.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {flags.map((flag, fIdx) => (
            <div
              key={`fraud-flag-${fIdx}-${flag.id || fIdx}`}
              className="p-3 bg-white border border-slate-200 rounded-2xl shadow-2xs flex items-start justify-between gap-2.5"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`px-2 py-0.5 rounded-full font-mono font-black text-[9px] uppercase ${
                      flag.severity === "high"
                        ? "bg-rose-100 text-rose-800"
                        : flag.severity === "medium"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {flag.severity} Risk
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-800">
                    {flag.type.replace("_", " ").toUpperCase()}
                  </span>
                  <span className="text-[10px] text-slate-400">• {flag.timestamp}</span>
                </div>
                <p className="text-xs text-slate-600 break-words">{flag.reason}</p>
              </div>

              <button
                type="button"
                onClick={() => onDismissFlag(flag.id)}
                title="Dismiss Flag"
                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-all shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
