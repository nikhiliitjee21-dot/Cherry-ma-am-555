/**
 * RepetitionSchedulerQueue.tsx
 * Spaced Review Queue with subject and urgency filters, mobile swipe deck/grid toggle,
 * retention meters, KaTeX formulas, and active recall action buttons.
 */
import React from "react";
import {
  RetentionComputedItem,
  RetentionEngineData,
  UrgencyLevel,
} from "./retentionTypes";
import { RetentionQueueFilterBar } from "./RetentionQueueFilterBar";
import { RetentionCardItem } from "./RetentionCardItem";

export interface RepetitionSchedulerQueueProps {
  isEnglish: boolean;
  retentionEngineData: RetentionEngineData;
  retentionViewMode: "carousel" | "list";
  setRetentionViewMode: (mode: "carousel" | "list") => void;
  retentionActiveSubject: string;
  setRetentionActiveSubject: (subject: string) => void;
  retentionFilterUrgency: UrgencyLevel;
  setRetentionFilterUrgency: (urgency: UrgencyLevel) => void;
  onOpenFlashcard: (item: RetentionComputedItem) => void;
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

export const RepetitionSchedulerQueue: React.FC<RepetitionSchedulerQueueProps> = ({
  isEnglish,
  retentionEngineData,
  retentionViewMode,
  setRetentionViewMode,
  retentionActiveSubject,
  setRetentionActiveSubject,
  retentionFilterUrgency,
  setRetentionFilterUrgency,
  onOpenFlashcard,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 text-left">
      <RetentionQueueFilterBar
        isEnglish={isEnglish}
        retentionEngineData={retentionEngineData}
        retentionViewMode={retentionViewMode}
        setRetentionViewMode={setRetentionViewMode}
        retentionActiveSubject={retentionActiveSubject}
        setRetentionActiveSubject={setRetentionActiveSubject}
        retentionFilterUrgency={retentionFilterUrgency}
        setRetentionFilterUrgency={setRetentionFilterUrgency}
      />

      {/* Repetition Queue Cards (Swipe Deck vs Grid) */}
      {retentionEngineData.items.length > 0 ? (
        <>
          {retentionViewMode === "carousel" && (
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 font-semibold px-1 pb-0.5">
              <span>
                {isEnglish
                  ? `← Swipe Repetition Cards (${retentionEngineData.items.length} topics) →`
                  : `← स्वाइप करें दोहराव कार्ड (${retentionEngineData.items.length} topics) →`}
              </span>
              <span>{isEnglish ? "Touch & Drag" : "टच व ड्रैग"}</span>
            </div>
          )}
          <div
            className={
              retentionViewMode === "carousel"
                ? "flex overflow-x-auto gap-3.5 pb-3 pt-0.5 snap-x snap-mandatory scrollbar-thin"
                : "grid grid-cols-1 md:grid-cols-2 gap-3.5"
            }
          >
            {retentionEngineData.items.map((item, idx) => (
              <RetentionCardItem
                key={`retention-${idx}-${item.id || idx}`}
                item={item}
                isEnglish={isEnglish}
                retentionViewMode={retentionViewMode}
                onOpenFlashcard={onOpenFlashcard}
                onDiscussWithCherry={onDiscussWithCherry}
                onEnterClassroom={onEnterClassroom}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="p-8 text-center bg-slate-50/90 rounded-2xl border border-dashed border-slate-200/80 space-y-2">
          <p className="text-xs text-slate-500 font-medium">
            {isEnglish ? "No review topics found for this filter." : "इस फ़िल्टर के लिए कोई रिवीज़न टॉपिक नहीं मिला।"}
          </p>
          <button
            type="button"
            onClick={() => {
              setRetentionActiveSubject("all");
              setRetentionFilterUrgency("all");
            }}
            className="text-[11px] font-mono font-bold text-[#796AEF] hover:underline cursor-pointer"
          >
            {isEnglish ? "Reset Filters" : "फ़िल्टर रीसेट करें"}
          </button>
        </div>
      )}
    </div>
  );
};
