/**
 * StudentOnboardingForm.tsx
 * Student Profile, Account & Revision Feature Domain
 */
import React, { useState } from "react";
import { GraduationCap, BookOpen, Globe, User, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { getTranslations } from "../../../utils/i18n";
import { StudentOnboardingFormProps } from "./types";

export type { StudentOnboardingFormProps };

export function StudentOnboardingForm({ initialName, onSubmit }: StudentOnboardingFormProps) {
  const [name, setName] = useState(initialName || "");
  const [grade, setGrade] = useState("Class 10");
  const [board, setBoard] = useState("CBSE");
  const [mediumOfLearning, setMediumOfLearning] = useState("Hinglish");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const t = getTranslations(mediumOfLearning);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.enterNamePrompt);
      return;
    }
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        grade,
        board,
        mediumOfLearning,
      });
    } catch (err: any) {
      console.warn("[Onboarding] Submission failed:", err);
      setError(err?.message || "Something went wrong during profile submission.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-3 overflow-y-auto no-scrollbar">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-teal-100/50 overflow-hidden relative my-auto"
      >
        {/* Soft background radial highlights */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Header Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 px-5 py-6 text-white relative text-center">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center mx-auto mb-3 text-indigo-200">
            <GraduationCap className="w-5 h-5 animate-pulse" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white mb-1">
            Welcome to Cherry AI! 🎒✨
          </h2>
          <p className="text-xs text-indigo-200 max-w-xs mx-auto leading-relaxed">
            Set up your personalised Socratic classroom profile in just 10 seconds.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs font-medium">
              {error}
            </div>
          )}

          {/* Student Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.studentNameLabel}</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Aarav Sharma"
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          {/* Academic Grade */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
              <span>{t.gradeLabel}</span>
            </label>
            <select
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="Class 9">Class 9 (Foundations)</option>
              <option value="Class 10">Class 10 (Board Exam Focus)</option>
              <option value="Class 11">Class 11 (Competitive/Core)</option>
              <option value="Class 12">Class 12 (Board & Entrance Master)</option>
            </select>
          </div>

          {/* Board */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>Education Board</span>
            </label>
            <select
              value={board}
              onChange={(e) => setBoard(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            >
              <option value="CBSE">CBSE (Central Board)</option>
              <option value="ICSE">ICSE / ISC Board</option>
              <option value="State Board">State Board</option>
              <option value="JEE / NEET">JEE / NEET Prep Focus</option>
            </select>
          </div>

          {/* Medium of Learning */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>Medium of Instruction / भाषा</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "Hinglish", label: "Hinglish", sub: "हिंग्लिश" },
                { id: "English", label: "English", sub: "Global" },
                { id: "Hindi", label: "हिंदी", sub: "शुद्ध हिंदी" },
              ].map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setMediumOfLearning(m.id)}
                  className={`py-2 px-3 rounded-xl border text-center transition-all ${
                    mediumOfLearning === m.id
                      ? "bg-indigo-50 border-indigo-600 text-indigo-700 font-bold shadow-xs"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <div className="text-xs font-bold">{m.label}</div>
                  <div className="text-[10px] text-slate-400">{m.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm shadow-md shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99] disabled:opacity-50 cursor-pointer"
            >
              {submitting ? (
                <span>Setting Up Classroom...</span>
              ) : (
                <>
                  <span>Start Learning with Cherry Ma'am</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

export default StudentOnboardingForm;
