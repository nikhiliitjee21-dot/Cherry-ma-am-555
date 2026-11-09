import React from "react";
import { Calendar, Loader2, Swords, Clock, Users, Share2, Copy, ArrowRight } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { formatBattleScheduledTime } from "../../utils/battleTimeFormatter";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleUpcomingRoomsListProps {
  roomsList: BattleRoomData[];
  isLoadingRooms: boolean;
  onWhatsAppShare: (room: BattleRoomData) => void;
  onShareCode: (room: BattleRoomData) => void;
  onEnterLobby?: (room: BattleRoomData) => void;
  onToast: (text: string, type: "success" | "info" | "error") => void;
}

export const BattleUpcomingRoomsList: React.FC<BattleUpcomingRoomsListProps> = ({
  roomsList,
  isLoadingRooms,
  onWhatsAppShare,
  onShareCode,
  onEnterLobby,
  onToast,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#FFFFFF] rounded-3xl border border-[#EFF1F5] p-4 sm:p-5 shadow-xs space-y-3.5 text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#796AEF]" />
          <h4 className="text-xs sm:text-sm font-black text-[#1E293B] uppercase tracking-wide">
            {t("upcomingActiveRooms") || "Upcoming & Active Battle Rooms"} ({roomsList.length})
          </h4>
        </div>
        <span className="text-[9.5px] font-mono text-[#4A4E5A]">
          Realtime Room List
        </span>
      </div>

      {isLoadingRooms ? (
        <div className="py-8 flex flex-col items-center justify-center gap-2 text-[#4A4E5A]">
          <Loader2 className="w-6 h-6 animate-spin text-[#796AEF]" />
          <span className="text-xs font-semibold">Loading battle rooms...</span>
        </div>
      ) : roomsList.length === 0 ? (
        <div className="py-8 text-center bg-[#F6F7FB] rounded-2xl border border-[#EFF1F5]">
          <Swords className="w-8 h-8 text-[#4A4E5A]/40 mx-auto mb-2" />
          <p className="text-xs font-bold text-[#1E293B]">{t("noActiveRooms") || "No active battle rooms yet"}</p>
          <p className="text-[10px] text-[#4A4E5A]">{t("noActiveRoomsDesc") || "Be the first to create one and invite friends!"}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {roomsList.map((room) => (
            <div
              key={room.id}
              className="bg-[#F6F7FB] hover:bg-white border border-[#EFF1F5] rounded-2xl p-3.5 transition-all flex flex-col justify-between gap-2.5 group text-left shadow-2xs"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[9px] font-mono font-black bg-[#796AEF] text-white px-2 py-0.5 rounded-md">
                    CODE: {room.code}
                  </span>
                  <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-[#4A4E5A] font-bold">
                    <Clock className="w-3 h-3 text-[#796AEF]" />
                    <span>{formatBattleScheduledTime(room)}</span>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-bold text-[#1E293B] group-hover:text-[#796AEF] transition-colors line-clamp-1">
                    {room.title}
                  </h5>
                  <p className="text-[10px] text-[#4A4E5A] truncate">
                    📖 {room.chapterOrFileName}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-[9.5px] text-[#4A4E5A] font-medium">
                  <span className="bg-white px-2 py-0.5 rounded-md border border-[#EFF1F5]">
                    {room.numQuestions} Questions ({room.timePerQuestion}s/Q)
                  </span>
                  <span className="bg-white px-2 py-0.5 rounded-md border border-[#EFF1F5] flex items-center gap-1 text-emerald-700 font-bold">
                    <Users className="w-3 h-3 text-emerald-600" />
                    {room.participantsCount || 1} Joined
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EFF1F5]">
                <div className="text-[9.5px] text-[#4A4E5A] font-medium">
                  Host: <strong className="text-[#1E293B]">{room.hostName}</strong>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onWhatsAppShare(room)}
                    className="p-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 transition-all cursor-pointer"
                    title="Share on WhatsApp"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onShareCode(room)}
                    className="p-1.5 rounded-xl bg-white border border-[#EFF1F5] text-[#4A4E5A] hover:text-[#796AEF] hover:border-[#796AEF] transition-all cursor-pointer"
                    title="Copy Invite Code & Text"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (onEnterLobby) onEnterLobby(room);
                      onToast(`Entering Lobby for ${room.title}... 🚀`, "info");
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#796AEF] hover:bg-[#6858E0] text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span>View Lobby</span>
                    <ArrowRight className="w-3 h-3 text-amber-300" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
