/**
 * QuizActiveQuestionView.tsx
 * Active Question Interface: Race Track, 7-Layer Metadata Telemetry,
 * Confidence Meter (Sure vs Guess), Numerical Input & MCQ Options, Voice Quiz CTA.
 */
import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Crown,
  Zap,
  Flame,
  Clock,
  ArrowRight,
  Volume2,
  Gauge,
  Sparkles,
  AlertTriangle,
  Link2,
  Calculator,
  RotateCcw
} from "lucide-react";
import { BattleRoomData } from "../../services/battleRoomService";
import { QuizQuestion, RankedBattleParticipant } from "./quizTypes";
import { QuizTaskContext } from "./QuizResultView";
import { auth } from "../../lib/firebase";

interface QuizActiveQuestionViewProps {
  activeBattleRoom: BattleRoomData | null;
  rankedBattleParticipants: RankedBattleParticipant[];
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  scorePopup: {
    points: number;
    speedBonus: number;
    streakBonus: number;
    streak: number;
  } | null;
  timePerQuestion: number;
  timeLeft: number;
  currentQuestion: QuizQuestion;
  selectedOption: number | null;
  handleSelectOption: (idx: number) => void;
  handleManualNext: () => void;
  handleVoiceQuizRequest: () => void;
  confidence?: "sure" | "guess";
  setConfidence?: (c: "sure" | "guess") => void;
  numericalAnswer?: string;
  setNumericalAnswer?: (val: string) => void;
  activeTaskContext?: QuizTaskContext | null;
}

