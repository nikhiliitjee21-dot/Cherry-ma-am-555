/**
 * BootcampDaysCounterField.tsx
 * Ultra-Clean Minimalist Days Counter & Exam Date Selector for Student Intake Form.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Focuses on zero fluff, high visual clarity, and maximum vertical space savings.
 */
import React from "react";
import { Calendar, Minus, Plus } from "lucide-react";

interface BootcampDaysCounterFieldProps {
  remainingDays: number;
  examDate: string;
  onChangeDays: (days: number) => void;
  onChangeDate: (dateStr: string) => void;
}

const PRESET_DAYS = [15, 25, 30, 45, 60];

export const BootcampDaysCounterField: React.FC<BootcampDaysCounterFieldProps> = ({
  remainingDays,
  examDate,
  onChangeDays,
  onChangeDate,
}) => {
  const minDateStr = new Date(Date.now() + 86400000).toISOString().split("T")[0];

  const handleDecrement = () => {
    if (remainingDays > 1) {
      onChangeDays(remainingDays - 1);
    }
  };

  const handleIncrement = () => {
    if (remainingDays < 180) {
      onChangeDays(remainingDays + 1);
    }
  };

  // Format readable date like "17 Dec 2026"
  const formattedExamDate = (() => {
    try {
      const parts = examDate.split("-");
      if (parts.length === 3) {
        const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        return d.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        });
      }
    } catch {
      // fallback
    }
    return examDate;
  })();

  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 shadow-2xs space-y-3 text-left">
      {/* 1. Ultra-Clean Question Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="w-5 h-5 rounded-md bg-[#796AEF] text-white flex items-center justify-center text-[10px] font-black shrink-0">
            1
          </span>
          <h3 className="text-xs sm:text-sm font-black text-slate-900 tracking-tight truncate">
            Days Remaining for Exam
          </h3>
        </div>

        {/* Live Date Pill (Clickable Date Trigger) */}
        <label className="flex items-center gap-1.5 px-2 py-1 rounded-xl bg-purple-50 hover:bg-purple-100/70 border border-[#796AEF]/20 text-[#5545D6] text-[11px] font-black cursor-pointer transition-all shrink-0">
          <Calendar className="w-3.5 h-3.5 text-[#796AEF]" />
          <span>{formattedExamDate}</span>
          <input
            type="date"
            min={minDateStr}
            value={examDate}
            onChange={(e) => onChangeDate(e.target.value)}
            className="sr-only"
          />
        </label>
      </div>

      {/* 2. Compact Sleek Stepper Bar [ - ]  [ 29 Days ]  [ + ] */}
      <div className="p-2 sm:p-2.5 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={remainingDays <= 1}
          className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-[#796AEF] hover:border-[#796AEF]/30 active:scale-95 transition-all flex items-center justify-center shadow-2xs cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          title="Minus 1 day"
        >
          <Minus className="w-4 h-4 stroke-[2.5]" />
        </button>

        <div className="flex items-center justify-center gap-1.5 min-w-0">
          <input
            type="number"
            min={1}
            max={180}
            value={remainingDays}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val)) onChangeDays(val);
            }}
            className="w-14 sm:w-16 text-center font-black text-2xl sm:text-3xl text-slate-900 bg-transparent border-b-2 border-[#796AEF] focus:outline-none p-0"
          />
          <span className="text-xs sm:text-sm font-black text-slate-500 uppercase tracking-wide">
            Days Left
          </span>
        </div>

        <button
          type="button"
          onClick={handleIncrement}
          disabled={remainingDays >= 180}
          className="w-10 h-10 rounded-xl bg-[#796AEF] text-white hover:bg-[#6857DE] active:scale-95 transition-all flex items-center justify-center shadow-xs cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          title="Plus 1 day"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>

      {/* 3. 1-Tap Quick Preset Chips (Compact 1-row) */}
      <div className="grid grid-cols-5 gap-1.5 pt-0.5">
        {PRESET_DAYS.map((days) => {
          const isSelected = remainingDays === days;
          return (
            <button
              key={days}
              type="button"
              onClick={() => onChangeDays(days)}
              className={`py-1.5 px-1 rounded-xl text-xs font-black transition-all cursor-pointer text-center min-h-[34px] flex items-center justify-center ${
                isSelected
                  ? "bg-[#796AEF] text-white shadow-xs border border-[#796AEF]"
                  : "bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200 active:scale-95"
              }`}
            >
              <span>{days}d</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BootcampDaysCounterField;
