import React from "react";
import { Users, CheckSquare, Square, CheckCircle2 } from "lucide-react";
import { BattleParticipant } from "../../services/battleRoomService";
import { useLanguage } from "../../context/LanguageContext";

interface BattleParticipantsGridProps {
  displayParticipants: BattleParticipant[];
  readyCount: number;
  myReadyState: boolean;
  onToggleReady: () => void;
}

export const BattleParticipantsGrid: React.FC<BattleParticipantsGridProps> = ({
  displayParticipants,
  readyCount,
  myReadyState,
  onToggleReady,
}) => {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-[10.5px] font-bold text-[#1E293B] uppercase tracking-wider flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>{t("peerStudyArena") || "Joined Friends"} ({displayParticipants.length})</span>
        </span>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
            {readyCount} / {displayParticipants.length} Ready
          </span>
          <button
            type="button"
            onClick={onToggleReady}
            className={`text-[9.5px] font-bold px-2 py-0.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
              myReadyState 
                ? "bg-emerald-100 border-emerald-300 text-emerald-800" 
                : "bg-amber-50 border-amber-300 text-amber-800"
            }`}
            title="Toggle your ready status"
          >
            {myReadyState ? <CheckSquare className="w-3 h-3 text-emerald-700" /> : <Square className="w-3 h-3 text-amber-700" />}
            <span>{myReadyState ? "I'm Ready" : "Set Ready"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {displayParticipants.map((p, idx) => (
          <div 
            key={p.uid || idx}
            className="bg-white border border-[#EFF1F5] rounded-2xl p-2.5 flex items-center justify-between shadow-2xs"
          >
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-base shrink-0">{p.avatar || (p.isHost ? "👑" : "🎓")}</span>
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-[#1E293B] truncate">
                  {p.name}
                </div>
                {p.isHost && (
                  <span className="text-[8px] font-mono font-black text-amber-700 bg-amber-50 px-1 py-0.2 rounded">
                    HOST
                  </span>
                )}
              </div>
            </div>
            <div>
              {p.isReady !== false ? (
                <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-100 flex items-center gap-0.5">
                  <CheckCircle2 className="w-2.5 h-2.5" /> Ready
                </span>
              ) : (
                <span className="text-[9px] font-bold text-[#4A4E5A] bg-[#F6F7FB] px-1.5 py-0.5 rounded-md">
                  Waiting...
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
