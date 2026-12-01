/**
 * Multilingual & Hinglish Internationalization (i18n) Engine
 */

export interface Translations {
  [key: string]: string;
}

const baseEnglish: Translations = {
  startClass: "Start Class",
  connecting: "Connecting...",
  navSyllabus: "Syllabus",
  navClassroom: "Classroom",
  navBattle: "Battle",
  navLab: "Lab",
  navAccount: "Account",
  walkthrough1Title: "1-on-1 Socratic AI Teacher",
  walkthrough1Subtitle: "Interactive live voice chalkboard learning tailored to your pace",
  walkthrough2Title: "Interactive STEM Virtual Lab",
  walkthrough2Subtitle: "Simulate physics, chemistry, and biology experiments in real-time",
  walkthrough3Title: "10-Year PYQ Exam Radar",
  walkthrough3Subtitle: "80/20 frequency analysis, weightage heatmaps, and predicted papers",
  phaseIntro: "Introduction",
  phaseConcept: "Concept",
  phaseExample: "Example",
  phaseDoubt: "Doubt Solving",
  phaseTransition: "Next Topic",
  quickDoubt: "Quick Doubt",
  askDoubtTitle: "Ask a Doubt",
  askDoubtSubtitle: "Speak or type your question for instant explanation",
  closeBtn: "Close",
  doubtSentTitle: "Doubt Sent!",
  doubtSentSubtitle: "Cherry Ma'am is synthesizing your answer on the chalkboard",
  quickSuggestions: "Quick Questions",
  doubtPlaceholder: "Type your doubt here...",
  sendBtn: "Send",
  pressEnterToSend: "Press Enter to Send",
  nonInterruptingVoice: "Voice synthesis active",
  createProfileTitle: "Create Your Student Profile",
  enrollmentSubtitle: "Set up your personalized academic journey",
  studentNameLabel: "Student Name",
  pickAvatar: "Pick Avatar",
  namePlaceholder: "Enter your full name",
  targetClassLabel: "Class / Grade",
  eduBoardLabel: "Board",
  languageLabel: "Learning Language",
  trustBadge: "Secured by Google Auth & Official UPI 2.0 Integration",
  enterNamePrompt: "Please enter your valid name.",
};

const baseHindi: Translations = {
  startClass: "क्लास शुरू करें",
  connecting: "कनेक्ट हो रहा है...",
  navSyllabus: "सिलेबस",
  navClassroom: "कक्षा",
  navBattle: "बैटल",
  navLab: "साइंस लैब",
  navAccount: "प्रोफ़ाइल",
  walkthrough1Title: "१-ऑन-१ सोक्रेटिक एआई शिक्षक",
  walkthrough1Subtitle: "लाइव आवाज और इंटरैक्टिव ब्लैकबोर्ड के साथ सीखें",
  walkthrough2Title: "इंटरैक्टिव विज्ञान वर्चुअल लैब",
  walkthrough2Subtitle: "भौतिक, रसायन और जीव विज्ञान के प्रयोग लाइव देखें",
  walkthrough3Title: "१०-वर्षीय परीक्षा रडार",
  walkthrough3Subtitle: "विगत वर्षों के महत्वपूर्ण प्रश्न और अनुमानित पेपर",
  phaseIntro: "परिचय एवं शुरुआत",
  phaseConcept: "मुख्य अवधारणा",
  phaseExample: "उदाहरण",
  phaseDoubt: "डाउट समाधान",
  phaseTransition: "अगला विषय",
  quickDoubt: "डाउट पूछें",
  askDoubtTitle: "डाउट पूछें",
  askDoubtSubtitle: "चेरी मैम से तुरंत समझें",
  closeBtn: "बंद करें",
  doubtSentTitle: "डाउट भेजा गया!",
  doubtSentSubtitle: "चेरी मैम ब्लैकबोर्ड पर समझा रही हैं",
  quickSuggestions: "सुझाव",
  doubtPlaceholder: "अपना डाउट यहाँ लिखें...",
  sendBtn: "भेजें",
  pressEnterToSend: "भेजने के लिए दबाएं",
  nonInterruptingVoice: "वॉइस सक्रिय है",
  createProfileTitle: "विद्यार्थी प्रोफ़ाइल बनाएं",
  enrollmentSubtitle: "अपनी अध्ययन यात्रा शुरू करें",
  studentNameLabel: "विद्यार्थी का नाम",
  pickAvatar: "अवतार चुनें",
  namePlaceholder: "अपना पूरा नाम दर्ज करें",
  targetClassLabel: "कक्षा / श्रेणी",
  eduBoardLabel: "शिक्षा बोर्ड",
  languageLabel: "माध्यम / भाषा",
  trustBadge: "सुरक्षित प्रमाणीकरण द्वारा संरक्षित",
  enterNamePrompt: "कृपया अपना सही नाम दर्ज करें।",
};

