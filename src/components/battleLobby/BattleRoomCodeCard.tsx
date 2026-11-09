import React from "react";
import { Sparkles, Copy, Check, Share2 } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { useLanguage } from "../../context/LanguageContext";

interface BattleRoomCodeCardProps {
  activeRoom: BattleRoomData;
  copied: boolean;
  onCopyCode: () => void;
  onShareWhatsApp: () => void;
}

export const BattleRoomCodeCard: React.FC<BattleRoomCodeCardProps> = ({
  activeRoom,
  copied,
  onCopyCode,
  onShareWhatsApp,
}) => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#796AEF]/10 border border-[#796AEF]/20 rounded-2xl p-3.5 text-center space-y-2">
      <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E293B]">
        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        <span>{t("enterRoomCodeLabel") || "Share 6-Digit Join Code with Friends"}</span>
      </div>

      <div className="flex items-center justify-center gap-2">
        <div className="bg-white border-2 border-[#796AEF] text-[#1E293B] font-mono font-black text-xl sm:text-2xl px-5 py-1.5 rounded-2xl tracking-widest shadow-xs">
          {activeRoom.code}
        </div>
        <button
          type="button"
          onClick={onCopyCode}
          className="p-2 bg-white hover:bg-[#796AEF]/15 border border-[#796AEF]/30 rounded-2xl text-[#1E293B] transition-all cursor-pointer shadow-2xs"
          title="Copy Code"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 pt-0.5">
        <button
          type="button"
          onClick={onShareWhatsApp}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-xl flex items-center gap-1.5 transition-all shadow-xs cursor-pointer active:scale-95"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>One-Tap WhatsApp Invite</span>
        </button>
      </div>
    </div>
  );
};
