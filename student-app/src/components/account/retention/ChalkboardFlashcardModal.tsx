/**
 * ChalkboardFlashcardModal.tsx
 * Ultra-clean Interactive Flip Flashcard Modal with KaTeX equation rendering and digital blackboard action.
 */
import React from "react";
import { RotateCw, Sparkles, X, AlertTriangle } from "lucide-react";
import { renderKaTeXHtmlSafe } from "../../../utils/whiteboardPdfCompiler";
import { RetentionComputedItem } from "./retentionTypes";

interface ChalkboardFlashcardModalProps {
  selectedRetentionFlashcard: RetentionComputedItem;
  onClose: () => void;
  isEnglish: boolean;
  activeFlashcardFlipped: boolean;
  setActiveFlashcardFlipped: (flipped: boolean) => void;
  onDiscussWithCherry?: (topicDetails: {
    topic: string;
    question?: string;
    answer?: string;
    hint?: string;
    conceptTested?: string;
    subject?: string;
  }) => void;
  onEnterClassroom?: () => void;
}

export const ChalkboardFlashcardModal: React.FC<ChalkboardFlashcardModalProps> = ({
  selectedRetentionFlashcard,
  onClose,
  activeFlashcardFlipped,
  setActiveFlashcardFlipped,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-2.5 sm:p-5 animate-fade-in">
      <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl max-w-lg w-full flex flex-col shadow-2xl overflow-hidden text-left text-slate-900">
        {/* Modal Header */}
        <div className="px-4 sm:px-5 py-3.5 bg-white border-b border-slate-100 flex items-center justify-between shrink-0">
          <div className="space-y-1 min-w-0 pr-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 px-2 py-0.5 rounded-md">
                {selectedRetentionFlashcard.subject} • Flashcard
              </span>
              <span className="text-[10.5px] font-mono font-bold bg-slate-100 text-slate-700 border border-slate-200/70 px-2 py-0.5 rounded-md">
                Retention: {selectedRetentionFlashcard.currentRetention}%
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 truncate tracking-tight font-sans">
              {selectedRetentionFlashcard.topicName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-slate-100 active:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors flex items-center justify-center cursor-pointer shrink-0"
            title="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Flashcard Body */}
        <div className="p-4 sm:p-5 flex flex-col items-center justify-center text-center space-y-3">
          <div
            onClick={() => setActiveFlashcardFlipped(!activeFlashcardFlipped)}
            className="w-full bg-slate-50/80 border border-slate-200/80 hover:border-[#796AEF]/50 rounded-2xl p-4 sm:p-5 transition-all cursor-pointer shadow-xs space-y-3 relative group active:scale-[0.99]"
          >
            {/* Flip Indicator Pill */}
            <div className="text-[10px] font-mono text-[#796AEF] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 bg-[#796AEF]/10 py-1 px-3 rounded-full border border-[#796AEF]/20 mx-auto w-fit">
              <RotateCw className="w-3 h-3" />
              <span>
                {activeFlashcardFlipped
                  ? "Solution & Explanation (Tap to Flip)"
                  : "Question Prompt (Tap to Reveal Solution)"}
              </span>
            </div>

            {/* Front / Back Content */}
            {!activeFlashcardFlipped ? (
              <div className="py-4 space-y-2">
                <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                  {selectedRetentionFlashcard.flashcardPrompt}
                </p>
                <span className="text-[10.5px] text-slate-400 font-medium block">
                  Tap card to see the verified derivation &amp; answer
                </span>
              </div>
            ) : (
              <div className="space-y-3 animate-fade-in text-left py-1">
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  {selectedRetentionFlashcard.flashcardAnswer}
                </p>

                {/* Trap Warning if detected */}
                {selectedRetentionFlashcard.trapTag && (
                  <div className="p-2.5 bg-amber-50/80 rounded-xl border border-amber-200/70 text-left text-xs font-mono text-amber-800 space-y-1">
                    <span className="font-bold flex items-center gap-1.5 text-amber-900">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <span>Exam Trap: {selectedRetentionFlashcard.trapTag}</span>
                    </span>
                    {selectedRetentionFlashcard.distractorExplanation && (
                      <p className="text-[11px] text-amber-700 font-sans">
                        {selectedRetentionFlashcard.distractorExplanation}
                      </p>
                    )}
                  </div>
                )}

                {/* KaTeX formula preview */}
                {selectedRetentionFlashcard.formulaKatex && (
                  <div className="p-2.5 bg-white rounded-xl border border-slate-200/70 text-center font-mono text-slate-900 shadow-2xs overflow-x-auto">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: renderKaTeXHtmlSafe(
                          selectedRetentionFlashcard.formulaKatex,
                        ),
                      }}
                    />
                  </div>
                )}
              </div>
            )}

            <div className="text-[10px] font-mono text-slate-400 pt-1">
              ⚡ Active recall strengthens neural retention 3x faster
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200/80 transition-colors cursor-pointer active:scale-95"
          >
            Close
          </button>

          <button
            type="button"
            onClick={() => {
              const card = selectedRetentionFlashcard;
              onClose();
              if (onDiscussWithCherry) {
                const questionPrompt = card.flashcardPrompt;
                const trapNote = card.trapTag
                  ? ` (Watch out for the detected trap: "${card.trapTag}")`
                  : "";
                onDiscussWithCherry({
                  topic: card.topicName,
                  subject: card.subject,
                  conceptTested: card.topicName,
                  hint: card.flashcardAnswer,
                  question: `Cherry Ma'am, please explain "${card.topicName}" on the chalkboard with an intuitive step-by-step example.${trapNote} Context: "${questionPrompt}".`,
                });
              } else if (onEnterClassroom) {
                onEnterClassroom();
              }
            }}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#796AEF] hover:bg-[#6857DE] text-white text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-[0.98]"
          >
            <Sparkles className="w-3.5 h-3.5 text-white" />
            <span>Practice on Blackboard</span>
          </button>
        </div>
      </div>
    </div>
  );
};