const baseBengali: Translations = {
  startClass: "ক্লাস শুরু করুন",
  connecting: "সংযুক্ত হচ্ছে...",
  navSyllabus: "সিলেবাস",
  navClassroom: "শ্রেণিকক্ষ",
  navBattle: "ব্যাটল",
  navLab: "সায়েন্স ল্যাব",
  navAccount: "প্রোফাইল",
  walkthrough1Title: "১-অন-১ সোক্র্যাটিক এআই শিক্ষক",
  walkthrough1Subtitle: "লাইভ ভয়েস এবং ব্ল্যাকবোর্ডের সাথে শিখুন",
  walkthrough2Title: "ভার্চুয়াল সায়েন্স ল্যাব",
  walkthrough2Subtitle: "পদার্থ, রসায়ন এবং জীববিজ্ঞানের পরীক্ষা লাইভ দেখুন",
  walkthrough3Title: "১০ বছরের পরীক্ষার বিশ্লেষণ",
  walkthrough3Subtitle: "পূর্ববর্তী বছরের গুরুত্বপূর্ণ প্রশ্ন ও সম্ভাব্য প্রশ্নপত্র",
  phaseIntro: "ভূমিকা ও সূচনা",
  phaseConcept: "মূল ধারণা",
  phaseExample: "উদাহরণ",
  phaseDoubt: "ডাউট সমাধান",
  phaseTransition: "পরবর্তী বিষয়",
  quickDoubt: "প্রশ্ন করুন",
  askDoubtTitle: "প্রশ্ন করুন",
  askDoubtSubtitle: "চেরি ম্যামের কাছে বুঝে নিন",
  closeBtn: "বন্ধ করুন",
  doubtSentTitle: "প্রশ্ন পাঠানো হয়েছে!",
  doubtSentSubtitle: "চেরি ম্যাম ব্ল্যাকবোর্ডে বোঝাচ্ছেন",
  quickSuggestions: "পরামর্শ",
  doubtPlaceholder: "আপনার প্রশ্ন এখানে লিখুন...",
  sendBtn: "পাঠান",
  pressEnterToSend: "পাঠাতে টিপুন",
  nonInterruptingVoice: "ভয়েস চালু আছে",
  createProfileTitle: "শিক্ষার্থীর প্রোফাইল তৈরি করুন",
  enrollmentSubtitle: "আপনার পড়াশোনার বিবরণ সেট করুন",
  studentNameLabel: "শিক্ষার্থীর নাম",
  pickAvatar: "অবতার বেছে নিন",
  namePlaceholder: "আপনার পুরো নাম লিখুন",
  targetClassLabel: "শ্রেণি",
  eduBoardLabel: "বোর্ড",
  languageLabel: "পড়ার ভাষা",
  trustBadge: "নিরাপদ প্রমাণীকরণ দ্বারা সুরক্ষিত",
  enterNamePrompt: "অনুগ্রহ করে আপনার সঠিক নাম লিখুন।",
};

