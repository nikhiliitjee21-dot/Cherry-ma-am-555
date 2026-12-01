/**
 * AdminStudentsTab.tsx
 * Admin Students Domain (<250 LOC)
 */
import React, { useMemo } from "react";
import { Search, Database, Clock, Sparkles, Award, AlertTriangle } from "lucide-react";
import { AdminStudentsTabProps } from "./types";
import { AdminStudentsFilterToolbar } from "./AdminStudentsFilterToolbar";
import { AdminStudentsCategoryTrack } from "./AdminStudentsCategoryTrack";
import { StudentCRMRecord } from "./types";
import { exportStudentsToCSV } from "../../../services/studentCrmNotesService";

export const AdminStudentsTab: React.FC<AdminStudentsTabProps> = ({
  mergedStudents,
  pendingUtrCount,
  activeProCount,
  isLoadingStudents,
  searchQuery,
  setSearchQuery,
  gradeFilter,
  setGradeFilter,
  boardFilter,
  setBoardFilter,
  statusFilter,
  setStatusFilter,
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
  onFetchStudents,
  onShowManualOnboardModal,
}) => {
  const filteredStudents = useMemo(() => {
    return mergedStudents.filter((std) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        std.name.toLowerCase().includes(q) ||
        std.grade.toLowerCase().includes(q) ||
        std.subject.toLowerCase().includes(q) ||
        (std.email && std.email.toLowerCase().includes(q)) ||
        (std.phone && std.phone.includes(q)) ||
        (std.utrNumber && std.utrNumber.toLowerCase().includes(q));

      const matchesGrade = gradeFilter === "All" || std.grade.toLowerCase() === gradeFilter.toLowerCase();
      const matchesBoard = boardFilter === "All" || std.board.toUpperCase() === boardFilter.toUpperCase();

      const matchesStatus =
        statusFilter === "All"
          ? true
          : statusFilter === "pending_verification"
          ? std.subscriptionStatus === "pending_verification"
          : statusFilter === "active"
          ? std.isPro || std.subscriptionStatus === "active"
          : statusFilter === "free"
          ? !std.isPro && std.subscriptionStatus !== "pending_verification" && std.subscriptionStatus !== "suspended"
          : statusFilter === "suspended"
          ? std.subscriptionStatus === "suspended"
          : true;

      return matchesSearch && matchesGrade && matchesBoard && matchesStatus;
    });
  }, [mergedStudents, searchQuery, gradeFilter, boardFilter, statusFilter]);

  const crmCategories = useMemo(() => {
    const list: Array<{
      id: string;
      title: string;
      description: string;
      badgeClass: string;
      icon: React.ReactNode;
      students: StudentCRMRecord[];
    }> = [];

    const pending = filteredStudents.filter((s) => s.subscriptionStatus === "pending_verification");
    const active = filteredStudents.filter((s) => s.isPro || s.subscriptionStatus === "active");
    const free = filteredStudents.filter(
      (s) => !s.isPro && s.subscriptionStatus !== "pending_verification" && s.subscriptionStatus !== "suspended"
    );
    const suspended = filteredStudents.filter((s) => s.subscriptionStatus === "suspended");

    if (pending.length > 0) {
      list.push({
        id: "pending_utr",
        title: "Pending UTR Verifications",
        description: "Student payments awaiting admin UTR reconciliation",
        badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
        icon: <Clock className="w-4 h-4 text-amber-600" />,
        students: pending,
      });
    }

    if (active.length > 0) {
      list.push({
        id: "active_pro",
        title: "Pro Active Scholars",
        description: "Enrolled in active Socratic subscriptions",
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-300",
        icon: <Sparkles className="w-4 h-4 text-emerald-600" />,
        students: active,
      });
    }

    if (free.length > 0) {
      list.push({
        id: "free_tier",
        title: "Free Tier Explorers",
        description: "Practicing on free tier Socratic modules",
        badgeClass: "bg-slate-100 text-slate-800 border-slate-300",
        icon: <Award className="w-4 h-4 text-slate-600" />,
        students: free,
      });
    }

    if (suspended.length > 0) {
      list.push({
        id: "suspended_tier",
        title: "Suspended Accounts",
        description: "Access temporarily restricted by administrator",
        badgeClass: "bg-rose-100 text-rose-900 border-rose-300",
        icon: <AlertTriangle className="w-4 h-4 text-rose-600" />,
        students: suspended,
      });
    }

    return list;
  }, [filteredStudents]);

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <AdminStudentsFilterToolbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        gradeFilter={gradeFilter}
        setGradeFilter={setGradeFilter}
        boardFilter={boardFilter}
        setBoardFilter={setBoardFilter}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        mergedStudentsLength={mergedStudents.length}
        pendingUtrCount={pendingUtrCount}
        activeProCount={activeProCount}
        isLoadingStudents={isLoadingStudents}
        onFetchStudents={onFetchStudents}
        onShowManualOnboardModal={onShowManualOnboardModal}
        onExportCSV={() => exportStudentsToCSV(filteredStudents, "cherry_students_directory.csv")}
      />


      {/* Directory Count Indicator */}
      <div className="flex items-center justify-between px-1 text-[11px] text-slate-500 font-medium">
        <span>
          Showing <strong className="text-slate-800">{filteredStudents.length}</strong> of {mergedStudents.length} students
        </span>
        <span className="flex items-center gap-1 text-[10px] text-indigo-600 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
          <Database className="w-2.5 h-2.5" />
          Firestore & CRM Synchronized
        </span>
      </div>

      {/* Categories or Empty State */}
      {filteredStudents.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center space-y-2 shadow-xs">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-5 h-5" />
          </div>
          <h4 className="text-xs font-bold text-slate-700">No students match your filter</h4>
          <p className="text-[11px] text-slate-500">Try changing or clearing your search term, grade, or status filter.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setGradeFilter("All");
              setBoardFilter("All");
              setStatusFilter("All");
            }}
            className="mt-2 px-3 py-1 bg-indigo-50 text-[#796AEF] rounded-lg text-xs font-bold hover:bg-indigo-100 transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {crmCategories.map((category, catIdx) => (
            <AdminStudentsCategoryTrack
              key={`${category.id}_${catIdx}`}
              category={category}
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
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminStudentsTab;
