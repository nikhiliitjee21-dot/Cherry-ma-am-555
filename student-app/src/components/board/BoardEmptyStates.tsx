/**
 * BoardEmptyStates.tsx
 * Clean placeholder and preparation states for syllabus, loading, and document sync.
 * Fully synchronized with active language script (Bengali, Hindi, Odia, Marathi, English).
 * Strict < 300 LOC.
 */

import React from "react";
import { BookOpen } from "lucide-react";
import { cleanTopicHeader } from "../../utils/boardFilter";
import { useLanguage } from "../../context/LanguageContext";
import { getPreClassText, getLocalizedSubject } from "./hub/preClassLocalization";
import { localizeTopicTitle } from "./hub/topicLocalization";

interface BoardReadyPreClassProps {
  topics: string[];
  activeTopicIndex: number;
  detectedSubject?: string;
  isLightBg?: boolean;
  onWakeUp?: () => void;
}

export const BoardReadyPreClass: React.FC<BoardReadyPreClassProps> = ({
  topics,
  activeTopicIndex,
  detectedSubject,
  isLightBg,
  onWakeUp,
}) => {
  const { t: translate, language } = useLanguage();
  const preClassText = getPreClassText(language);
  const localizedSubject = getLocalizedSubject(detectedSubject, language);

  const localizedBadge =
    language === "bn"
      ? "🎓 বোর্ড প্রস্তুত"
      : language === "hi"
        ? "🎓 बोर्ड तैयार है"
        : language === "or"
          ? "🎓 ବୋର୍ଡ ପ୍ରସ୍ତୁତ"
          : language === "mr"
            ? "🎓 फळा तयार आहे"
            : "🎓 Board Ready";

  const defaultTitle =
    language === "bn"
      ? "আপলোড করা সিলেবাস"
      : language === "hi"
        ? "अपलोड किया गया सिलेबस"
        : language === "or"
          ? "ଅପଲୋଡ୍ ହୋଇଥିବା ପାଠ୍ୟକ୍ରମ"
          : language === "mr"
            ? "अपलोड केलेला अभ्यासक्रम"
            : "Uploaded Syllabus";

  const subtitle =
    language === "bn"
      ? "সিলেবাস চেরি ম্যামের স্মৃতিতে লোড করা হয়েছে! আপনার লাইভ ইন্টারঅ্যাক্টিভ ক্লাস শুরু করতে নিচে ক্লিক করুন।"
      : language === "hi"
        ? "सिलेबस चेरी मैम की मेमोरी में लोड है! अपना लाइव इंटरैक्टिव पाठ शुरू करने के लिए नीचे क्लिक करें।"
        : language === "or"
          ? "ସିଲାବସ୍ ଚେରି ମ୍ୟାଡାମଙ୍କ ମେମୋରୀରେ ଲୋଡ୍ ହୋଇଛି! ନିଜର ଲାଇଭ୍ କ୍ଲାସ୍ ଆରମ୍ଭ ପାଇଁ ତଳେ କ୍ଲିକ୍ କରନ୍ତୁ।"
          : language === "mr"
            ? "अभ्यासक्रम चेरी मॅडमच्या मेमरीमध्ये लोड झाला आहे! आपला लाईव्ह वर्ग सुरू करण्यासाठी खाली क्लिक करा."
            : "Syllabus is loaded in Cherry Ma'am's memory! Click below to start your live interactive lesson. She will explain live and write chalkboard notes step-by-step.";

  return (
    <div
      className={`w-full max-w-2xl mx-auto py-8 px-6 rounded-2xl text-center space-y-5 shadow-sm animate-chalk-fade my-6 ${
        isLightBg ? "bg-white border border-[#EFF1F5]" : "bg-black/40 border border-white/15"
      }`}
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] font-mono text-[11px] uppercase font-bold tracking-wider">
        <span className="w-2 h-2 rounded-full bg-[#796AEF] animate-ping" />
        <span>{localizedBadge}</span>
      </div>

      <div className="space-y-2">
        <h3 className={`text-lg md:text-xl font-black font-sans tracking-wide ${isLightBg ? "text-[#1E293B]" : "text-white"}`}>
          {detectedSubject ? `${localizedSubject} • ` : ""}
          {localizeTopicTitle(topics[activeTopicIndex] || "", language, detectedSubject, activeTopicIndex) || defaultTitle}
        </h3>
        <p className={`text-[13px] font-sans max-w-md mx-auto leading-relaxed ${isLightBg ? "text-[#4A4E5A]" : "text-zinc-300"}`}>
          {subtitle}
        </p>
      </div>

      {topics.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 max-w-lg mx-auto">
          {topics.map((t, tIdx) => {
            const tHeader = localizeTopicTitle(t, language, detectedSubject, tIdx);
            return (
              <span
                key={tIdx}
                className={`px-2.5 py-1 rounded-lg text-[10.5px] sm:text-[11px] font-sans font-bold border ${
                  tIdx === activeTopicIndex
                    ? "bg-[#796AEF]/15 border-[#796AEF]/35 text-[#796AEF]"
                    : isLightBg
                      ? "bg-[#F6F7FB] border-[#EFF1F5] text-[#4A4E5A]"
                      : "bg-white/10 border-white/10 text-zinc-300"
                }`}
              >
                {preClassText.partsLabel(tIdx + 1)}: {tHeader.length > 25 ? tHeader.substring(0, 25) + "..." : tHeader}
              </span>
            );
          })}
        </div>
      )}

      {onWakeUp && (
        <div className="pt-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onWakeUp();
            }}
            className="px-6 py-3 bg-[#796AEF] hover:bg-[#6858e0] text-white font-black font-sans text-xs tracking-wider uppercase rounded-xl shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer inline-flex items-center gap-2 relative z-10 pointer-events-auto"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>▶ {translate("startClass") || "START CLASS"} 🎙️🎓</span>
          </button>
        </div>
      )}
    </div>
  );
};

