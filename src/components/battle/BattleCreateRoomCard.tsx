import React, { RefObject } from "react";
import { 
  Plus, HelpCircle, Clock, Zap, 
  Calendar, Loader2, Swords, ArrowRight 
} from "lucide-react";
import { SyllabusSourceType, LaunchModeType } from "./battleTypes";
import { BattleSyllabusSourcePicker } from "./BattleSyllabusSourcePicker";
import { useLanguage } from "../../context/LanguageContext";

export interface BattleCreateRoomCardProps {
  roomTitle: string;
  setRoomTitle: (title: string) => void;
  syllabusSourceType: SyllabusSourceType;
  setSyllabusSourceType: (type: SyllabusSourceType) => void;
  uploadedFile: File | null;
  setUploadedFile: (file: File | null) => void;
  selectedChapter: string;
  setSelectedChapter: (chapter: string) => void;
  numQuestions: number;
  setNumQuestions: (num: number) => void;
  timePerQuestion: number;
  setTimePerQuestion: (time: number) => void;
  launchMode: LaunchModeType;
  setLaunchMode: (mode: LaunchModeType) => void;
  scheduleDateTime: string;
  setScheduleDateTime: (dateTime: string) => void;
  isCreating: boolean;
  creationStep: string;
  isDragging: boolean;
  fileInputRef: RefObject<HTMLInputElement | null>;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onCreateRoom: () => void;
}

