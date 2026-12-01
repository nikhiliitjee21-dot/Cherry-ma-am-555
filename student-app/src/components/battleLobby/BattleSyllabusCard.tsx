import React from "react";
import { BookOpen } from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { useLanguage } from "../../context/LanguageContext";

interface BattleSyllabusCardProps {
  activeRoom: BattleRoomData;
}

export const BattleSyllabusCard: React.FC<BattleSyllabusCardProps> = ({ activeRoom }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-[#F6F7FB] border border-[#EFF1F5] rounded-2xl p-3 space-y-1 text-xs">
      <div className="flex items-center justify-between text-[#4A4E5A] font-bold uppercase text-[9.5px]">
        <span>{t("quizSyllabusBasis") || "Syllabus Covered:"}</span>
        <span>{activeRoom.subject} • {activeRoom.grade}</span>
      </div>
      <div className="font-bold text-[#1E293B] flex items-center gap-1.5">
        <BookOpen className="w-3.5 h-3.5 text-[#796AEF] shrink-0" />
        <span className="truncate">{activeRoom.chapterOrFileName}</span>
      </div>
      <div className="flex items-center gap-3 pt-0.5 text-[10px] font-mono text-[#4A4E5A]">
        <span>🎯 {activeRoom.numQuestions} {t("questionsCountLabel") || "Questions"}</span>
        <span>⏱️ {activeRoom.timePerQuestion}s</span>
        <span>👑 {activeRoom.hostName}</span>
      </div>
    </div>
  );
};