interface BoardConnectingStateProps {
  isLightBg?: boolean;
}

export const BoardConnectingState: React.FC<BoardConnectingStateProps> = ({ isLightBg }) => {
  const { t: translate, language } = useLanguage();

  const phaseOneNotice =
    language === "bn"
      ? "পর্ব ১ প্রস্তুত করা হচ্ছে: ইন্টারঅ্যাক্টিভ রহস্য ও লাইভ ব্ল্যাকবোর্ড নোটস"
      : language === "hi"
        ? "फेज १ तैयार किया जा रहा है: इंटरैक्टिव मिस्ट्री और लाइव ब्लैकबोर्ड नोट्स"
        : language === "or"
          ? "ଫେଜ୍ ୧ ପ୍ରସ୍ତୁତ ହେଉଛି: ଇଣ୍ଟରାକ୍ଟିଭ୍ ରହସ୍ୟ ଓ ଲାଇଭ୍ ବ୍ଲାକବୋର୍ଡ ନୋଟ୍ସ"
          : language === "mr"
            ? "टप्पा १ तयार होत आहे: परस्परसंवादी रहस्य आणि थेट फळा नोट्स"
            : "Setting up Phase 1: Interactive Mystery Hook & Live Chalkboard Notes";

  return (
    <div
      className={`w-full max-w-xl mx-auto py-10 px-6 rounded-2xl text-center space-y-3 shadow-sm animate-pulse my-6 ${
        isLightBg ? "bg-white border border-[#EFF1F5]" : "bg-black/40 border border-white/15"
      }`}
    >
      <div className="w-10 h-10 rounded-full bg-[#796AEF]/10 border border-[#796AEF]/20 flex items-center justify-center mx-auto text-[#796AEF] font-mono text-lg">
        ✍️
      </div>
      <div className="space-y-1">
        <p className="text-[13px] font-extrabold font-sans text-[#796AEF] uppercase tracking-wider">
          {translate("connecting") || "Connecting to Cherry Ma'am..."}
        </p>
        <p className={`text-[12px] sm:text-[12.5px] font-sans ${isLightBg ? "text-[#4A4E5A]" : "text-zinc-300"}`}>
          {phaseOneNotice}
        </p>
      </div>
    </div>
  );
};

interface DocumentSyncStateProps {
  state: string;
  onWakeUp?: () => void;
}

