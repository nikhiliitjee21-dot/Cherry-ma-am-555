/**
 * AdminAccessTab.tsx
 * Admin Overview, Analytics & System Specs Domain
 */
import React from "react";
import { Plus, ShieldCheck, Lock, Trash2 } from "lucide-react";
import { ADMIN_EMAILS } from "../../../utils/adminConfig";
import { AdminAccessTabProps } from "./types";

export const AdminAccessTab: React.FC<AdminAccessTabProps> = ({
  adminList = [],
  newAdminEmail,
  setNewAdminEmail,
  onAddAdmin,
  onRemoveAdmin,
}) => {
  const safeAdminList = Array.isArray(adminList) ? adminList : [];
  return (
    <div className="space-y-4">
      {/* Add New Co-Admin Form */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-50 text-[#796AEF] flex items-center justify-center font-bold">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900">Authorize Co-Admin</h3>
            <p className="text-[10px] text-slate-500">Grant admin privileges to verified teachers</p>
          </div>
        </div>

        <form onSubmit={onAddAdmin} className="space-y-2 pt-1">
          <div className="flex gap-2">
            <input
              type="email"
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
              placeholder="Enter teacher or admin email..."
              className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-[#796AEF] focus:bg-white transition-all"
              required
            />
            <button
              type="submit"
              className="px-3.5 py-2 bg-[#796AEF] hover:bg-indigo-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Authorize</span>
            </button>
          </div>
        </form>
      </div>

      {/* List of Authorized Admins */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900">Authorized Admin Directory</h3>
          <span className="text-[10px] font-semibold text-slate-500">{safeAdminList.length} Authorized</span>
        </div>

        <div className="space-y-2">
          {safeAdminList.map((email, eIdx) => {
            const isPrimary =
              email.toLowerCase() === "onlinework0876@gmail.com" ||
              (ADMIN_EMAILS[0] && email.toLowerCase() === ADMIN_EMAILS[0].toLowerCase());
            return (
              <div
                key={`${email}_${eIdx}`}
                className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className={`w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0 ${
                      isPrimary ? "bg-indigo-100 text-[#796AEF]" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">{email}</p>
                    <p className="text-[10px] text-slate-500 font-medium">
                      {isPrimary ? "Primary Super Admin (Protected)" : "Co-Administrator"}
                    </p>
                  </div>
                </div>

                <div className="shrink-0">
                  {isPrimary ? (
                    <span className="text-[9.5px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                      <Lock className="w-2.5 h-2.5" />
                      <span>Locked</span>
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onRemoveAdmin(email)}
                      className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                      title="Revoke Admin Access"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdminAccessTab;
