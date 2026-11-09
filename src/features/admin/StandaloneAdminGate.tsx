/**
 * StandaloneAdminGate.tsx
 * Authentication gate & dedicated entry wrapper for standalone Admin domain deployment.
 */
import React from "react";
import { ShieldCheck, Lock, LogIn, LogOut, ArrowRight } from "lucide-react";
import { isAdminEmail } from "../../utils/adminConfig";

interface StandaloneAdminGateProps {
  user: any;
  onGoogleSignIn: () => Promise<void>;
  onSignOut: () => void;
  children: React.ReactNode;
}

export const StandaloneAdminGate: React.FC<StandaloneAdminGateProps> = ({
  user,
  onGoogleSignIn,
  onSignOut,
  children,
}) => {
  // If authenticated and verified admin, render children (AdminDashboard)
  if (user && isAdminEmail(user.email)) {
    return <>{children}</>;
  }

  // Not logged in or unauthorized access screen
  return (
    <div className="w-full h-full min-h-[500px] flex items-center justify-center p-4 bg-slate-900 text-white">
      <div className="w-full max-w-sm bg-slate-800/90 border border-slate-700/80 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center">
        {/* Shield Icon */}
        <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-4 shadow-inner">
          <ShieldCheck className="w-7 h-7" />
        </div>

        <span className="text-[11px] font-bold tracking-widest uppercase text-indigo-400 mb-1">
          Cherry AI Platform
        </span>
        <h2 className="text-xl font-bold tracking-tight text-white mb-2">
          Admin & Ops Control Portal
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed mb-6">
          This domain is dedicated to live student management, referral payouts, and CRM telemetry.
        </p>

        {!user ? (
          <button
            type="button"
            onClick={onGoogleSignIn}
            className="w-full py-3 px-4 bg-[#796AEF] hover:bg-indigo-600 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <LogIn className="w-4 h-4" />
            <span>Sign In with Admin Google Account</span>
          </button>
        ) : (
          <div className="w-full space-y-4">
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
              <div className="flex items-center justify-center gap-1.5 font-bold mb-1">
                <Lock className="w-3.5 h-3.5 text-rose-400" />
                <span>Unauthorized Account</span>
              </div>
              <p className="text-[11px] text-rose-200/80">
                <span className="font-semibold text-rose-100">{user.email}</span> is not on the authorized administrators whitelist.
              </p>
            </div>

            <button
              type="button"
              onClick={onSignOut}
              className="w-full py-2.5 px-4 bg-slate-700 hover:bg-slate-600 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out & Try Another Account</span>
            </button>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-slate-700/60 w-full flex items-center justify-between text-[10px] text-slate-500">
          <span>Encrypted Session</span>
          <span className="font-mono">v3.8-modular</span>
        </div>
      </div>
    </div>
  );
};
