import React from "react";
import { AlertTriangle } from "lucide-react";
import { LabManualStep } from "./labTypes";

interface LabManualSectionProps {
  aim: string;
  apparatus: string[];
  procedure: LabManualStep[];
  precautions: string[];
}

export const LabManualSection: React.FC<LabManualSectionProps> = ({
  aim,
  apparatus,
  procedure,
  precautions,
}) => {
  return (
    <div className="space-y-3.5 text-xs text-slate-700">
      {/* Aim */}
      <div className="space-y-1">
        <span className="text-[10px] font-bold text-[#796AEF] uppercase tracking-wider block">
          Aim (उद्देश्य)
        </span>
        <p className="font-semibold text-slate-900 leading-relaxed">{aim}</p>
      </div>

      {/* Apparatus */}
      {apparatus && apparatus.length > 0 && (
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Apparatus Required (आवश्यक उपकरण)
          </span>
          <ul className="list-disc list-inside space-y-0.5 text-slate-600 pl-1">
            {apparatus.map((item, idx) => (
              <li key={idx} className="truncate">{item}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Procedure Steps */}
      {procedure && procedure.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
            Procedure (क्रमवार विधि)
          </span>
          <div className="space-y-1.5">
            {procedure.map((step) => (
              <div
                key={step.stepNumber}
                className="p-2 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] space-y-0.5"
              >
                <div className="font-bold text-slate-800 flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-[#796AEF] text-white flex items-center justify-center text-[9px] font-bold shrink-0">
                    {step.stepNumber}
                  </span>
                  <span>{step.title}</span>
                </div>
                <p className="text-slate-600 pl-5 leading-normal">{step.instruction}</p>
                {step.tip && (
                  <p className="text-[10px] text-indigo-600 pl-5 font-medium italic">
                    💡 {step.tip}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Precautions */}
      {precautions && precautions.length > 0 && (
        <div className="p-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 space-y-1 text-amber-900">
          <div className="flex items-center gap-1.5 font-bold text-[10.5px]">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Precautions & Safety (सावधानियां)</span>
          </div>
          <ul className="list-disc list-inside space-y-0.5 text-[10.5px] text-amber-800 pl-1">
            {precautions.map((p, idx) => (
              <li key={idx}>{p}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LabManualSection;
