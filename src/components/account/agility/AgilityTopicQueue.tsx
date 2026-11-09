/**
 * AgilityTopicQueue.tsx
 * Topic speed agility queue with subject filters, quadrant pills, swipe deck/grid views, and shortcut triggers.
 */
import React from "react";
import { AgilityQuadrant, ClassifiedAgilityTopic, StaminaAnalyticsData } from "./agilityTypes";
import { AgilityQueueFilterBar } from "./AgilityQueueFilterBar";
import { AgilityTopicCard } from "./AgilityTopicCard";

export interface AgilityTopicQueueProps {
  isEnglish: boolean;
  staminaAnalyticsData: StaminaAnalyticsData;
  staminaViewMode: "carousel" | "list";
  setStaminaViewMode: (mode: "carousel" | "list") => void;
  staminaActiveSubject: string;
  setStaminaActiveSubject: (subject: string) => void;
  staminaQuadrantFilter: "all" | AgilityQuadrant;
  setStaminaQuadrantFilter: (filter: "all" | AgilityQuadrant) => void;
  onStartDrill: (item: ClassifiedAgilityTopic) => void;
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

export const AgilityTopicQueue: React.FC<AgilityTopicQueueProps> = ({
  isEnglish,
  staminaAnalyticsData,
  staminaViewMode,
  setStaminaViewMode,
  staminaActiveSubject,
  setStaminaActiveSubject,
  staminaQuadrantFilter,
  setStaminaQuadrantFilter,
  onStartDrill,
  onDiscussWithCherry,
  onEnterClassroom,
}) => {
  return (
    <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 text-left">
      <AgilityQueueFilterBar
        isEnglish={isEnglish}
        staminaAnalyticsData={staminaAnalyticsData}
        staminaViewMode={staminaViewMode}
        setStaminaViewMode={setStaminaViewMode}
        staminaActiveSubject={staminaActiveSubject}
        setStaminaActiveSubject={setStaminaActiveSubject}
        staminaQuadrantFilter={staminaQuadrantFilter}
        setStaminaQuadrantFilter={setStaminaQuadrantFilter}
      />

      {/* Topics Cards Grid (Swipe Deck vs Grid) */}
      {staminaAnalyticsData.topics.length > 0 ? (
        <>
          {staminaViewMode === "carousel" && (
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 font-semibold px-1 pb-0.5">
              <span>
                {isEnglish
                  ? `← Swipe Practice Topics (${staminaAnalyticsData.topics.length} topics) →`
                  : `← स्वाइप करें अभ्यास टॉपिक्स (${staminaAnalyticsData.topics.length} topics) →`}
              </span>
              <span>{isEnglish ? "Touch & Drag" : "टच व ड्रैग"}</span>
            </div>
          )}
          <div
            className={
              staminaViewMode === "carousel"
                ? "flex overflow-x-auto gap-3.5 pb-3 pt-0.5 snap-x snap-mandatory scrollbar-thin"
                : "grid grid-cols-1 md:grid-cols-2 gap-3.5"
            }
          >
            {staminaAnalyticsData.topics.map((item, idx) => (
              <AgilityTopicCard
                key={`agility-${idx}-${item.id || idx}`}
                item={item}
                isEnglish={isEnglish}
                staminaViewMode={staminaViewMode}
                onStartDrill={onStartDrill}
                onDiscussWithCherry={onDiscussWithCherry}
                onEnterClassroom={onEnterClassroom}
              />
            ))}
          </div>
        </>
      ) : (
        <div className="p-8 text-center bg-slate-50/90 rounded-2xl border border-dashed border-slate-200/80 space-y-2">
          <p className="text-xs text-slate-500 font-medium">
            {isEnglish ? "No topics found for this quadrant." : "इस क्वाड्रेंट के लिए कोई टॉपिक नहीं मिला।"}
          </p>
          <button
            type="button"
            onClick={() => {
              setStaminaActiveSubject("all");
              setStaminaQuadrantFilter("all");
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
