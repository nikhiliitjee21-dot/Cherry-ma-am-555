import React from "react";
import { ShieldCheck, Trash2 } from "lucide-react";

interface LearnerPrivacyTabProps {
  onClearMemory: () => void;
}

export const LearnerPrivacyTab: React.FC<LearnerPrivacyTabProps> = ({ onClearMemory }) => {
  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-100 space-y-3 text-slate-800">
        <div className="flex items-center gap-2 text-indigo-900 font-bold text-sm">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          <span>India DPDP Act 2023 & K-12 Minor Data Protection Governance</span>
        </div>
        <ul className="space-y-2 text-slate-700 text-xs list-disc pl-5 leading-relaxed">
          <li>
            <strong>Minor Voice & Session Safety:</strong> All live microphone audio streams are processed in-memory during real-time synthesis and are never sold or repurposed for model training.
          </li>
          <li>
            <strong>Local Data Sovereignty:</strong> Your weak topic lists, study progress, and blackboard notes are stored securely on your device via browser local storage.
          </li>
          <li>
            <strong>Parental & Data Consent:</strong> Parental consent is verified for K-12 students under 18 years of age. You maintain the absolute right to wipe your data at any time.
          </li>
        </ul>
      </div>

      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
        <div>
          <h4 className="font-bold text-slate-900">Reset Local Learner Profile Memory</h4>
          <p className="text-[11px] text-slate-500">
            Completely clear stored topic histories, parked concepts, and local profile metrics.
          </p>
        </div>
        <button
          onClick={onClearMemory}
          className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold transition-colors flex items-center gap-1 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Memory</span>
        </button>
      </div>
    </div>
  );
};
