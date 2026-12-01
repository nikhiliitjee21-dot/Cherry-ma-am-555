import React from "react";
import { Sparkles, ArrowRight, BookOpen, GraduationCap, FlaskConical, ShieldCheck, Zap } from "lucide-react";
import { provisionDirectTestStudentSession } from "../../utils/testStudentAuth";

export interface MobileSplashFooterProps {
  selectedGrade: string;
  selectedSubject: string;
  onStartLearning: (selectedGrade?: string, selectedSubject?: string) => void;
  onOpenClassroom: () => void;
  onOpenLab: () => void;
}

export const MobileSplashFooter: React.FC<MobileSplashFooterProps> = ({
  selectedGrade,
  selectedSubject,
  onStartLearning,
  onOpenClassroom,
  onOpenLab,
}) => {
  const handleTestStudentDirectEntry = () => {
    provisionDirectTestStudentSession("VIP Test Scholar");
    onStartLearning(selectedGrade, selectedSubject);
  };

  return (
    <footer className="space-y-2 pt-2 shrink-0">
      {/* PRIMARY BIG CTA BUTTON */}
      <button
        id="splash-primary-start-btn"
        type="button"
        onClick={() => onStartLearning(selectedGrade, selectedSubject)}
        className="w-full bg-[#796AEF] hover:bg-[#6857ea] active:scale-[0.98] text-white py-3.5 px-5 rounded-2xl font-bold text-sm tracking-wide shadow-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-white" />
        <span>Start Learning Now • शुरू करें</span>
        <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
      </button>

      {/* Quick Sub-actions: Live Classroom / Virtual Lab / Battle Quiz */}
      <div className="grid grid-cols-3 gap-1.5">
        <button
          id="splash-quick-desk-btn"
          type="button"
          onClick={() => onStartLearning(selectedGrade, selectedSubject)}
          className="py-2 px-1 rounded-xl bg-white hover:bg-slate-50 border border-[#EFF1F5] text-[#1E293B] text-[10px] font-sans font-bold flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <BookOpen className="w-3 h-3 text-[#796AEF]" />
          <span className="truncate">Study Desk</span>
        </button>

        <button
          id="splash-quick-classroom-btn"
          type="button"
          onClick={onOpenClassroom}
          className="py-2 px-1 rounded-xl bg-white hover:bg-slate-50 border border-[#EFF1F5] text-[#1E293B] text-[10px] font-sans font-bold flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <GraduationCap className="w-3 h-3 text-[#796AEF]" />
          <span className="truncate">Live Class</span>
        </button>

        <button
          id="splash-quick-lab-btn"
          type="button"
          onClick={onOpenLab}
          className="py-2 px-1 rounded-xl bg-white hover:bg-slate-50 border border-[#EFF1F5] text-[#1E293B] text-[10px] font-sans font-bold flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer shadow-xs"
        >
          <FlaskConical className="w-3 h-3 text-[#796AEF]" />
          <span className="truncate">STEM Lab</span>
        </button>
      </div>

      {/* Direct Test Student Entry Bar for Testing without payment / permissions */}
      <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-indigo-50/80 border border-indigo-100/90 text-[10.5px]">
        <span className="font-medium text-slate-600 flex items-center gap-1">
          <Zap className="w-3 h-3 text-[#796AEF]" />
          Direct Testing? (No Payment Needed)
        </span>
        <button
          type="button"
          onClick={handleTestStudentDirectEntry}
          className="text-[#796AEF] hover:text-[#5e4ee3] font-bold underline font-sans cursor-pointer transition-colors"
        >
          Test Student Entry ⚡
        </button>
      </div>

      {/* Trust Footnote */}
      <div className="flex items-center justify-center gap-2 text-[9.5px] font-sans text-[#4A4E5A] pt-0.5">
        <span className="inline-flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-[#796AEF]" />
          Free & Open Socratic Learning
        </span>
        <span>•</span>
        <span>CBSE / NCERT / State Boards</span>
      </div>
    </footer>
  );
};