export const BattleCreateRoomCard: React.FC<BattleCreateRoomCardProps> = ({
  roomTitle,
  setRoomTitle,
  syllabusSourceType,
  setSyllabusSourceType,
  uploadedFile,
  setUploadedFile,
  selectedChapter,
  setSelectedChapter,
  numQuestions,
  setNumQuestions,
  timePerQuestion,
  setTimePerQuestion,
  launchMode,
  setLaunchMode,
  scheduleDateTime,
  setScheduleDateTime,
  isCreating,
  creationStep,
  isDragging,
  fileInputRef,
  onDragOver,
  onDragLeave,
  onDrop,
  onFileChange,
  onCreateRoom,
}) => {
  const { t } = useLanguage();

  return (
    <div className="lg:col-span-7 bg-[#FFFFFF] rounded-3xl border border-[#EFF1F5] p-4 sm:p-5 shadow-xs space-y-4 text-left">
      <div className="flex items-center justify-between border-b border-[#EFF1F5] pb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-2xl bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20">
            <Plus className="w-4 h-4 font-black" />
          </div>
          <div>
            <h4 className="text-xs sm:text-sm font-black text-[#1E293B] uppercase tracking-wide">
              1. {t("createBattleRoom") || "Create Battle Room"}
            </h4>
            <p className="text-[10px] text-[#4A4E5A] font-medium">
              {t("createRoomDesc") || "Host a quiz room & invite your friends via code"}
            </p>
          </div>
        </div>
        <span className="text-[9px] font-mono font-bold bg-[#796AEF] text-white px-2 py-0.5 rounded-full">
          {t("hostModeBadge") || "Host Mode"}
        </span>
      </div>

      <div className="space-y-3.5 text-left text-xs">
        {/* 1. Room Title */}
        <div className="space-y-1">
          <label className="text-[10.5px] font-bold text-[#1E293B] uppercase tracking-wider flex items-center gap-1">
            <span>{t("roomTitleLabel") || "Room Title / Exam Name"}</span>
          </label>
          <input
            type="text"
            value={roomTitle}
            onChange={(e) => setRoomTitle(e.target.value)}
            placeholder="e.g. Science Ch-4 Battle, Sunday Math Showdown"
            className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-[#EFF1F5] bg-[#F6F7FB] focus:bg-white focus:outline-none focus:border-[#796AEF] transition-all text-[#1E293B]"
          />
        </div>

        {/* 2. Syllabus Source Selector */}
        <BattleSyllabusSourcePicker
          syllabusSourceType={syllabusSourceType}
          setSyllabusSourceType={setSyllabusSourceType}
          uploadedFile={uploadedFile}
          setUploadedFile={setUploadedFile}
          selectedChapter={selectedChapter}
          setSelectedChapter={setSelectedChapter}
          isDragging={isDragging}
          fileInputRef={fileInputRef}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onFileChange={onFileChange}
        />

        {/* 3. Settings: Question Count & Timer */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#4A4E5A] uppercase tracking-wider flex items-center gap-1">
              <HelpCircle className="w-3 h-3 text-[#796AEF]" />
              <span>{t("questionsCountLabel") || "Questions"}</span>
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[5, 10, 15].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setNumQuestions(q)}
                  className={`py-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                    numQuestions === q
                      ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs"
                      : "bg-[#F6F7FB] border-[#EFF1F5] text-[#4A4E5A] hover:bg-white"
                  }`}
                >
                  {q} Qs
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-[#4A4E5A] uppercase tracking-wider flex items-center gap-1">
              <Clock className="w-3 h-3 text-[#796AEF]" />
              <span>{t("timePerQuestionLabel") || "Time / Question"}</span>
            </label>
            <div className="grid grid-cols-3 gap-1">
              {[20, 30, 45].map((tVal) => (
                <button
                  key={tVal}
                  type="button"
                  onClick={() => setTimePerQuestion(tVal)}
                  className={`py-1.5 rounded-xl text-[10px] font-bold border transition-all cursor-pointer ${
                    timePerQuestion === tVal
                      ? "bg-[#796AEF] text-white border-[#796AEF] shadow-2xs"
                      : "bg-[#F6F7FB] border-[#EFF1F5] text-[#4A4E5A] hover:bg-white"
                  }`}
                >
                  {tVal}s
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Launch Timing Mode */}
        <div className="space-y-2 pt-1 border-t border-[#EFF1F5]">
          <label className="text-[10px] font-bold text-[#4A4E5A] uppercase tracking-wider">
            {t("scheduleAndTiming") || "Schedule & Match Timing:"}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setLaunchMode("instant")}
              className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                launchMode === "instant"
                  ? "border-[#796AEF] bg-[#796AEF]/10 text-[#1E293B] font-bold shadow-2xs"
                  : "border-[#EFF1F5] bg-[#F6F7FB] text-[#4A4E5A] hover:bg-white"
              }`}
            >
              <Zap className="w-4 h-4 text-amber-500 shrink-0" />
              <div>
                <div className="text-[10.5px] font-bold">⚡ {t("playInstantly") || "Play Instantly"}</div>
                <div className="text-[9px] text-[#4A4E5A]">{t("lobbyOpensNow") || "Lobby opens now"}</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setLaunchMode("scheduled")}
              className={`p-2.5 rounded-2xl border text-left flex items-center gap-2 transition-all cursor-pointer ${
                launchMode === "scheduled"
                  ? "border-[#796AEF] bg-[#796AEF]/10 text-[#1E293B] font-bold shadow-2xs"
                  : "border-[#EFF1F5] bg-[#F6F7FB] text-[#4A4E5A] hover:bg-white"
              }`}
            >
              <Calendar className="w-4 h-4 text-[#796AEF] shrink-0" />
              <div>
                <div className="text-[10.5px] font-bold">⏰ {t("scheduleLater") || "Schedule Later"}</div>
                <div className="text-[9px] text-[#4A4E5A]">{t("setSpecificTime") || "Set specific time"}</div>
              </div>
            </button>
          </div>

          {launchMode === "scheduled" && (
            <div className="pt-1">
              <input
                type="datetime-local"
                value={scheduleDateTime}
                onChange={(e) => setScheduleDateTime(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-[#EFF1F5] bg-[#F6F7FB] text-[#1E293B] focus:outline-none focus:border-[#796AEF]"
              />
            </div>
          )}
        </div>

        {/* Creation Progress / Feedback */}
        {isCreating && (
          <div className="bg-[#796AEF]/10 border border-[#796AEF]/20 rounded-2xl p-3 flex items-center gap-3 animate-pulse">
            <Loader2 className="w-5 h-5 text-[#796AEF] animate-spin shrink-0" />
            <div className="text-left text-[11px] font-bold text-[#1E293B]">
              {creationStep || "Analyzing syllabus & building battle room..."}
            </div>
          </div>
        )}

        {/* Submit Action */}
        <button
          type="button"
          onClick={onCreateRoom}
          disabled={isCreating}
          className="w-full bg-[#796AEF] hover:bg-[#6858E0] text-white py-3 px-4 rounded-2xl font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer active:scale-[0.99] group mt-1 disabled:opacity-50"
        >
          {isCreating ? (
            <span>{t("generatingRoomBtn") || "Generating Room & MCQs..."}</span>
          ) : (
            <>
              <Swords className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
              <span>{t("generateRoomBtn") || "Generate Room & Invite Code"}</span>
              <ArrowRight className="w-4 h-4 text-amber-300 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
