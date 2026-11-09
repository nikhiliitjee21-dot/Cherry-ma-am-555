import React from "react";
import { Loader2, Play, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleLaunchButtonProps {
  isHost: boolean;
  isStarting: boolean;
  myReadyState?: boolean;
  onStartLive: () => void;
  onToggleReady?: () => void;
}

export const BattleLaunchButton: React.FC<BattleLaunchButtonProps> = ({
  isHost,
  isStarting,
  myReadyState = true,
  onStartLive,
  onToggleReady,
}) => {
  const { t } = useLanguage();

  if (isHost) {
    return (
      <div className="pt-2 space-y-2">
        <button
          type="button"
          disabled={isStarting}
          onClick={onStartLive}
          className="w-full bg-[#796AEF] hover:bg-[#6858E0] active:scale-[0.99] text-white py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-[#796AEF]/25 transition-all cursor-pointer group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isStarting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
              {t("connectingToLobby") || "Synchronizing Arena for All Players..."}
            </span>
          ) : (
            <>
              <Play className="w-4 h-4 text-amber-300 fill-amber-300 group-hover:scale-110 transition-transform" />
              <span>{t("enterBattleLobbyBtn") || "Launch Battle Quiz for All"}</span>
            </>
          )}
        </button>
        <p className="text-[11px] text-center text-slate-500 font-medium">
          ⚡ {t("fairPlayBadge") || "Host Action"}: {t("challengeFriendsDesc") || "Starting the battle transitions all joined players simultaneously."}
        </p>
      </div>
    );
  }

  // Non-host Participant View
  return (
    <div className="pt-2 space-y-2.5">
      {/* Ready State Toggle Button */}
      <button
        type="button"
        onClick={onToggleReady}
        className={`w-full py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-[0.99] ${
          myReadyState
            ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/20"
            : "bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20"
        }`}
      >
        {myReadyState ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-white" />
            <span>I'm Ready 🟢 (Click to change)</span>
          </>
        ) : (
          <>
            <AlertCircle className="w-4 h-4 text-white" />
            <span>Not Ready 🟡 (Tap when prepared)</span>
          </>
        )}
      </button>

      {/* Waiting for Host Status */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex items-center gap-2.5 justify-center">
        <Clock className="w-4 h-4 text-[#796AEF] animate-pulse shrink-0" />
        <p className="text-xs font-semibold text-slate-700">
          Waiting for host to launch...
        </p>
      </div>

      <p className="text-[10px] text-center text-slate-400">
        ✨ Live Sync Active: You will be redirected to Question 1 the moment the host launches.
      </p>
    </div>
  );
};