const baseOdia: Translations = {
  startClass: "କ୍ଲାସ୍ ଆରମ୍ଭ କରନ୍ତୁ",
  connecting: "ସଂଯୋଗ ହେଉଛି...",
  navSyllabus: "ପାଠ୍ୟକ୍ରମ",
  navClassroom: "ଶ୍ରେଣୀଗୃହ",
  navBattle: "ବ୍ୟାଟଲ୍",
  navLab: "ସାଇନ୍ସ ଲ୍ୟାବ୍",
  navAccount: "ପ୍ରୋଫାଇଲ୍",
  walkthrough1Title: "୧-ଅନ୍-୧ ସୋକ୍ରାଟିକ୍ ଏଆଇ ଶିକ୍ଷକ",
  walkthrough1Subtitle: "ଲାଇଭ୍ ଭଏସ୍ ଏବଂ ବ୍ଲାକବୋର୍ଡ ସହିତ ପଢ଼ନ୍ତୁ",
  walkthrough2Title: "ବିଜ୍ଞାନ ଭର୍ଚୁଆଲ୍ ଲ୍ୟାବ୍",
  walkthrough2Subtitle: "ପଦାର୍ଥ, ରସାୟନ ଏବଂ ଜୀବବିଜ୍ଞାନ ପରୀକ୍ଷା ଦେଖନ୍ତୁ",
  walkthrough3Title: "୧୦ ବର୍ଷର ପରୀକ୍ଷା ରାଡାର୍",
  walkthrough3Subtitle: "ପୂର୍ବ ବର୍ଷର ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ ପ୍ରଶ୍ନ ଏବଂ ସମ୍ଭାବ୍ୟ ପ୍ରଶ୍ନପତ୍ର",
  phaseIntro: "ପରିଚୟ ଓ ଆରମ୍ଭ",
  phaseConcept: "ମୂଳ ଧାରଣା",
  phaseExample: "ଉଦାହରଣ",
  phaseDoubt: "ସନ୍ଦେହ ସମାଧାନ",
  phaseTransition: "ପରବର୍ତ୍ତୀ ବିଷୟ",
  quickDoubt: "ସନ୍ଦେହ ପଚାରନ୍ତୁ",
  askDoubtTitle: "ସନ୍ଦେହ ପଚାରନ୍ତୁ",
  askDoubtSubtitle: "ଚେରି ମ୍ୟାଡାମଙ୍କଠାରୁ ବୁଝନ୍ତୁ",
  closeBtn: "ବନ୍ଦ କରନ୍ତୁ",
  doubtSentTitle: "ସନ୍ଦେହ ପଠାଗଲା!",
  doubtSentSubtitle: "ଚେରି ମ୍ୟାଡାମ ବ୍ଲାକବୋର୍ଡରେ ବୁଝାଉଛନ୍ତି",
  quickSuggestions: "ପରାମର୍ଶ",
  doubtPlaceholder: "ଆପଣଙ୍କ ପ୍ରଶ୍ନ ଏଠାରେ ଲେଖନ୍ତୁ...",
  sendBtn: "ପଠାନ୍ତୁ",
  pressEnterToSend: "ପଠାଇବା ପାଇଁ ଦବାନ୍ତୁ",
  nonInterruptingVoice: "ଭଏସ୍ ସକ୍ରିୟ ଅଛି",
  createProfileTitle: "ଶିକ୍ଷାର୍ଥୀ ପ୍ରୋଫାଇଲ୍ ତିଆରି କରନ୍ତୁ",
  enrollmentSubtitle: "ନିଜର ଅଧ୍ୟୟନ ବିବରଣୀ ସେଟ୍ କରନ୍ତୁ",
  studentNameLabel: "ଶିକ୍ଷାର୍ଥୀଙ୍କ ନାମ",
  pickAvatar: "ଅବତାର ବାଛନ୍ତୁ",
  namePlaceholder: "ଆପଣଙ୍କ ସମ୍ପୂର୍ଣ୍ଣ ନାମ ଲେଖନ୍ତୁ",
  targetClassLabel: "ଶ୍ରେଣୀ",
  eduBoardLabel: "ବୋର୍ଡ",
  languageLabel: "ଭାଷା",
  trustBadge: "ସୁରକ୍ଷିତ ପ୍ରମାଣୀକରଣ ଦ୍ୱାରା ସଂରକ୍ଷିତ",
  enterNamePrompt: "ଦୟାକରି ଆପଣଙ୍କ ସଠିକ୍ ନାମ ଲେଖନ୍ତୁ।",
};

