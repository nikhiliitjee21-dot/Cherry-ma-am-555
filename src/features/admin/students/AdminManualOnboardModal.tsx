/**
 * AdminManualOnboardModal.tsx
 * Admin Students Domain (<250 LOC)
 */
import React, { useState } from "react";
import {
  X,
  UserPlus,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  getActiveSubscriptionPlans,
  provisionStudentDirectlyByAdmin,
} from "../../../utils/subscriptionStore";
import { AdminStudentIdentitySection } from "../../../components/admin/manualOnboard/AdminStudentIdentitySection";
import { AdminStudentCurriculumSection } from "../../../components/admin/manualOnboard/AdminStudentCurriculumSection";
import { AdminPlanSelectorSection } from "../../../components/admin/manualOnboard/AdminPlanSelectorSection";
import { AdminManualOnboardModalProps } from "./types";

export const AdminManualOnboardModal: React.FC<AdminManualOnboardModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  adminEmail,
  onToast,
}) => {
  const plans = getActiveSubscriptionPlans();

  // Form State
  const [studentName, setStudentName] = useState("");
  const [studentPhone, setStudentPhone] = useState("");
  const [studentEmail, setStudentEmail] = useState("");
  const [grade, setGrade] = useState("Class 10");
  const [board, setBoard] = useState("CBSE");
  const [customBoard, setCustomBoard] = useState("");
  const [subject, setSubject] = useState("Science");
  const [mediumOfLearning, setMediumOfLearning] = useState("Hinglish");
  const [customMedium, setCustomMedium] = useState("");
  const [selectedPlanId, setSelectedPlanId] = useState<string>(() => {
    const popular = plans.find((p) => p.popular);
    return popular ? popular.id : plans[0]?.id || "semiannual_149";
  });
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // Validation
    const cleanName = studentName.trim();
    if (!cleanName || cleanName.length < 2) {
      setFormError("Please enter a valid student name (at least 2 letters)");
      return;
    }

    const cleanPhone = studentPhone.trim().replace(/\D/g, "");
    if (studentPhone.trim() && cleanPhone.length < 10) {
      setFormError("If providing phone, please enter a valid 10-digit mobile number");
      return;
    }

    const chosenPlan = plans.find((p) => p.id === selectedPlanId) || plans[0];
    const finalBoard = board === "Other" && customBoard.trim() ? customBoard.trim() : board;
    const finalMedium = mediumOfLearning === "Other" && customMedium.trim() ? customMedium.trim() : mediumOfLearning;

    setIsSubmitting(true);
    try {
      const provisioned = await provisionStudentDirectlyByAdmin({
        studentName: cleanName,
        studentPhone: cleanPhone || undefined,
        studentEmail: studentEmail.trim() || undefined,
        grade,
        board: finalBoard,
        subject,
        mediumOfLearning: finalMedium,
        planId: chosenPlan.id,
        adminEmail: adminEmail || "Admin Superuser",
        notes: notes.trim() || undefined,
      });

      if (provisioned) {
        onToast?.(`✅ ${cleanName} provisioned with ${chosenPlan.name}!`, "success");
        onSuccess(cleanName, chosenPlan.name);
        handleReset();
        onClose();
      } else {
        setFormError("Failed to provision student in database. Please try again.");
      }
    } catch (err: any) {
      console.error("Manual onboarding error:", err);
      setFormError(err?.message || "An unexpected error occurred while saving student.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStudentName("");
    setStudentPhone("");
    setStudentEmail("");
    setGrade("Class 10");
    setBoard("CBSE");
    setCustomBoard("");
    setSubject("Science");
    setMediumOfLearning("Hinglish");
    setCustomMedium("");
    setNotes("");
    setFormError(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] overflow-y-auto border border-slate-200 shadow-2xl flex flex-col animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-[#796AEF] text-white flex items-center justify-center shadow-xs">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  Direct Student Onboarding
                </h3>
                <span className="text-[9.5px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                  Instant Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Enrolls student directly with active Pro access without waiting for UTR
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              handleReset();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          {formError && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{formError}</span>
            </div>
          )}

          {/* Section 1: Identity */}
          <AdminStudentIdentitySection
            studentName={studentName}
            setStudentName={setStudentName}
            studentPhone={studentPhone}
            setStudentPhone={setStudentPhone}
            studentEmail={studentEmail}
            setStudentEmail={setStudentEmail}
          />

          {/* Section 2: Curriculum */}
          <AdminStudentCurriculumSection
            grade={grade}
            setGrade={setGrade}
            board={board}
            setBoard={setBoard}
            customBoard={customBoard}
            setCustomBoard={setCustomBoard}
            subject={subject}
            setSubject={setSubject}
            mediumOfLearning={mediumOfLearning}
            setMediumOfLearning={setMediumOfLearning}
            customMedium={customMedium}
            setCustomMedium={setCustomMedium}
          />

          {/* Section 3: Plan Selector */}
          <AdminPlanSelectorSection
            plans={plans}
            selectedPlanId={selectedPlanId}
            setSelectedPlanId={setSelectedPlanId}
            notes={notes}
            setNotes={setNotes}
          />

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => {
                handleReset();
                onClose();
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 via-[#796AEF] to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Provisioning Student...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Activate & Enroll Student</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminManualOnboardModal;
