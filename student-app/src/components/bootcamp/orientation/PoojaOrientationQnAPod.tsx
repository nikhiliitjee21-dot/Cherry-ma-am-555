/**
 * PoojaOrientationQnAPod.tsx
 * Ultra-Clean Interactive Doubt Q&A Pod for Bootcamp Orientation.
 * Built with UI Pro Max conversational flow and accessible touch standards.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Features:
 * - 5 One-Tap Common Doubt Chips addressing core student fears
 * - Studio-grade "Aoede" neural voice response from Pooja Ma'am (same as Cherry Ma'am)
 * - Auto-preloaded FAQ audio for instant 0ms playback
 * - Visual loading feedback and live speaking wave animation
 * - Reassuring Socratic advice so students never feel intimidated
 */
import React, { useState, useEffect } from "react";
import {
  HelpCircle,
  Volume2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Loader2,
} from "lucide-react";
import {
  TEACHER_ORIENTATION_FAQS,
  TeacherFAQ,
  POOJA_MAAM_PROFILE,
} from "../../../data/bootcampTeacherManifesto";
import { preloadFaqAnswers } from "../../../services/poojaNeuralVoiceService";

interface PoojaOrientationQnAPodProps {
  onSpeakAnswer: (text: string, onEnd?: () => void) => void;
  isSpeaking: boolean;
  isLoadingAudio?: boolean;
}

export const PoojaOrientationQnAPod: React.FC<PoojaOrientationQnAPodProps> = ({
  onSpeakAnswer,
  isSpeaking,
  isLoadingAudio = false,
}) => {
  const [selectedFaqId, setSelectedFaqId] = useState<string | null>(null);

  // Preload FAQs in background on mount for zero-latency audio answers
  useEffect(() => {
    preloadFaqAnswers(TEACHER_ORIENTATION_FAQS);
  }, []);

  const handleSelectFaq = (faq: TeacherFAQ) => {
    if (selectedFaqId === faq.id) {
      // Toggle close
      setSelectedFaqId(null);
    } else {
      setSelectedFaqId(faq.id);
      onSpeakAnswer(faq.spokenAnswer);
    }
  };

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-2xs space-y-3 text-left">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-2xs text-xs font-black">
            💬
          </span>
          <div className="min-w-0">
            <h4 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight leading-none">
              Have Questions? Ask Pooja Ma'am
            </h4>
            <span className="text-[10.5px] font-medium text-slate-500 block mt-0.5">
              Tap any doubt to hear Pooja Ma'am's studio voice
            </span>
          </div>
        </div>

        <span className="text-[10px] font-black text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full shrink-0">
          5 FAQs
        </span>
      </div>

      {/* FAQ Chips List */}
      <div className="space-y-1.5">
        {TEACHER_ORIENTATION_FAQS.map((faq) => {
          const isSelected = selectedFaqId === faq.id;

          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-all overflow-hidden ${
                isSelected
                  ? "border-[#796AEF] bg-purple-50/70 shadow-2xs"
                  : "border-slate-200/80 bg-slate-50/60 hover:bg-slate-100/70"
              }`}
            >
              {/* Question Row (Min 44px touch target) */}
              <button
                type="button"
                onClick={() => handleSelectFaq(faq)}
                className="w-full px-3 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer min-h-[44px]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md border shrink-0 ${
                      isSelected
                        ? "bg-[#796AEF] text-white border-[#796AEF]"
                        : "bg-white text-slate-600 border-slate-200"
                    }`}
                  >
                    {faq.tag}
                  </span>
                  <span
                    className={`text-xs font-bold leading-snug line-clamp-1 sm:line-clamp-none ${
                      isSelected ? "text-slate-950 font-black" : "text-slate-800"
                    }`}
                  >
                    {faq.question}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  {isSelected && isLoadingAudio && (
                    <Loader2 className="w-3.5 h-3.5 text-[#796AEF] animate-spin" />
                  )}
                  {isSelected && isSpeaking && !isLoadingAudio && (
                    <Volume2 className="w-3.5 h-3.5 text-[#796AEF] animate-pulse" />
                  )}
                  {isSelected ? (
                    <ChevronUp className="w-4 h-4 text-[#796AEF]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Expanded Answer Bubble */}
              {isSelected && (
                <div className="px-3 pb-3 pt-1 border-t border-purple-200/60 space-y-2 animate-fade-in text-left">
                  <div className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-purple-200/80 shadow-2xs">
                    <span className="text-base shrink-0 mt-0.5">👩‍🏫</span>
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10.5px] font-black text-slate-900">
                          {POOJA_MAAM_PROFILE.name}
                        </span>
                        <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded-full border border-emerald-200">
                          Studio Voice · Verified
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                        {faq.shortAnswer}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500 font-bold px-1">
                    <span>
                      {isLoadingAudio
                        ? "⏳ Loading studio voice..."
                        : isSpeaking
                        ? "🎙️ Pooja Ma'am is answering in Aoede voice"
                        : "✨ Tap below to re-listen"}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSpeakAnswer(faq.spokenAnswer)}
                      className="text-[#5545D6] font-black hover:underline cursor-pointer flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Replay Answer</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PoojaOrientationQnAPod;