export const QuizActiveQuestionView: React.FC<QuizActiveQuestionViewProps> = ({
  activeBattleRoom,
  rankedBattleParticipants,
  questions,
  currentQuestionIndex,
  scorePopup,
  timePerQuestion,
  timeLeft,
  currentQuestion,
  selectedOption,
  handleSelectOption,
  handleManualNext,
  handleVoiceQuizRequest,
  confidence = "sure",
  setConfidence,
  numericalAnswer = "",
  setNumericalAnswer,
  activeTaskContext,
}) => {
  const idealTime =
    currentQuestion.idealTimeSeconds ||
    currentQuestion.metadata?.idealTimeSeconds ||
    (currentQuestion.difficulty === "Hard" ? 90 : 60);

  const trapTag =
    currentQuestion.trapTag || currentQuestion.metadata?.trapTag;

  const linkages =
    currentQuestion.interChapterLinkage ||
    currentQuestion.metadata?.interChapterLinkage ||
    [];

  const isNumerical = currentQuestion.questionType === "numerical";

  const isTrapBreaker = Boolean(activeTaskContext?.trapTag || trapTag);
  const activeTrapLabel = (activeTaskContext?.trapTag || trapTag)?.replace(/_/g, " ");
  const isStudyPlanDrill = Boolean(activeTaskContext?.taskTitle || activeTaskContext?.topic);
  const activeDrillLabel = activeTaskContext?.taskTitle || activeTaskContext?.topic;
  const isGoalActive = isTrapBreaker || isStudyPlanDrill;

  const isNextDisabled = isNumerical
    ? !numericalAnswer.trim()
    : selectedOption === null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-3.5 py-1 text-left select-none"
    >
      {/* 1. BATTLE ARENA REAL-TIME RACE TRACK (Multiplayer only) */}
      {activeBattleRoom && (
        <div className="bg-gradient-to-r from-[#1E293B] via-[#0F172A] to-[#1E293B] p-3 rounded-2xl border border-slate-700/80 shadow-md text-white space-y-2 relative overflow-hidden">
          <div className="flex items-center justify-between text-[11px] font-mono">
            <span className="text-amber-400 font-bold flex items-center gap-1.5 uppercase tracking-wider">
              <span>🏎️ LIVE SPRINT RACE</span>
              <span className="text-slate-400 font-normal">({activeBattleRoom.title})</span>
            </span>
            <span className="text-slate-400 font-bold">
              Q{currentQuestionIndex + 1}/{questions.length}
            </span>
          </div>

          <div className="relative h-11 bg-slate-800/80 rounded-xl border border-slate-700/60 overflow-hidden px-3 flex items-center">
            <div className="absolute right-1 top-1/2 -translate-y-1/2 w-4 h-7 bg-amber-400/20 border-r-2 border-dashed border-amber-400/80 flex items-center justify-center text-[10px]">
              🏁
            </div>

            {rankedBattleParticipants.map((p, idx) => {
              const rawProgress = ((p.currentQuestionIndex || 0) / (questions.length || 1)) * 88;
              const progressPct = Math.min(88, Math.max(3, rawProgress));
              const isMe = p.isUser || p.uid === (auth.currentUser?.uid || "my_uid");

              return (
                <motion.div
                  key={p.uid || idx}
                  initial={false}
                  animate={{ left: `${progressPct}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center group cursor-pointer z-10"
                >
                  <div
                    className={`relative flex items-center justify-center w-7 h-7 rounded-full text-xs shadow-md border-2 transition-transform hover:scale-125 ${
                      isMe
                        ? "border-[#796AEF] bg-[#1E293B] ring-2 ring-[#796AEF]/60 scale-110"
                        : "border-slate-400 bg-slate-800"
                    }`}
                  >
                    <span>{p.avatar || (isMe ? "🧑" : "🎓")}</span>
                    {idx === 0 && (
                      <Crown className="w-3 h-3 text-amber-400 fill-amber-400 absolute -top-2.5 -right-1 animate-bounce" />
                    )}
                  </div>
                  <div className="bg-[#0F172A]/90 text-slate-200 border border-slate-700 text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded absolute -bottom-4 whitespace-nowrap shadow-sm">
                    {isMe ? "You" : p.name.split(" ")[0]} • {p.score || 0}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 2. SPEED BONUS POPUP FEEDBACK */}
      <AnimatePresence>
        {scorePopup && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="bg-gradient-to-r from-[#796AEF] to-[#6858E0] text-white px-3 py-1.5 rounded-xl shadow-md flex items-center justify-between text-[11px] font-mono font-black"
          >
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-300 fill-amber-300 animate-bounce" />
              <span>
                +{scorePopup.points} PTS! (100 Base{" "}
                {scorePopup.speedBonus > 0 ? `+ ⚡${scorePopup.speedBonus} Speed Bonus` : ""})
              </span>
            </div>
            {scorePopup.streakBonus > 0 && (
              <span className="text-amber-300 flex items-center gap-1 bg-black/30 px-2 py-0.5 rounded-full text-[10px]">
                <Flame className="w-3 h-3 fill-amber-300" />
                +{scorePopup.streakBonus} Streak Bonus
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2.8 ACTIVE GOAL TOP-BAR BADGE / CHIP (Subtle & Stylish) */}
      {isGoalActive && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className={`px-3 py-1.5 rounded-xl border flex items-center justify-between gap-2 shadow-2xs select-none transition-all ${
            isTrapBreaker
              ? "bg-purple-50/90 border-purple-200/90 text-purple-950"
              : "bg-emerald-50/90 border-emerald-200/90 text-emerald-950"
          }`}
        >
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span
              className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${
                isTrapBreaker ? "bg-purple-500" : "bg-emerald-500"
              }`}
            />
            <div className="flex items-center gap-1.5 min-w-0 text-[11px] sm:text-xs">
              <span className="shrink-0">{isTrapBreaker ? "🎯" : "📅"}</span>
              <span className="font-bold opacity-75 shrink-0">
                {isTrapBreaker ? "Targeted Trap-Breaker:" : "Today's Study Plan Drill:"}
              </span>
              <span className="font-black truncate">
                {isTrapBreaker ? activeTrapLabel : activeDrillLabel}
              </span>
            </div>
          </div>
          <span
            className={`text-[9.5px] font-mono font-bold px-1.5 py-0.5 rounded-md border shrink-0 ${
              isTrapBreaker
                ? "bg-purple-100/80 text-purple-700 border-purple-200"
                : "bg-emerald-100/80 text-emerald-700 border-emerald-200"
            }`}
          >
            AI Sync
          </span>
        </motion.div>
      )}

      {/* 3. Header Info Banner with Timer & Ideal Time */}
      <div className="bg-white border border-slate-200/80 p-3 rounded-2xl shadow-xs flex items-center justify-between gap-2">
        <div className="space-y-1 min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
              Q{currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-[#796AEF] border border-indigo-100/80">
              ⏱️ Ideal: {idealTime}s
            </span>
          </div>
          <h6 className="text-[11px] sm:text-[12px] font-mono font-bold uppercase tracking-wider text-slate-800 truncate">
            {currentQuestion.cognitiveCategory || currentQuestion.cognitiveSkill || "CONCEPT TEST"}
          </h6>
        </div>

        {/* Countdown Ticking Timer */}
        <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-200/80 shrink-0 min-h-[38px]">
          <Clock
            className={`w-3.5 h-3.5 text-[#796AEF] shrink-0 ${
              timePerQuestion > 0 && timeLeft <= 5 ? "animate-spin text-rose-500" : ""
            }`}
          />
          <span
            className={`text-[12.5px] sm:text-[13px] font-black font-mono tracking-tight ${
              timePerQuestion === 0
                ? "text-emerald-700"
                : timeLeft <= 5
                ? "text-rose-600 animate-pulse"
                : "text-slate-800"
            }`}
          >
            {timePerQuestion === 0 ? "Untimed 🧘" : `${timeLeft}s`}
          </span>
        </div>
      </div>

      {/* Timer visual progress bar */}
      {timePerQuestion > 0 && (
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "100%" }}
            animate={{
              width: `${Math.min(
                100,
                Math.max(0, (timeLeft / (timePerQuestion || 1)) * 100)
              )}%`,
            }}
            transition={{ duration: 1, ease: "linear" }}
            className={`h-full rounded-full transition-colors ${
              timeLeft <= 5 ? "bg-rose-500 animate-pulse" : "bg-[#796AEF]"
            }`}
          />
        </div>
      )}

      {/* 4. Question Details Card with Trap & Linkage Tags */}
      <div className="bg-white border border-slate-200/80 p-3.5 sm:p-4 rounded-2xl shadow-xs space-y-2.5">
        <h5 className="text-[14px] sm:text-[15px] font-bold text-slate-900 leading-relaxed tracking-normal break-words select-text">
          {currentQuestion.question}
        </h5>

        <div className="flex items-center flex-wrap gap-1.5 pt-0.5">
          {currentQuestion.conceptTested && (
            <span className="text-[10px] sm:text-[10.5px] font-mono font-semibold uppercase tracking-wide bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
              Concept: {currentQuestion.conceptTested}
            </span>
          )}

          <span
            className={`text-[10px] sm:text-[10.5px] font-mono font-semibold uppercase tracking-wide px-2 py-0.5 rounded-md ${
              currentQuestion.difficulty === "Easy"
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60"
                : currentQuestion.difficulty === "Hard"
                ? "bg-rose-50 text-rose-700 border border-rose-200/60"
                : "bg-amber-50 text-amber-700 border border-amber-200/60"
            }`}
          >
            {currentQuestion.difficulty || "Medium"}
          </span>

          {trapTag && (
            <span className="text-[10px] sm:text-[10.5px] font-mono font-medium px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/70 flex items-center gap-1">
              <AlertTriangle className="w-3 h-3 text-amber-600 shrink-0" />
              <span>Trap: {trapTag.replace(/_/g, " ")}</span>
            </span>
          )}

          {linkages.length > 0 && (
            <span className="text-[10px] sm:text-[10.5px] font-mono font-medium px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 border border-purple-200/60 flex items-center gap-1">
              <Link2 className="w-3 h-3 text-purple-500 shrink-0" />
              <span>Links: {linkages.join(", ")}</span>
            </span>
          )}
        </div>
      </div>

      {/* 5. CONFIDENCE METER (Sure vs Guess) */}
      <div className="flex items-center justify-between p-2.5 rounded-2xl bg-[#F6F7FB] border border-slate-200/80 gap-2">
        <div className="text-[11px] sm:text-xs font-bold text-slate-700 flex items-center gap-1.5 shrink-0">
          <Gauge className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>Confidence:</span>
        </div>
        <div className="flex items-center gap-1.5 flex-1 justify-end">
          <button
            type="button"
            onClick={() => setConfidence && setConfidence("sure")}
            className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 touch-manipulation ${
              confidence === "sure"
                ? "bg-emerald-600 text-white shadow-xs font-black ring-1 ring-emerald-200"
                : "bg-white text-slate-600 border border-slate-200/70 hover:text-slate-900"
            }`}
          >
            <span>🎯 Sure (पक्का)</span>
          </button>
          <button
            type="button"
            onClick={() => setConfidence && setConfidence("guess")}
            className={`min-h-[42px] px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 active:scale-95 touch-manipulation ${
              confidence === "guess"
                ? "bg-amber-500 text-white shadow-xs font-black ring-1 ring-amber-200"
                : "bg-white text-slate-600 border border-slate-200/70 hover:text-slate-900"
            }`}
          >
            <span>🎲 Guess (तुक्का)</span>
          </button>
        </div>
      </div>

      {/* 6. OPTIONS OR NUMERICAL VALUE INPUT */}
      {isNumerical ? (
        /* Numerical Input Interface */
        <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-xs space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span className="flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#796AEF]" />
              <span>Enter Numerical Value:</span>
            </span>
            <span className="text-[11px] text-slate-400 font-mono">Integer / Decimal</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              inputMode="decimal"
              value={numericalAnswer}
              onChange={(e) => setNumericalAnswer && setNumericalAnswer(e.target.value)}
              placeholder="e.g. 24.5 or -10"
              className="flex-1 min-h-[48px] px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-base font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/40"
            />
            {numericalAnswer && (
              <button
                type="button"
                onClick={() => setNumericalAnswer && setNumericalAnswer("")}
                className="min-h-[48px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-bold flex items-center gap-1.5 cursor-pointer active:scale-95"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear</span>
              </button>
            )}
          </div>
          <p className="text-[11px] text-slate-500 font-medium">
            💡 Type your calculated numeric answer. Within standard rounding margin (±2%) is considered correct.
          </p>
        </div>
      ) : (
        /* Standard 4 Options MCQ Interface */
        <div className="space-y-2">
          {currentQuestion.options.map((opt, oIdx) => {
            const isSelected = selectedOption === oIdx;
            const letter = String.fromCharCode(65 + oIdx);

            return (
              <button
                key={oIdx}
                type="button"
                onClick={() => handleSelectOption(oIdx)}
                className={`w-full min-h-[52px] p-3 sm:p-3.5 rounded-xl text-left transition-all duration-150 cursor-pointer active:scale-[0.99] flex items-center gap-3 border touch-manipulation ${
                  isSelected
                    ? "border-[#796AEF] bg-indigo-50/70 shadow-xs ring-1 ring-[#796AEF]/30"
                    : "border-slate-200/90 bg-white hover:bg-slate-50 text-slate-700"
                }`}
              >
                {/* Option Letter Badge */}
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                    isSelected
                      ? "bg-[#796AEF] text-white shadow-xs"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {letter}
                </div>

                {/* Option Text */}
                <span
                  className={`text-[13px] sm:text-[13.5px] leading-snug flex-1 break-words ${
                    isSelected ? "font-bold text-slate-900" : "font-medium text-slate-700"
                  }`}
                >
                  {opt}
                </span>

                {/* Selection Radio Dot Indicator */}
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    isSelected
                      ? "border-[#796AEF] bg-[#796AEF]"
                      : "border-slate-300 bg-transparent"
                  }`}
                >
                  {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 7. Navigation (Next / Finish) Button */}
      <div className="pt-1">
        <button
          type="button"
          onClick={handleManualNext}
          disabled={isNextDisabled}
          className={`w-full min-h-[50px] py-3.5 px-4 text-white text-xs sm:text-sm font-extrabold rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98] shadow-xs uppercase tracking-wider ${
            !isNextDisabled
              ? "bg-[#796AEF] hover:bg-[#6858E0]"
              : "bg-slate-200 cursor-not-allowed text-slate-400 opacity-60"
          }`}
        >
          <span>
            {currentQuestionIndex === questions.length - 1
              ? "FINISH & GENERATE EXPLANATIONS"
              : "NEXT QUESTION"}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 8. Cherry Ma'am Voice Quiz CTA */}
      <button
        type="button"
        onClick={handleVoiceQuizRequest}
        className="w-full min-h-[44px] py-2.5 px-3 bg-[#EEF2FF] hover:bg-indigo-100/70 border border-[#796AEF]/25 text-xs font-bold text-[#796AEF] rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
      >
        <Volume2 className="w-4 h-4 text-[#796AEF]" />
        <span>Ask Cherry Ma'am to voice-quiz about this topic! 🎙️</span>
      </button>
    </motion.div>
  );
};

export default QuizActiveQuestionView;
