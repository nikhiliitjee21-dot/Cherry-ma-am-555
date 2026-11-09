import React from "react";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

interface SyllabusDirectStudyBannerProps {
  onOpenTopicPrompt: () => void;
}

export const SyllabusDirectStudyBanner: React.FC<SyllabusDirectStudyBannerProps> = ({
  onOpenTopicPrompt,
}) => {
  const { t: translate } = useLanguage();

  return (
    <button
      type="button"
      onClick={onOpenTopicPrompt}
      className="w-full bg-[#796AEF] hover:bg-[#6858e0] text-white p-3.5 sm:p-4 rounded-2xl sm:rounded-3xl shadow-md hover:shadow-lg transition-all flex items-center justify-between gap-3 text-left group cursor-pointer active:scale-[0.99] select-none"
    >
      <div className="flex items-center space-x-3 text-left min-w-0">
        <span className="text-xl sm:text-2xl shrink-0 group-hover:scale-110 transition-transform">
          🎨
        </span>
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-black uppercase tracking-wider leading-tight text-white font-sans truncate">
            {translate("directStudyTitle") || "DIRECT STUDY: LIVE BLACKBOARD"}
          </p>
          <p className="text-[10px] sm:text-[11px] text-white/85 font-normal leading-tight mt-0.5 truncate">
            {translate("directStudySubtitle") || "Pick chapter topic or type custom topic to start class"}
          </p>
        </div>
      </div>

      <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform shadow-2xs">
        <ChevronRight className="w-4 h-4 text-white stroke-[2.5]" />
      </div>
    </button>
  );
};

export default SyllabusDirectStudyBanner;
