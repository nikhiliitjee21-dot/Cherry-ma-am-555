import React from "react";
import { Download, User } from "lucide-react";

export interface MobileSplashHeaderProps {
  user: any;
  studentName?: string;
  onInstallPwa: () => void;
  onOpenProfile: () => void;
  onOpenLogin: () => void;
}

export const MobileSplashHeader: React.FC<MobileSplashHeaderProps> = ({
  user,
  studentName,
  onInstallPwa,
  onOpenProfile,
  onOpenLogin,
}) => {
  return (
    <header className="flex items-center justify-between py-1.5 shrink-0">
      {/* Brand & Live Pill */}
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-white border border-[#EFF1F5] flex items-center justify-center shadow-xs">
          <span className="text-base">🍒</span>
        </div>
        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black tracking-tight text-[#1E293B] font-sans">CHERRY AI</span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-[#EFF1F5] text-[#796AEF] text-[8.5px] font-sans font-bold uppercase tracking-wider shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF]" />
              Live Socratic
            </span>
          </div>
          <p className="text-[9.5px] text-[#4A4E5A] font-sans">1-on-1 AI Teacher</p>
        </div>
      </div>

      {/* Top Right Quick Actions */}
      <div className="flex items-center gap-1.5">
        <button
          id="splash-pwa-install-btn"
          type="button"
          onClick={onInstallPwa}
          className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-[#EFF1F5] text-[#796AEF] text-[10px] font-sans font-bold flex items-center gap-1 transition-all active:scale-95 cursor-pointer shadow-xs"
          title="Install Web App (PWA)"
        >
          <Download className="w-3 h-3 text-[#796AEF]" />
          <span>App</span>
        </button>

        {user ? (
          <button
            id="splash-profile-btn"
            type="button"
            onClick={onOpenProfile}
            className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 border border-[#EFF1F5] text-[#1E293B] text-[10px] font-bold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-xs"
          >
            <User className="w-3 h-3 text-[#796AEF]" />
            <span className="max-w-[70px] truncate">{studentName || "Student"}</span>
          </button>
        ) : (
          <button
            id="splash-login-btn"
            type="button"
            onClick={onOpenLogin}
            className="px-3 py-1.5 rounded-xl bg-[#796AEF] hover:bg-[#6857ea] text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all active:scale-95 cursor-pointer shadow-xs"
          >
            <User className="w-3 h-3" />
            <span>Login</span>
          </button>
        )}
      </div>
    </header>
  );
};
