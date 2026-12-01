/**
 * AdminMasterclassFormModal.tsx
 * Ultra-Clean Mobile-Responsive Day Masterclass & Forensic Proof Editor for Admin Portal.
 * 100% Brand Color Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 */
import React, { useState, useEffect } from "react";
import {
  X,
  Save,
  Award,
  Plus,
  Trash2,
  Sparkles,
  BookOpen,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import {
  AdminDayPlanItem,
  saveAdminDayPlan,
} from "../../../services/adminQuestionBankService";
import { renderTextWithKatex } from "../../infographic/katexUtils";

interface AdminMasterclassFormModalProps {
  isOpen: boolean;
  dayPlan: AdminDayPlanItem | null;
  onClose: () => void;
  onSaveSuccess: (saved: AdminDayPlanItem) => void;
}

const MathSpan: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <span className={className} dangerouslySetInnerHTML={{ __html: renderTextWithKatex(text) }} />
);

export const AdminMasterclassFormModal: React.FC<AdminMasterclassFormModalProps> = ({
  isOpen,
  dayPlan,
  onClose,
  onSaveSuccess,
}) => {
  const [day, setDay] = useState<number>(1);
  const [title, setTitle] = useState<string>("");
  const [subtitle, setSubtitle] = useState<string>("");
  const [targetMarks, setTargetMarks] = useState<number>(16);
  const [durationMins, setDurationMins] = useState<number>(60);
  const [pyqProofTitle, setPyqProofTitle] = useState<string>("");
  const [pyqProofEvidence, setPyqProofEvidence] = useState<
    { year: string; questionExcerpt: string; blueprintPattern: string; marksWeightage: number }[]
  >([]);
  const [conceptKeyPoints, setConceptKeyPoints] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    if (dayPlan) {
      setDay(dayPlan.day || 1);
      setTitle(dayPlan.title || "");
      setSubtitle(dayPlan.subtitle || "");
      setTargetMarks(dayPlan.targetMarks || 16);
      setDurationMins(dayPlan.durationMins || 60);
      setPyqProofTitle(dayPlan.pyqProofTitle || "");
      setPyqProofEvidence(
        dayPlan.pyqProofEvidence?.length
          ? dayPlan.pyqProofEvidence
          : [
              {
                year: "CBSE 2024",
                questionExcerpt: "Prove that √5 is irrational.",
                blueprintPattern: "Standard contradiction proof template",
                marksWeightage: 3,
              },
            ]
      );
      setConceptKeyPoints(
        dayPlan.conceptKeyPoints?.length
          ? dayPlan.conceptKeyPoints
          : ["Key theorem step-marking guideline."]
      );
    }
    setErrorMsg("");
  }, [dayPlan, isOpen]);

  if (!isOpen) return null;

  const handleEvidenceChange = (index: number, field: string, value: any) => {
    setPyqProofEvidence((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleAddEvidence = () => {
    setPyqProofEvidence((prev) => [
      ...prev,
      {
        year: `CBSE ${new Date().getFullYear()}`,
        questionExcerpt: "Question statement excerpt...",
        blueprintPattern: "Recurring blueprint pattern description",
        marksWeightage: 3,
      },
    ]);
  };

  const handleRemoveEvidence = (index: number) => {
    if (pyqProofEvidence.length <= 1) return;
    setPyqProofEvidence((prev) => prev.filter((_, i) => i !== index));
  };

  const handleKeyPointChange = (index: number, val: string) => {
    setConceptKeyPoints((prev) => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
  };

  const handleAddKeyPoint = () => {
    setConceptKeyPoints((prev) => [...prev, "New theorem key derivation note."]);
  };

  const handleRemoveKeyPoint = (index: number) => {
    if (conceptKeyPoints.length <= 1) return;
    setConceptKeyPoints((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg("Masterclass Title is required.");
      return;
    }
    if (!pyqProofTitle.trim()) {
      setErrorMsg("Forensic Proof Blueprint Title is required.");
      return;
    }

    const saved = saveAdminDayPlan({
      day,
      title: title.trim(),
      subtitle: subtitle.trim(),
      targetMarks,
      durationMins,
      pyqProofTitle: pyqProofTitle.trim(),
      pyqProofEvidence: pyqProofEvidence.filter((e) => e.questionExcerpt.trim()),
      conceptKeyPoints: conceptKeyPoints.filter((k) => k.trim()),
    });

    onSaveSuccess(saved);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200/90 w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-violet-50/70 to-blue-50/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600 shadow-xs">
              <Award className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
                <span>Edit Day {day} Proof Masterclass</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold">
                  Target: {targetMarks} Marks
                </span>
              </h2>
              <p className="text-[11px] text-slate-500 font-medium">
                10-Year CBSE PYQ Forensic Evidence & Theorem Blueprints
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full hover:bg-slate-200/60 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 space-y-4 text-xs">
          {errorMsg && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <X className="w-4 h-4 text-rose-500 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Row 1: Day, Target Marks, Duration */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Bootcamp Day</label>
              <input
                type="text"
                disabled
                value={`Day ${day}`}
                className="w-full px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 font-bold text-slate-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Target Marks</label>
              <input
                type="number"
                min={1}
                max={40}
                value={targetMarks}
                onChange={(e) => setTargetMarks(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Duration (Mins)</label>
              <input
                type="number"
                min={15}
                max={180}
                value={durationMins}
                onChange={(e) => setDurationMins(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
          </div>

          {/* Masterclass Title & Subtitle */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Masterclass Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Geometry Masterclass (Diagram Day)"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Chapters Subtitle</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Thales BPT Theorem · Circle Tangents"
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
              />
            </div>
          </div>

          {/* Forensic Proof Title */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              <span>Forensic Proof Blueprint Title</span>
            </label>
            <input
              type="text"
              value={pyqProofTitle}
              onChange={(e) => setPyqProofTitle(e.target.value)}
              placeholder="e.g. The 2 Guaranteed 5-Marker Theorem Proofs"
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#796AEF]/30"
            />
          </div>

          {/* 10-Year PYQ Forensic Evidences */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-blue-500" />
                <span>10-Year CBSE PYQ Evidence Cards</span>
              </label>
              <button
                type="button"
                onClick={handleAddEvidence}
                className="text-[10.5px] font-bold text-[#796AEF] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Evidence</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {pyqProofEvidence.map((ev, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Evidence #{idx + 1}
                    </span>
                    {pyqProofEvidence.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveEvidence(idx)}
                        className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Delete evidence"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <input
                        type="text"
                        value={ev.year}
                        onChange={(e) => handleEvidenceChange(idx, "year", e.target.value)}
                        placeholder="CBSE 2024"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-bold text-xs"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={ev.marksWeightage}
                        onChange={(e) =>
                          handleEvidenceChange(idx, "marksWeightage", Number(e.target.value))
                        }
                        placeholder="Marks (e.g. 5)"
                        className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 font-bold text-xs"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    value={ev.questionExcerpt}
                    onChange={(e) => handleEvidenceChange(idx, "questionExcerpt", e.target.value)}
                    placeholder="Question excerpt: State and prove BPT Theorem..."
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium"
                  />

                  <input
                    type="text"
                    value={ev.blueprintPattern}
                    onChange={(e) => handleEvidenceChange(idx, "blueprintPattern", e.target.value)}
                    placeholder="Blueprint Pattern: Theorem 6.1 with Given, To Prove, Construction"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-medium text-slate-600"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Key Concept Derivations / Checkpoints */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Concept Key Derivations / Checkpoints</span>
              </label>
              <button
                type="button"
                onClick={handleAddKeyPoint}
                className="text-[10.5px] font-bold text-[#796AEF] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3 h-3" />
                <span>Add Point</span>
              </button>
            </div>

            <div className="space-y-1.5">
              {conceptKeyPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={point}
                    onChange={(e) => handleKeyPointChange(idx, e.target.value)}
                    placeholder="Theorem derivation step or marking checkpoint"
                    className="flex-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium"
                  />
                  {conceptKeyPoints.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveKeyPoint(idx)}
                      className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200/60 font-bold text-xs transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[42px] flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Masterclass Proof</span>
          </button>
        </div>
      </div>
    </div>
  );
};