const baseMarathi: Translations = {
  startClass: "क्लास सुरू करा",
  connecting: "कनेक्ट होत आहे...",
  navSyllabus: "अभ्यासक्रम",
  navClassroom: "वर्ग",
  navBattle: "बॅटल",
  navLab: "सायन्स लॅब",
  navAccount: "प्रोफाइल",
  walkthrough1Title: "१-ऑन-१ सोक्रॅटिक एआय शिक्षक",
  walkthrough1Subtitle: "थेट आवाज आणि परस्परसंवादी फळ्यावर शिका",
  walkthrough2Title: "विज्ञान आभासी प्रयोगशाळा",
  walkthrough2Subtitle: "भौतिकशास्त्र, रसायनशास्त्र आणि जीवशास्त्राचे प्रयोग थेट पहा",
  walkthrough3Title: "१० वर्षांचा परीक्षा रडार",
  walkthrough3Subtitle: "मागील वर्षांचे महत्त्वाचे प्रश्न आणि संभाव्य प्रश्नपत्रिका",
  phaseIntro: "परिचय व सुरुवात",
  phaseConcept: "मुख्य संकल्पना",
  phaseExample: "उदाहरणे",
  phaseDoubt: "शंका निरसन",
  phaseTransition: "पुढील विषय",
  quickDoubt: "शंका विचारा",
  askDoubtTitle: "शंका विचारा",
  askDoubtSubtitle: "चेरी मॅडम यांच्याकडून समजून घ्या",
  closeBtn: "बंद करा",
  doubtSentTitle: "शंका पाठवली गेली!",
  doubtSentSubtitle: "चेरी मॅडम ब्लॅकबोर्डवर समजावत आहेत",
  quickSuggestions: "सूचना",
  doubtPlaceholder: "तुमचा प्रश्न येथे लिहा...",
  sendBtn: "पाठवा",
  pressEnterToSend: "पाठवण्यासाठी दाबा",
  nonInterruptingVoice: "आवाज सुरू आहे",
  createProfileTitle: "विद्यार्थी प्रोफाइल तयार करा",
  enrollmentSubtitle: "तुमचा शैक्षणिक प्रवास सुरू करा",
  studentNameLabel: "विद्यार्थ्याचे नाव",
  pickAvatar: "अवतार निवडा",
  namePlaceholder: "तुमचे पूर्ण नाव टाका",
  targetClassLabel: "इयत्ता",
  eduBoardLabel: "मंडळ / बोर्ड",
  languageLabel: "माध्यम / भाषा",
  trustBadge: "सुरक्षित प्रमाणीकरणाद्वारे संरक्षित",
  enterNamePrompt: "कृपया आपले योग्य नाव प्रविष्ट करा.",
};

import { AppLanguage } from "../theme/typography/types";
import { englishTranslations } from "../i18n/locales/english";
import { hindiTranslations } from "../i18n/locales/hindi";
import { bengaliTranslations } from "../i18n/locales/bengali";
import { odiaTranslations } from "../i18n/locales/odia";
import { marathiTranslations } from "../i18n/locales/marathi";
import { UiTranslations } from "../i18n/types";

const LOCALE_MAP: Record<AppLanguage, UiTranslations> = {
  en: englishTranslations,
  hi: hindiTranslations,
  bn: bengaliTranslations,
  or: odiaTranslations,
  mr: marathiTranslations,
};

const BASE_REGIONAL_MAP: Record<AppLanguage, Translations> = {
  en: baseEnglish,
  hi: baseHindi,
  bn: baseBengali,
  or: baseOdia,
  mr: baseMarathi,
};

export function resolveActiveAppLanguage(lang?: string): AppLanguage {
  if (lang) {
    const clean = lang.toLowerCase().trim();
    if (clean === "hi" || clean === "hindi") return "hi";
    if (clean === "bn" || clean === "bengali" || clean.includes("bengali") || clean.includes("bangla") || clean.includes("বাংলা")) return "bn";
    if (clean === "or" || clean === "odia" || clean === "oriya" || clean.includes("odisha") || clean.includes("ଓଡ଼ିଆ")) return "or";
    if (clean === "mr" || clean === "marathi" || clean.includes("marathi") || clean.includes("मराठी")) return "mr";
    if (clean === "en" || clean === "english") return "en";
  }
  if (typeof document !== "undefined") {
    const docLang = document.documentElement.getAttribute("data-app-lang");
    if (docLang && ["en", "hi", "bn", "or", "mr"].includes(docLang)) {
      return docLang as AppLanguage;
    }
  }
  if (typeof window !== "undefined") {
    try {
      const saved = localStorage.getItem("cherry_ui_language");
      if (saved && ["en", "hi", "bn", "or", "mr"].includes(saved)) {
        return saved as AppLanguage;
      }
    } catch {
      // ignore
    }
  }
  return "en";
}

export function getTranslations(lang?: string): Record<string, string> {
  const activeCode = resolveActiveAppLanguage(lang);
  const localeDict = LOCALE_MAP[activeCode] || englishTranslations;
  const regionalBase = BASE_REGIONAL_MAP[activeCode] || baseEnglish;
  const merged: Record<string, string> = { ...regionalBase, ...localeDict };

  // Wrap in a Proxy so missing keys don't return undefined and crash UI
  return new Proxy(merged, {
    get(target, prop: string) {
      if (prop in target) {
        return target[prop];
      }
      return String(prop)
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (str) => str.toUpperCase())
        .trim();
    },
  });
}
