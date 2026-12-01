import React from "react";
import { Check, Clock, BookOpen } from "lucide-react";
import { RoutineSlot } from "./types";

export interface RoutineSlotItemProps {
  slot: RoutineSlot;
  onToggleSlot: (id: string) => void;
  onStartSlotPomodoro: (slot: RoutineSlot) => void;
  onNavigateToClassroom?: () => void;
}

export const RoutineSlotItem: React.FC<RoutineSlotItemProps> = ({
  slot,
  onToggleSlot,
  onStartSlotPomodoro,
  onNavigateToClassroom,
}) => {
  return (
    <div
      className={`bg-white border rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all shadow-xs text-left ${
        slot.completed
          ? "border-emerald-200/90 bg-emerald-50/20 opacity-80"
          : "border-slate-200/90 hover:border-indigo-300 hover:shadow-md"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox for Slot Completion */}
        <button
          type="button"
          onClick={() => onToggleSlot(slot.id)}
          className={`w-6 h-6 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 mt-0.5 shadow-2xs ${
            slot.completed
              ? "bg-emerald-600 border-emerald-600 text-white"
              : "bg-white border-slate-300 hover:border-emerald-500 text-transparent"
          }`}
          title={slot.completed ? "Mark incomplete" : "Mark completed"}
        >
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </button>

        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[10.5px] sm:text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-xl border ${slot.color}`}
            >
              {slot.time}
            </span>
            <span
              className={`text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${slot.color}`}
            >
              {slot.tag}
            </span>
            {slot.completed && (
              <span className="text-[10.5px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                ✓ Done
              </span>
            )}
          </div>

          <h5
            className={`text-xs sm:text-sm font-black ${
              slot.completed ? "line-through text-slate-500" : "text-slate-900"
            }`}
          >
            {slot.title}
          </h5>

          <p className="text-[12.5px] sm:text-[13px] text-slate-600 leading-relaxed font-medium">
            {slot.detail}
          </p>
        </div>
      </div>

      {/* Right Slot Action Controls */}
      <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
        {slot.category !== "sleep" && (
          <button
            type="button"
            onClick={() => onStartSlotPomodoro(slot)}
            className="bg-indigo-50 hover:bg-[#796AEF] text-[#796AEF] hover:text-white border border-indigo-200 text-[11px] sm:text-[11.5px] font-extrabold px-3 py-1.5 rounded-xl transition-all cursor-pointer active:scale-95 flex items-center gap-1 shadow-2xs"
            title="Start 25-Min Pomodoro on this slot"
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Focus ⏱️</span>
          </button>
        )}

        {slot.title.includes("Cherry Ma'am") && onNavigateToClassroom && (
          <button
            type="button"
            onClick={onNavigateToClassroom}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] sm:text-[11.5px] font-extrabold px-3 py-1.5 rounded-xl transition-all cursor-pointer active:scale-95 flex items-center gap-1 shadow-2xs"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Join Class</span>
          </button>
        )}
      </div>
    </div>
  );
};
