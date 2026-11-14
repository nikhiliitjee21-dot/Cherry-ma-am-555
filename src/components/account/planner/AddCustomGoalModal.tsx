/**
 * AddCustomGoalModal.tsx
 * Student Custom Study Goal Creator Modal.
 * Allows the student to select Subject -> Chapter -> Topic -> Target Day -> Goal Type.
 */
import React, { useState, useMemo, useEffect } from "react";
import { X, Sparkles, Plus, BookOpen, Target, Calendar, GraduationCap } from "lucide-react";
import { CURRICULUM_DATABASE } from "../../curriculum/curriculumData";
import { PlannerGoalType } from "./plannerCoverageTypes";

interface AddCustomGoalModalProps {
  isOpen: boolean;
  onClose: () => void;
  subject: string;
  defaultDayIndex?: number;
  isEnglish?: boolean;
  onAddGoal: (goal: {
    subject?: string;
    chapter: string;
    topic: string;
    targetDay: number;
    goalType: PlannerGoalType;
    notes?: string;
  }) => void;
}

export interface SubjectOption {
  id: string;
  name: string;
  nameHi: string;
  icon: string;
}

const PRESET_SUBJECTS: SubjectOption[] = [
  { id: "mathematics", name: "Mathematics", nameHi: "गणित", icon: "📐" },
  { id: "science", name: "Science (Class 10)", nameHi: "विज्ञान (कक्षा 10)", icon: "🔬" },
  { id: "physics", name: "Physics", nameHi: "भौतिक विज्ञान", icon: "⚡" },
  { id: "chemistry", name: "Chemistry", nameHi: "रसायन विज्ञान", icon: "🧪" },
  { id: "biology", name: "Biology", nameHi: "जीव विज्ञान", icon: "🧬" },
];

const DAY_NAMES_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const DAY_NAMES_HI = ["सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार"];

