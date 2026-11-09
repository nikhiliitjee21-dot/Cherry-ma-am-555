import React from "react";
import { Radio, Loader2, Play, Sparkles, Trophy } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleJoinRoomCardProps {
  joinCode: string;
  setJoinCode: (code: string) => void;
  isJoining: boolean;
  onJoinRoom: () => void;
}

export const BattleJoinRoomCard: React.FC<BattleJoinRoomCardProps> = ({
  joinCode,
  setJoinCode,
  isJoining,
  onJoinRoom,
}) => {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-5 flex flex-col gap-4 text-left">
      <div className="bg-[#FFFFFF] rounded-3xl border border-[#EFF1F5] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#EFF1F5] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-2xl bg-amber-50 text-amber-700 border border-amber-100">
              <Radio className="w-4 h-4 font-black" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-black text-[#1E293B] uppercase tracking-wide">
                2. {t("joinFriendsRoom") || "Join Friend's Room"}
              </h4>
              <p className="text-[10px] text-[#4A4E5A] font-medium">
                {t("joinFriendsRoomDesc") || "Have an invite code? Enter to join lobby"}
              </p>
            </div>
          </div>
          <span className="text-[9px] font-mono font-bold bg-amber-500 text-white px-2 py-0.5 rounded-full">
            {t("playerModeBadge") || "Player Mode"}
          </span>
        </div>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <label className="text-[10.5px] font-bold text-[#1E293B] uppercase tracking-wider">
              {t("enterRoomCodeLabel") || "Enter 6-Digit Room Code:"}
            </label>
            <div className="relative">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="e.g. CHERRY-4092"
                maxLength={15}
                className="w-full text-center font-mono font-black text-base sm:text-lg tracking-widest px-4 py-3 rounded-2xl border-2 border-[#EFF1F5] bg-[#F6F7FB] text-[#1E293B] focus:bg-white focus:outline-none focus:border-[#796AEF] transition-all uppercase placeholder:text-[#4A4E5A]/40 placeholder:text-xs placeholder:font-sans placeholder:tracking-normal"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onJoinRoom}
            disabled={isJoining}
            className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white py-3 px-4 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer active:scale-[0.99] disabled:opacity-50"
          >
            {isJoining ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                {t("connectingToLobby") || "Connecting to Lobby..."}
              </span>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>{t("enterBattleLobbyBtn") || "Enter Battle Lobby"}</span>
              </>
            )}
          </button>

          {/* Quick Friend Tip */}
          <div className="bg-[#F6F7FB] rounded-2xl p-3 border border-[#EFF1F5] flex items-start gap-2.5 text-[10.5px] text-[#4A4E5A]">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="leading-snug">
              Ask your friend or study group host for the 6-digit code. Both will see questions at the exact same time.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats / Info Widget */}
      <div className="bg-gradient-to-r from-[#796AEF] via-[#6858E0] to-[#1E293B] text-white rounded-3xl p-4 border border-[#796AEF]/20 shadow-xs space-y-2 text-left">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1">
            <Trophy className="w-3.5 h-3.5" /> {t("battleArenaPerks") || "Battle Arena Perks"}
          </span>
          <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded-full text-indigo-100">
            Peer Review
          </span>
        </div>
        <ul className="text-[10.5px] text-indigo-100/90 space-y-1.5 list-disc list-inside">
          <li>Speed Bonus points for fastest correct responses.</li>
          <li>Group Blindspot Report: See which questions friends missed.</li>
          <li>Cherry Ma'am instant blackboard solution review.</li>
        </ul>
      </div>
    </div>
  );
};
