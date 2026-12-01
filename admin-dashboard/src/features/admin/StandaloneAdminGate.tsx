/**
 * StandaloneAdminGate.tsx
 * Authentication gate & dedicated entry wrapper for standalone Admin domain deployment.
 */
import React from "react";
import { ShieldCheck, Lock, LogIn, LogOut, Sparkles, GraduationCap } from "lucide-react";
import { isAdminEmail } from "../../utils/adminConfig";

interface StandaloneAdminGateProps {
  user: any;
  onGoogleSignIn: () => Promise<void>;
  onSignOut: () => void;
  onDevAdminLogin?: () => void;
  onSwitchToStudentView?: () => void;
  children: React.ReactNode;
}

export const StandaloneAdminGate: React.FC<StandaloneAdminGateProps> = ({
  user,
  onGoogleSignIn,
  onSignOut,
  onDevAdminLogin,
  onSwitchToStudentView,
  children,
}) => {
  // If authenticated and verified admin, render children (AdminDashboard)
  if (user && isAdminEmail(user.email)) {
    return <>{children}</>;
  }

  // Handle fallback dev login
  const handleDevLogin = () => {
    if (onDevAdminLogin) {
      onDevAdminLogin();
    } else {
      const devAdmin = {
        uid: "local_dev_admin_master",
        displayName: "Master Admin",
        email: "admin@cherryai.com",
        emailVerified: true,
        isAnonymous: false,
      };
      try {
        localStorage.setItem("local_admin_user", JSON.stringify(devAdmin));
        window.location.reload();
      } catch (_) {}
    }
  };

  const handleStudentSwitch = () => {
    if (onSwitchToStudentView) {
      onSwitchToStudentView();
    } else {
      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.delete("mode");
        window.location.href = url.pathname + (url.search ? url.search : "");
      }
    }
  };

  // Not logged in or unauthorized access screen
  return (
    <div className="w-full min-h-screen flex items-center justify-center p-4 bg-slate-900 text-white select-none">
      <div className="w-full max-w-sm bg-slate-800/95 border border-slate-700/80 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center">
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
        <p className="text-xs text-slate-400 leading-relaxed mb-5">
          Dedicated administrative workspace for questions, question papers, sprints, and content operations.
        </p>

        <div className="w-full space-y-3">
          {/* 1. Quick 1-Click Dev Admin Login */}
          <button
            type="button"
            onClick={handleDevLogin}
            className="w-full py-3 px-4 bg-gradient-to-r from-[#796AEF] to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>1-Click Dev Admin (admin@cherryai.com)</span>
          </button>

          {/* If current user is unauthorized student */}
          {user && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs text-left">
              <div className="flex items-center gap-1.5 font-bold mb-1">
                <Lock className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span>Currently Signed In:</span>
              </div>
              <p className="text-[11px] text-rose-200/90 truncate">
                <span className="font-semibold text-rose-100">{user.email || user.displayName || "Student User"}</span>
              </p>
              <p className="text-[10px] text-rose-300/70 mt-1">
                Tap above to switch to Admin, or exit to Student App below.
              </p>
            </div>
          )}

          {/* Google Sign-in */}
          <button
            type="button"
            onClick={onGoogleSignIn}
            className="w-full py-2.5 px-4 bg-slate-700/80 hover:bg-slate-700 text-slate-200 hover:text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all border border-slate-600/50"
          >
            <LogIn className="w-3.5 h-3.5 text-indigo-400" />
            <span>Sign In with Google Account</span>
          </button>

          {/* Switch to Student Portal */}
          <button
            type="button"
            onClick={handleStudentSwitch}
            className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700/90 text-emerald-400 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all border border-emerald-500/30"
          >
            <GraduationCap className="w-4 h-4 text-emerald-400" />
            <span>Open Student Dashboard</span>
          </button>

          {user && (
            <button
              type="button"
              onClick={onSignOut}
              className="w-full py-2 px-3 text-slate-400 hover:text-slate-200 text-[11px] flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <LogOut className="w-3 h-3" />
              <span>Sign Out Current User</span>
            </button>
          )}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-700/60 w-full flex items-center justify-between text-[10px] text-slate-500">
          <span>Active Mode: Standalone Admin</span>
          <span className="font-mono">v3.8-modular</span>
        </div>
      </div>
    </div>
  );
};