export const AddCustomGoalModal: React.FC<AddCustomGoalModalProps> = ({
  isOpen,
  onClose,
  subject,
  defaultDayIndex = 0,
  isEnglish = false,
  onAddGoal,
}) => {
  // Determine matching preset from subject prop or default to Mathematics
  const initialPreset = useMemo(() => {
    const sNorm = (subject || "").toLowerCase();
    const found = PRESET_SUBJECTS.find((p) => p.name.toLowerCase() === sNorm || p.id === sNorm);
    return found ? found.name : subject || "Mathematics";
  }, [subject]);

  const [selectedSubject, setSelectedSubject] = useState<string>(initialPreset);
  const [customSubjectInput, setCustomSubjectInput] = useState<string>("");
  const [isCustomSubjectMode, setIsCustomSubjectMode] = useState<boolean>(false);

  // Sync selectedSubject whenever subject prop changes
  useEffect(() => {
    setSelectedSubject(initialPreset);
  }, [initialPreset]);

  const effectiveSubject = isCustomSubjectMode
    ? customSubjectInput.trim() || (isEnglish ? "General Studies" : "सामान्य विषय")
    : selectedSubject;

  // Curriculum chapters dynamically matching the chosen subject
  const availableChapters = useMemo(() => {
    const subjNorm = effectiveSubject.toLowerCase();
    const isMath =
      subjNorm.includes("math") ||
      subjNorm.includes("गणित") ||
      subjNorm.includes("algebra") ||
      subjNorm.includes("geometry");
    const isScienceClass10 =
      subjNorm.includes("science") ||
      subjNorm.includes("विज्ञान") ||
      subjNorm.includes("class 10");
    const isPhys = subjNorm.includes("phys") || subjNorm.includes("भौतिक");
    const isChem = subjNorm.includes("chem") || subjNorm.includes("रसायन");
    const isBio = subjNorm.includes("bio") || subjNorm.includes("जीव");

    let matches = CURRICULUM_DATABASE.filter((ch) => {
      const chSubj = ch.subject.toLowerCase();
      if (isMath) return chSubj === "mathematics";
      if (isPhys) return chSubj === "physics";
      if (isChem) return chSubj === "chemistry";
      if (isBio) return chSubj === "biology";
      if (isScienceClass10) {
        return (
          ch.grade === 10 &&
          (chSubj === "physics" || chSubj === "chemistry" || chSubj === "biology" || chSubj === "science")
        );
      }
      return chSubj.includes(subjNorm);
    });

    if (matches.length === 0) matches = CURRICULUM_DATABASE;
    return matches;
  }, [effectiveSubject]);

  const [selectedChapterTitle, setSelectedChapterTitle] = useState<string>(
    availableChapters[0]?.title || "Quadratic Equations"
  );
  const [customChapterInput, setCustomChapterInput] = useState<string>("");
  const [isCustomChapterMode, setIsCustomChapterMode] = useState<boolean>(false);

  // Subtopics for the selected chapter
  const currentChapterSubtopics = useMemo(() => {
    const ch = availableChapters.find((c) => c.title === selectedChapterTitle);
    return ch?.subtopics || [];
  }, [availableChapters, selectedChapterTitle]);

  const [selectedTopicTitle, setSelectedTopicTitle] = useState<string>(
    currentChapterSubtopics[0]?.title || ""
  );
  const [customTopicInput, setCustomTopicInput] = useState<string>("");
  const [isCustomTopicMode, setIsCustomTopicMode] = useState<boolean>(false);

  // When availableChapters updates due to subject change, automatically reset chapter and topic
  useEffect(() => {
    if (availableChapters.length > 0) {
      setSelectedChapterTitle(availableChapters[0].title);
      if (availableChapters[0].subtopics?.[0]) {
        setSelectedTopicTitle(availableChapters[0].subtopics[0].title);
      } else {
        setSelectedTopicTitle("");
      }
    }
  }, [availableChapters]);

  const [targetDay, setTargetDay] = useState<number>(defaultDayIndex);
  const [goalType, setGoalType] = useState<PlannerGoalType>("practice");
  const [notes, setNotes] = useState<string>("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalChapter = isCustomChapterMode
      ? customChapterInput.trim() || (isEnglish ? "Custom Chapter" : "कस्टम अध्याय")
      : selectedChapterTitle;
    const finalTopic = isCustomTopicMode
      ? customTopicInput.trim() || (isEnglish ? "Custom Topic Goal" : "कस्टम लक्ष्य")
      : selectedTopicTitle || customTopicInput.trim() || (isEnglish ? "Target Concept" : "लक्ष्य कॉन्सेप्ट");

    onAddGoal({
      subject: effectiveSubject,
      chapter: finalChapter,
      topic: finalTopic,
      targetDay,
      goalType,
      notes: notes.trim(),
    });

    onClose();
  };

  const dayNames = isEnglish ? DAY_NAMES_EN : DAY_NAMES_HI;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-5 animate-fade-in text-left">
      <div className="bg-white border border-slate-200/90 rounded-t-3xl sm:rounded-2xl max-w-lg w-full flex flex-col shadow-2xl overflow-hidden text-slate-900 max-h-[90vh] sm:max-h-[85vh] animate-in slide-in-from-bottom sm:slide-in-from-bottom-0 duration-200">
        {/* Mobile Swipe Grab Handle Pill */}
        <div className="pt-2.5 pb-1 sm:hidden flex justify-center shrink-0">
          <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
        </div>

        {/* Modal Header */}
        <div className="px-4 sm:px-5 py-3 sm:py-4 bg-white border-b border-slate-200/80 flex items-center justify-between shrink-0">
          <div className="space-y-0.5 min-w-0 pr-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[10px] font-mono font-black uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                {effectiveSubject} • {isEnglish ? "Custom Plan" : "कस्टम योजना"}
              </span>
              <span className="text-[11px] font-mono text-slate-500 font-bold">
                {dayNames[targetDay]}
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-extrabold text-slate-900 truncate flex items-center gap-1.5 mt-0.5">
              <Target className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{isEnglish ? "Add Custom Study Goal" : "नया अध्ययन लक्ष्य जोड़ें"}</span>
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 transition-colors cursor-pointer active:scale-90"
            title={isEnglish ? "Close" : "बंद करें"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body with Smooth Overscroll Containment */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4 overflow-y-auto flex-1 overscroll-contain">
          {/* Step 1: Select Subject */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <label className="flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isEnglish ? "1. Select Subject" : "1. विषय चुनें"}</span>
              </label>
              <button
                type="button"
                onClick={() => {
                  const nextMode = !isCustomSubjectMode;
                  setIsCustomSubjectMode(nextMode);
                  if (nextMode) {
                    setIsCustomChapterMode(true);
                    setIsCustomTopicMode(true);
                  }
                }}
                className="text-[10.5px] font-mono font-bold text-indigo-600 hover:underline cursor-pointer py-1"
              >
                {isCustomSubjectMode
                  ? (isEnglish ? "Select from Presets" : "सामान्य विषयों से चुनें")
                  : (isEnglish ? "+ Other Subject" : "+ अन्य विषय")}
              </button>
            </div>

            {isCustomSubjectMode ? (
              <input
                type="text"
                value={customSubjectInput}
                onChange={(e) => setCustomSubjectInput(e.target.value)}
                placeholder={isEnglish ? "Enter subject name (e.g. English, Social Science)..." : "विषय का नाम लिखें (उदा. English, सामाजिक विज्ञान)..."}
                required
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 shadow-2xs font-medium"
              />
            ) : (
              <select
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  setIsCustomChapterMode(false);
                  setIsCustomTopicMode(false);
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 font-sans shadow-2xs font-semibold"
              >
                {PRESET_SUBJECTS.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.icon} {isEnglish ? s.name : s.nameHi}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Step 2: Select Chapter */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <label className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isEnglish ? "2. Select Chapter" : "2. अध्याय चुनें"}</span>
              </label>
              <button
                type="button"
                onClick={() => setIsCustomChapterMode(!isCustomChapterMode)}
                className="text-[10.5px] font-mono font-bold text-indigo-600 hover:underline cursor-pointer py-1"
              >
                {isCustomChapterMode
                  ? (isEnglish ? "Select from Syllabus" : "पाठ्यक्रम से चुनें")
                  : (isEnglish ? "+ Type Custom Chapter" : "+ अन्य अध्याय लिखें")}
              </button>
            </div>

            {isCustomChapterMode ? (
              <input
                type="text"
                value={customChapterInput}
                onChange={(e) => setCustomChapterInput(e.target.value)}
                placeholder={isEnglish ? "Enter chapter name (e.g. Surface Areas)..." : "अध्याय का नाम लिखें..."}
                required
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 shadow-2xs font-medium"
              />
            ) : (
              <select
                value={selectedChapterTitle}
                onChange={(e) => {
                  setSelectedChapterTitle(e.target.value);
                  const ch = availableChapters.find((c) => c.title === e.target.value);
                  if (ch?.subtopics?.[0]) {
                    setSelectedTopicTitle(ch.subtopics[0].title);
                  }
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 font-sans shadow-2xs"
              >
                {availableChapters.map((ch) => (
                  <option key={ch.id} value={ch.title}>
                    {ch.chapterNumber ? `Ch ${ch.chapterNumber}: ` : ""}{ch.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Step 3: Select Topic */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <label className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#796AEF]" />
                <span>{isEnglish ? "3. Select Topic / Concept" : "3. विषय / कॉन्सेप्ट चुनें"}</span>
              </label>
              <button
                type="button"
                onClick={() => setIsCustomTopicMode(!isCustomTopicMode)}
                className="text-[10.5px] font-mono font-bold text-indigo-600 hover:underline cursor-pointer py-1"
              >
                {isCustomTopicMode
                  ? (isEnglish ? "Select from Chapter" : "अध्याय से चुनें")
                  : (isEnglish ? "+ Type Custom Topic" : "+ अन्य टॉपिक लिखें")}
              </button>
            </div>

            {isCustomTopicMode || currentChapterSubtopics.length === 0 ? (
              <input
                type="text"
                value={customTopicInput}
                onChange={(e) => setCustomTopicInput(e.target.value)}
                placeholder={isEnglish ? "Enter specific topic or problem..." : "विशिष्ट टॉपिक या प्रश्न लिखें..."}
                required
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 shadow-2xs font-medium"
              />
            ) : (
              <select
                value={selectedTopicTitle}
                onChange={(e) => setSelectedTopicTitle(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 font-sans shadow-2xs"
              >
                {currentChapterSubtopics.map((sub) => (
                  <option key={sub.id} value={sub.title}>
                    {sub.title}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Step 4: Target Day Selection */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-1 text-xs font-bold text-slate-700">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isEnglish ? "4. Target Day of the Week" : "4. अध्ययन का दिन"}</span>
            </label>
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {dayNames.map((dName, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setTargetDay(idx)}
                  className={`min-h-[38px] py-1.5 px-0.5 rounded-xl text-[10.5px] sm:text-xs font-mono font-bold transition-all cursor-pointer text-center select-none active:scale-95 ${
                    targetDay === idx
                      ? "bg-[#067A5B] text-white shadow-xs font-extrabold ring-2 ring-emerald-200"
                      : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                  }`}
                >
                  {dName.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>

          {/* Step 5: Goal Type */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              {isEnglish ? "5. Type of Goal" : "5. लक्ष्य का प्रकार"}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setGoalType("learn")}
                className={`min-h-[58px] p-2.5 rounded-xl border text-left transition-all cursor-pointer active:scale-95 ${
                  goalType === "learn"
                    ? "bg-indigo-50 border-indigo-400 text-indigo-950 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="text-xs font-bold">📖 {isEnglish ? "Learn Theory" : "नया पाठ पढ़ना"}</div>
                <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                  {isEnglish ? "Read chapter, understand core laws" : "कॉन्सेप्ट व मूल परिभाषाएं समझें"}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setGoalType("practice")}
                className={`min-h-[58px] p-2.5 rounded-xl border text-left transition-all cursor-pointer active:scale-95 ${
                  goalType === "practice"
                    ? "bg-emerald-50 border-emerald-400 text-emerald-950 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="text-xs font-bold">✍️ {isEnglish ? "Problem Practice" : "प्रश्न अभ्यास"}</div>
                <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                  {isEnglish ? "Solve numericals & exercise questions" : "न्यूमेरिकल व एनसीईआरटी अभ्यास"}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setGoalType("revision")}
                className={`min-h-[58px] p-2.5 rounded-xl border text-left transition-all cursor-pointer active:scale-95 ${
                  goalType === "revision"
                    ? "bg-amber-50 border-amber-400 text-amber-950 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="text-xs font-bold">🧠 {isEnglish ? "Memory Revision" : "विस्मृति दोहराव"}</div>
                <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                  {isEnglish ? "Spaced flashcards & formula anchors" : "फॉर्मूले व मुख्य नोट्स का रिवीज़न"}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setGoalType("exam_prep")}
                className={`min-h-[58px] p-2.5 rounded-xl border text-left transition-all cursor-pointer active:scale-95 ${
                  goalType === "exam_prep"
                    ? "bg-rose-50 border-rose-400 text-rose-950 font-bold shadow-2xs"
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="text-xs font-bold">🎯 {isEnglish ? "Exam / Speed Test" : "परीक्षा टेस्ट"}</div>
                <div className="text-[10px] text-slate-500 font-sans mt-0.5">
                  {isEnglish ? "Timed speed drill, previous year pyqs" : "स्पीड स्प्रिंट व बोर्ड मॉडल प्रश्न"}
                </div>
              </button>
            </div>
          </div>

          {/* Step 6: Optional Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">
              {isEnglish ? "6. Notes / Specific Target (Optional)" : "6. नोट्स / विशिष्ट लक्ष्य (वैकल्पिक)"}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={isEnglish ? "e.g. Complete Exercise 4.2 questions 1 to 5" : "उदा. प्रश्नावली 4.2 के प्रश्न 1 से 5 तक हल करें"}
              className="w-full min-h-[44px] px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-hidden focus:border-emerald-500 shadow-2xs font-medium"
            />
          </div>

          {/* Modal Footer (Sticky or Bottom Pinned) */}
          <div className="pt-3 pb-2 sm:pb-0 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-2 sm:gap-2.5 border-t border-slate-100 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 min-h-[46px] text-xs font-bold font-mono text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer text-center active:scale-95"
            >
              {isEnglish ? "Cancel" : "रद्द करें"}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 min-h-[48px] bg-[#067A5B] hover:bg-[#056E52] active:scale-95 text-white text-xs sm:text-sm font-extrabold rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isEnglish ? "Add to Study Plan 🚀" : "टाइमटेबल में जोड़ें 🚀"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