export const DocumentSyncState: React.FC<DocumentSyncStateProps> = ({ state, onWakeUp }) => {
  const { t: translate, language } = useLanguage();

  const syncModeTitle =
    language === "bn"
      ? "📚 সিলেবাস ডকুমেন্ট সিঙ্ক মোড"
      : language === "hi"
        ? "📚 सिलेबस दस्तावेज़ सिंक मोड"
        : language === "or"
          ? "📚 ପାଠ୍ୟକ୍ରମ ଡକ୍ୟୁମେଣ୍ଟ ସିଙ୍କ୍ ମୋଡ୍"
          : language === "mr"
            ? "📚 अभ्यासक्रम दस्तऐवज सिंक मोड"
            : "📚 Syllabus Document Sync Mode";

  const syncModeDesc =
    language === "bn"
      ? "আজকের অধ্যায়গুলো চেরি ম্যামের স্মৃতিতে সিঙ্ক হয়েছে! প্রতিটি অংশ আলোচনার সাথে সাথে তিনি বোর্ডে নোট লিখবেন।"
      : language === "hi"
        ? "आज के अध्याय चेरी मैम की मेमोरी में सिंक हैं! जैसे-जैसे चर्चा होगी, मैम बोर्ड पर नोट्स लिखेंगी।"
        : language === "or"
          ? "ଆଜିର ଅଧ୍ୟାୟଗୁଡ଼ିକ ଚେରି ମ୍ୟାଡାମଙ୍କ ମେମୋରୀରେ ସିଙ୍କ୍ ହୋଇଛି! ଆଲୋଚନା ସମୟରେ ମ୍ୟାଡାମ ବୋର୍ଡରେ ନୋଟ୍ସ ଲେଖିବେ।"
          : language === "mr"
            ? "आजचे धडे चेरी मॅडमच्या मेमरीमध्ये सिंक झाले आहेत! चर्चेनुसार मॅडम फळ्यावर नोट्स लिहितील."
            : "Today's chapters are synced inside Cherry Ma'am's memory! She will write notes on this board topic-by-topic as we discuss each section.";

  const topicFlowBadge =
    language === "bn"
      ? "টপিক অনুযায়ী ব্ল্যাকবোর্ড প্রবাহ সক্রিয়"
      : language === "hi"
        ? "टॉपिक-वाइज़ ब्लैकबोर्ड प्रवाह सक्रिय"
        : language === "or"
          ? "ଟପିକ୍ ଅନୁଯାୟୀ ବ୍ଲାକବୋର୍ଡ ପ୍ରବାହ ସକ୍ରିୟ"
          : language === "mr"
            ? "घटकनिहाय फळा प्रवाह सक्रिय"
            : "Topic-wise chalkboard flow active";

  return (
    <div className="text-[#4A4E5A] py-10 space-y-5 text-center flex flex-col items-center justify-center animate-chalk-fade">
      <BookOpen className="w-14 h-14 mx-auto stroke-[1.2] opacity-40 text-[#796AEF] animate-pulse-slow" />
      <div className="space-y-1.5 font-sans text-xs tracking-widest leading-relaxed">
        <p className="font-bold uppercase text-[#796AEF]">{syncModeTitle}</p>
        <p className="text-[12.5px] text-[#4A4E5A] font-sans tracking-wide max-w-md mx-auto normal-case font-medium leading-relaxed px-4">
          {syncModeDesc}
        </p>
        <p className="text-[11px] text-[#796AEF] max-w-sm mx-auto flex items-center justify-center gap-1.5 mt-2 bg-[#796AEF]/10 border border-[#EFF1F5] py-1.5 px-3 rounded-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-pulse" />
          <span>{topicFlowBadge}</span>
        </p>
      </div>
      {state === "disconnected" && onWakeUp && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onWakeUp();
          }}
          className="px-5 py-2.5 bg-[#796AEF] hover:bg-[#6858e0] text-white font-bold font-sans text-[11px] tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-105 cursor-pointer flex items-center gap-2 relative z-10 pointer-events-auto shadow-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/80 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>▶ {translate("startClass") || "START CLASS"} 🎙️🎓</span>
        </button>
      )}
    </div>
  );
};
