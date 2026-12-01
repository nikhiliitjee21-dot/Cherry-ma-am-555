import React from "react";
import { GraduationCap, ArrowRight } from "lucide-react";

interface LabClassroomBridgeCTAProps {
  onExplainOnWhiteboard: () => void;
}

export const LabClassroomBridgeCTA: React.FC<LabClassroomBridgeCTAProps> = ({
  onExplainOnWhiteboard,
}) => {
  return (
    <button
      type="button"
      onClick={onExplainOnWhiteboard}
      className="w-full bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200/80 text-[#796AEF] p-3 sm:p-3.5 rounded-2xl sm:rounded-3xl flex items-center justify-center gap-2 font-bold text-xs sm:text-sm cursor-pointer shadow-2xs active:scale-[0.99] transition-all select-none"
    >
      <GraduationCap className="w-4 h-4 stroke-[2.5]" />
      <span>Ask Cherry Ma'am to Explain on Whiteboard</span>
      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
    </button>
  );
};

export default LabClassroomBridgeCTA;
