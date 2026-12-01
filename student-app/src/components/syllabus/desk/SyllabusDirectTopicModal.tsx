import React, { useState } from "react";
import { Sparkles, Mic, MessageSquare, GraduationCap, X, BookOpen, Loader2 } from "lucide-react";
import { StudentDetailsSummary, SubjectChapterItem } from "./syllabusDeskTypes";
import { useLanguage } from "../../../context/LanguageContext";

interface SyllabusDirectTopicModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentDetails: StudentDetailsSummary;
  setStudentDetails?: React.Dispatch<React.SetStateAction<any>>;
  curriculumChapters?: SubjectChapterItem[];
  onStartDirectLecture: (topicTitle: string, detectedSubject?: string) => void | Promise<void>;
  onStartInstantBlackboard: () => void;
}

export const SyllabusDirectTopicModal: React.FC<SyllabusDirectTopicModalProps> = ({
  isOpen,
  onClose,
  studentDetails,
  curriculumChapters = [],
  onStartDirectLecture,
  onStartInstantBlackboard,
}) => {
  const { t: translate } = useLanguage();
  const [subMode, setSubMode] = useState<"choose" | "type">("choose");
  const [typedTopic, setTypedTopic] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const currentSubject = studentDetails.subject || "Mathematics";

  // Smart subject detection helper
  const detectSubjectFromTopic = (title: string): string | null => {
    const lower = title.toLowerCase();
    const physicsTerms = [
      "force", "motion", "gravity", "gravitation", "sound", "light", "wave", "optics",
      "thermo", "electric", "magnet", "energy", "velocity", "acceleration", "friction",
      "newton", "speed", "lens", "mirror", "heat", "current", "voltage", "circuit", "pressure",
      "prism", "dispersion", "refraction", "reflection", "spectrum", "focal", "ray", "ohm",
    ];
    const chemistryTerms = [
      "chemical", "reaction", "bond", "atom", "molecule", "element", "acid", "base",
      "salt", "organic", "polymer", "catalyst", "electron", "proton", "gas", "matter",
      "periodic", "metal", "carbon", "compound", "neutralization", "stoichiometry",
    ];
    const mathTerms = [
      "math", "fraction", "algebra", "calculus", "geometry", "trigonometry", "ratio",
      "number", "sum", "multiply", "divide", "theorem", "matrix", "vector", "percent",
      "probability", "statistics", "integral", "derivative", "equation", "triangle",
      "circle", "square", "rectangle", "coordinate", "angle", "polynomial", "quadratic",
      "arithmetic", "progression", "pythagor",
    ];
    const scienceTerms = [
      "science", "cell", "plant", "animal", "human", "digestion", "evolution", "biology",
      "photosynthesis", "respiration", "reproduction", "heredity", "tissue", "disease",
      "neuron", "heart", "dna", "rna", "virus", "bacteria", "ecosystem", "circulatory",
    ];

    if (physicsTerms.some((t) => lower.includes(t))) return "Physics";
    if (chemistryTerms.some((t) => lower.includes(t))) return "Chemistry";
    if (mathTerms.some((t) => lower.includes(t))) return "Mathematics";
    if (scienceTerms.some((t) => lower.includes(t))) return "All Science";
    return null;
  };

  const handleSubmitTyped = async () => {
    if (!typedTopic.trim() || isSubmitting) return;
    const clean = typedTopic.trim();
    const detected = detectSubjectFromTopic(clean);
    setIsSubmitting(true);
    try {
      await onStartDirectLecture(clean, detected || undefined);
      setTypedTopic("");
      setSubMode("choose");
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectChapterChip = async (chapterName: string) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      await onStartDirectLecture(chapterName, currentSubject);
      setTypedTopic("");
      setSubMode("choose");
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-[150] flex items-center justify-center p-3.5 sm:p-4 select-none animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl w-full max-w-md overflow-hidden text-left animate-scale-up">
        {/* Modal Header */}
        <div className="bg-[#796AEF] px-5 sm:px-6 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-white animate-pulse" />
            <h3 className="text-xs font-bold tracking-wider uppercase font-sans">
              {subMode === "type" ? (translate("typeTopicOption") || "Type Custom Topic") : (translate("directStudyTitle") || "Direct Study: Live Blackboard")}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white transition-all text-sm font-bold cursor-pointer w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-4">
          {subMode === "choose" ? (
            <div className="space-y-3.5">
              {/* Choice 1: Instant Open Voice Blackboard */}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => {
                  onStartInstantBlackboard();
                  onClose();
                }}
                className="w-full p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-slate-50 hover:bg-indigo-50/40 hover:border-indigo-200 transition-all text-left group cursor-pointer shadow-2xs flex items-start gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-10 h-10 rounded-xl bg-[#796AEF] text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
                  <Mic className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      🎙️ {translate("liveVoice1on1Class") || "Live Voice 1-on-1 Class"}
                    </h4>
                    <span className="text-[9px] font-sans font-bold text-[#796AEF] bg-white px-2 py-0.5 rounded-full border border-slate-200 shadow-3xs">
                      ⚡ Open Board
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-normal leading-relaxed mt-1">
                    {translate("liveVoiceClassDesc") || "Open chalkboard for spontaneous doubts, questions, or derivations. Speak freely with Cherry Ma'am via microphone."}
                  </p>
                </div>
              </button>

              {/* Choice 2: Enter Custom Topic */}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setSubMode("type")}
                className="w-full p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 bg-white hover:bg-indigo-50/30 hover:border-indigo-200 transition-all text-left group cursor-pointer shadow-2xs flex items-start gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#796AEF] border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                      ✍️ {translate("typeTopicOption") || "Topic / Chapter Socratic Lecture"}
                    </h4>
                    <span className="text-[9px] font-sans font-bold text-[#796AEF] bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100 shadow-3xs">
                      ⚡ Socratic Notes
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-normal leading-relaxed mt-1">
                    {translate("typeTopicOptionDesc") || "Structured NCERT Socratic lecture with chalkboard formulas, step-by-step derivations, worked numericals, and exam traps."}
                  </p>
                </div>
              </button>

              {/* Quick NCERT Chapter Chips for Current Subject */}
              {curriculumChapters.length > 0 && (
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="flex items-center gap-1.5 text-slate-700 text-xs font-bold">
                    <BookOpen className="w-3.5 h-3.5 text-[#796AEF]" />
                    <span>{translate("orPickChapter") || "Quick Select Chapters:"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
                    {curriculumChapters.slice(0, 8).map((ch, idx) => (
                      <button
                        key={`ch-chip-${idx}-${ch.name}`}
                        type="button"
                        disabled={isSubmitting}
                        onClick={() => handleSelectChapterChip(ch.name)}
                        className="text-[10.5px] font-medium px-2.5 py-1 rounded-xl bg-slate-50 hover:bg-[#796AEF] hover:text-white border border-slate-200 text-slate-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {ch.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-[10px] font-sans text-[#796AEF] font-bold uppercase tracking-wider">
                  {translate("typeTopicOption") || "Type Topic or Concept"}
                </p>
                <p className="text-xs text-slate-500 font-normal">
                  {translate("typeTopicOptionDesc") || "Cherry Ma'am will auto-detect the subject and generate structured teaching slides."}
                </p>
              </div>

              <div>
                <input
                  type="text"
                  placeholder={translate("typeTopicPlaceholder") || "e.g., Newton's Laws of Motion, Fractions, Sound..."}
                  value={typedTopic}
                  disabled={isSubmitting}
                  onChange={(e) => setTypedTopic(e.target.value)}
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && typedTopic.trim() && !isSubmitting) {
                      handleSubmitTyped();
                    }
                  }}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#796AEF] transition-all disabled:opacity-60"
                />
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setSubMode("choose")}
                  disabled={isSubmitting}
                  className="flex-1 py-2.5 border border-slate-200 text-slate-600 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-slate-50 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
                >
                  {translate("closeBtn") || "Back"}
                </button>
                <button
                  type="button"
                  onClick={handleSubmitTyped}
                  disabled={!typedTopic.trim() || isSubmitting}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
                    typedTopic.trim() && !isSubmitting
                      ? "bg-[#796AEF] text-white hover:bg-indigo-700 shadow-xs"
                      : "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{translate("connecting") || "Preparing Notes..."}</span>
                    </>
                  ) : (
                    <>
                      <GraduationCap className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>{translate("startClassBtn") || "Start Lecture"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SyllabusDirectTopicModal;
