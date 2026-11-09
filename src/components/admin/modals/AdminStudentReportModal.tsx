/**
 * AdminStudentReportModal.tsx
 * Ultra-modular student report modal coordinator (< 160 LOC)
 * Domain: Admin CRM
 */
import React, { useState } from "react";
import { X, BookOpen, FileText } from "lucide-react";
import { StudentCRMRecord } from "../types";
import { useStudentSessionsLog } from "../hooks/useStudentSessionsLog";
import { useAdminCrmNotes } from "../hooks/useAdminCrmNotes";
import { StudentSessionsList } from "./StudentSessionsList";
import { StudentOverviewMetricsTab } from "./StudentOverviewMetricsTab";
import { AdminStudentCrmNotesTab } from "./AdminStudentCrmNotesTab";
import { AdminStudentReportActions } from "./AdminStudentReportActions";

interface AdminStudentReportModalProps {
  student: StudentCRMRecord | null;
  onClose: () => void;
  onManageSubscription: (student: StudentCRMRecord) => void;
  onOpenSuspendModal?: (student: StudentCRMRecord) => void;
  onOpenDirectMessage?: (student: StudentCRMRecord) => void;
  onOpenRemoteResetModal?: (student: StudentCRMRecord) => void;
  onOpenBonusGrantModal?: (student: StudentCRMRecord) => void;
  currentUser?: any;
  onSwitchToStudentView: (preset?: {
    name?: string;
    grade?: string;
    subject?: string;
    board?: string;
    mediumOfLearning?: string;
  }) => void;
}

export const AdminStudentReportModal: React.FC<AdminStudentReportModalProps> = ({
  student,
  onClose,
  onManageSubscription,
  onOpenSuspendModal,
  onOpenDirectMessage,
  onOpenRemoteResetModal,
  onOpenBonusGrantModal,
  currentUser,
  onSwitchToStudentView,
}) => {
  const [activeTab, setActiveTab] = useState<"overview" | "sessions" | "notes">("overview");
  const { sessions, isLoading: isLoadingSessions } = useStudentSessionsLog(student);
  const { notes, isLoading: isLoadingNotes, addNote, deleteNote } = useAdminCrmNotes(student?.id, currentUser);

  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-white rounded-3xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-xl flex flex-col animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 border border-indigo-100 text-[#796AEF] font-black text-base flex items-center justify-center">
              {student.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 leading-tight">{student.name}</h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {student.grade} • {student.board} • {student.subject}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Tab Navigation */}
        <div className="px-4 pt-3 pb-1">
          <div className="flex bg-slate-100 p-0.5 rounded-xl text-xs font-semibold gap-1">
            <button
              onClick={() => setActiveTab("overview")}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all cursor-pointer ${
                activeTab === "overview" ? "bg-white text-slate-800 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("sessions")}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all cursor-pointer flex items-center justify-center gap-1 ${
                activeTab === "sessions" ? "bg-white text-slate-800 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
              <span>Classes ({sessions.length})</span>
            </button>
            <button
              onClick={() => setActiveTab("notes")}
              className={`flex-1 py-1.5 rounded-lg text-center transition-all cursor-pointer flex items-center justify-center gap-1 ${
                activeTab === "notes" ? "bg-white text-slate-800 shadow-2xs font-bold" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Staff Notes ({notes.length})</span>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 space-y-4 text-xs">
          {activeTab === "sessions" ? (
            <StudentSessionsList sessions={sessions} isLoading={isLoadingSessions} />
          ) : activeTab === "notes" ? (
            <AdminStudentCrmNotesTab
              notes={notes}
              isLoading={isLoadingNotes}
              onAddNote={(params) => addNote({ ...params, studentName: student.name })}
              onDeleteNote={deleteNote}
            />
          ) : (
            <StudentOverviewMetricsTab student={student} sessionCount={sessions.length} />
          )}

          {/* Action Buttons Strip */}
          <AdminStudentReportActions
            student={student}
            onClose={onClose}
            onManageSubscription={onManageSubscription}
            onOpenSuspendModal={onOpenSuspendModal}
            onOpenDirectMessage={onOpenDirectMessage}
            onOpenRemoteResetModal={onOpenRemoteResetModal}
            onOpenBonusGrantModal={onOpenBonusGrantModal}
            onSwitchToStudentView={onSwitchToStudentView}
          />
        </div>
      </div>
    </div>
  );
};
