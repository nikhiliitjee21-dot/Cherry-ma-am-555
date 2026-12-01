/**
 * AdminStudentsCategoryTrack.tsx
 * Admin Students Domain
 */
import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AdminStudentsCategoryTrackProps } from "./types";
import { AdminStudentCard } from "./AdminStudentCard";

export const AdminStudentsCategoryTrack: React.FC<AdminStudentsCategoryTrackProps> = ({
  category,
  plans,
  studentSubscriptions,
  isProcessingAction,
  copiedUtrId,
  onCopyUtr,
  onQuickApprove,
  onExtend,
  onOpenManageSub,
  onOpenReceipt,
  onSelectStudentForModal,
  onSwitchToStudentView,
}) => {
  const scrollCategoryRow = (direction: "left" | "right") => {
    const el = document.getElementById(`crm-category-track-${category.id}`);
    if (el) {
      const scrollAmount = direction === "left" ? -320 : 320;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-white rounded-3xl p-3.5 sm:p-4 border border-slate-200/90 shadow-xs space-y-3">
      {/* Category Track Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
            {category.icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
                {category.title}
              </h4>
              <span
                className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${category.badgeClass}`}
              >
                {category.students.length}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium truncate">
              {category.description}
            </p>
          </div>
        </div>

        {/* Scroll Arrows */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => scrollCategoryRow("left")}
            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Scroll Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollCategoryRow("right")}
            className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
            title="Scroll Right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Track Cards Row */}
      <div
        id={`crm-category-track-${category.id}`}
        className="flex gap-3 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth snap-x"
      >
        {category.students.map((student, sIdx) => (
          <div
            key={`${category.id}_${student.id || sIdx}_${sIdx}`}
            className="w-[280px] xs:w-[320px] sm:w-[340px] shrink-0 snap-start"
          >
            <AdminStudentCard
              student={student}
              plans={plans}
              studentSubscriptions={studentSubscriptions}
              isProcessingAction={isProcessingAction}
              copiedUtrId={copiedUtrId}
              onCopyUtr={onCopyUtr}
              onQuickApprove={onQuickApprove}
              onExtend={onExtend}
              onOpenManageSub={onOpenManageSub}
              onOpenReceipt={onOpenReceipt}
              onSelectStudentForModal={onSelectStudentForModal}
              onSwitchToStudentView={onSwitchToStudentView}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminStudentsCategoryTrack;
