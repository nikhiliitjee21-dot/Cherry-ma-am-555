/**
 * BattleLeaderboard.tsx
 * Real-time Firestore leaderboard component for active battle room participants.
 */
import React from "react";
import { Trophy, Medal, Crown, Zap, Users, Loader2, Sparkles } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { useBattleLeaderboard } from "./useBattleLeaderboard";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleLeaderboardProps {
  roomId?: string;
  roomTitle?: string;
  availableRooms?: BattleRoomData[];
  className?: string;
}

export const BattleLeaderboard: React.FC<BattleLeaderboardProps> = ({
  roomId,
  roomTitle,
  availableRooms = [],
  className = "",
}) => {
  const { t } = useLanguage();
  const {
    selectedRoomId,
    setSelectedRoomId,
    currentRoom,
    rankedParticipants,
    isLoading,
    currentUserId,
    totalCount,
  } = useBattleLeaderboard({ roomId, availableRooms });

  const activeTitle = roomTitle || currentRoom?.title || "Battle Arena";

  return (
    <div className={`bg-white rounded-3xl border border-slate-200/80 p-4 sm:p-5 shadow-xs space-y-4 text-left ${className}`}>
      {/* Header with Title & Room Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 flex items-center justify-center shrink-0">
            <Trophy className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-wide">
                {t("liveBattleLeaderboard") || "Live Battle Leaderboard"}
              </h4>
              <span className="flex items-center gap-1 bg-[#796AEF]/10 border border-[#796AEF]/25 text-[#796AEF] text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-pulse" />
                {t("realTimeBadge") || "Real-Time"}
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium truncate max-w-[240px] sm:max-w-xs">
              Room: <span className="text-[#796AEF] font-bold">{activeTitle}</span>
            </p>
          </div>
        </div>

        {/* Room Switcher (if multiple rooms provided) */}
        {availableRooms.length > 1 && (
          <div className="flex items-center gap-1.5">
            <label htmlFor="battle-room-select" className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
              {t("switchRoom") || "Switch Room:"}
            </label>
            <select
              id="battle-room-select"
              value={selectedRoomId}
              onChange={(e) => setSelectedRoomId(e.target.value)}
              className="text-[11px] font-bold bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl px-2.5 py-1 text-slate-800 focus:outline-none focus:border-[#796AEF] transition-all cursor-pointer"
            >
              {availableRooms.map((r) => {
                const rid = r.roomId || r.id || "";
                return (
                  <option key={rid} value={rid}>
                    {r.code ? `[${r.code}] ` : ""}{r.title}
                  </option>
                );
              })}
            </select>
          </div>
        )}
      </div>

      {/* Body / Participant List */}
      {isLoading ? (
        <div className="py-8 flex flex-col items-center justify-center gap-2 text-slate-400">
          <Loader2 className="w-6 h-6 animate-spin text-[#796AEF]" />
          <span className="text-xs font-semibold">{t("syncingStandings") || "Syncing live standings..."}</span>
        </div>
      ) : totalCount === 0 ? (
        <div className="py-7 text-center bg-slate-50 rounded-2xl border border-slate-100 px-4 space-y-1.5">
          <Users className="w-7 h-7 text-slate-400 mx-auto" />
          <p className="text-xs font-bold text-slate-800">{t("noParticipantsYet") || "No participants yet"}</p>
          <p className="text-[10px] text-slate-500">
            {t("inviteFriendsDesc") || "Invite friends with your Room Code to begin competing live on the leaderboard!"}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {rankedParticipants.map((p, idx) => {
            const rank = idx + 1;
            const isMe = currentUserId ? p.uid === currentUserId : p.name.includes("You");
            const isTop3 = rank <= 3;

            return (
              <div
                key={p.uid || `participant_${idx}`}
                className={`flex items-center justify-between p-2.5 sm:p-3 rounded-2xl border transition-all text-left ${
                  isMe
                    ? "bg-[#796AEF]/10 border-[#796AEF]/30 shadow-xs"
                    : isTop3
                    ? "bg-white hover:bg-slate-50/80 border-slate-200"
                    : "bg-slate-50/60 hover:bg-white border-slate-100"
                }`}
              >
                {/* Left: Rank Badge + Avatar + Name */}
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                      rank === 1
                        ? "bg-amber-100 text-amber-700 border border-amber-300 shadow-2xs"
                        : rank === 2
                        ? "bg-slate-200 text-slate-700 border border-slate-300"
                        : rank === 3
                        ? "bg-orange-100 text-orange-700 border border-orange-300"
                        : "bg-slate-100 text-slate-500 font-mono text-[10px]"
                    }`}
                  >
                    {rank === 1 ? (
                      <Crown className="w-4 h-4 text-amber-600 fill-amber-500" />
                    ) : rank === 2 ? (
                      <Medal className="w-3.5 h-3.5 text-slate-600" />
                    ) : rank === 3 ? (
                      <Medal className="w-3.5 h-3.5 text-orange-600" />
                    ) : (
                      `#${rank}`
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900 truncate">
                        {p.name || `Scholar ${rank}`}
                      </span>
                      {isMe && (
                        <span className="text-[9px] font-black bg-[#796AEF] text-white px-1.5 py-0.2 rounded-md">
                          YOU
                        </span>
                      )}
                      {p.isHost && (
                        <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-1 rounded">
                          Host
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                      <span>{p.accuracy !== undefined ? `${p.accuracy}% Acc` : "In Progress"}</span>
                      {p.speedBonusTotal ? (
                        <span className="text-amber-600 flex items-center gap-0.5 font-bold">
                          <Zap className="w-2.5 h-2.5 fill-amber-500" />
                          +{p.speedBonusTotal}
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Right: Score Value */}
                <div className="text-right shrink-0">
                  <div className="text-sm font-black text-[#796AEF] flex items-center justify-end gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500 fill-amber-400" />
                    <span>{p.score || 0}</span>
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase font-semibold">
                    points
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BattleLeaderboard;
