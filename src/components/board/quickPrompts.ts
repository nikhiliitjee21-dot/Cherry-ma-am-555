/**
 * quickPrompts.ts
 * Localized quick prompt suggestions for digital blackboard pre-class hub.
 * Strict < 100 LOC.
 */

export const getLocalizedQuickPrompts = (lang: string, detectedSubject?: string): string[] => {
  if (lang === "bn") {
    return [
      detectedSubject === "Biology" ? "প্রাথমিক ধারণা আলোচনা করুন" : "মূল বিষয়বস্তু ব্যাখ্যা করুন",
      "বাস্তব জীবনের প্রয়োগ দেখান",
      "প্রধান সূত্রগুলির সারসংক্ষেপ লিখুন",
      "ধাপে ধাপে পড়ে বোঝান",
      "চিত্র এঁকে বোঝান"
    ];
  }
  if (lang === "hi") {
    return [
      detectedSubject === "Biology" ? "प्रारंभिक परिचय समझाइए" : "मुख्य अवधारणाएं समझाइए",
      "वास्तविक जीवन का उदाहरण दिखाइए",
      "सूत्रों का सारांश लिखें",
      "पंक्ति-दर-पंक्ति पढ़कर समझाएं",
      "चित्र बनाकर समझाएं"
    ];
  }
  if (lang === "or") {
    return [
      "ମୌଳିକ ଧାରଣା ବୁଝାନ୍ତୁ",
      "ବାସ୍ତବ ଜୀବନର ଉଦାହରଣ ଦେଖାନ୍ତୁ",
      "ସୂତ୍ର ସଂକ୍ଷେପରେ ଲେଖନ୍ତୁ",
      "ପଦକ୍ଷେପ ଅନୁଯାୟୀ ବୁଝାନ୍ତୁ",
      "ଚିତ୍ର ସହିତ ବୁଝାନ୍ତୁ"
    ];
  }
  if (lang === "mr") {
    return [
      "मूलभूत संकल्पना स्पष्ट करा",
      "दैनंदिन जीवनातील उपयोग दाखवा",
      "सूत्रांचा सारांश लिहा",
      "टप्प्याटप्प्याने समजावून सांगा",
      "आकृतीसह समजावून सांगा"
    ];
  }
  return [
    detectedSubject === "Biology" ? "Give an introductory overview" : "Explain core concepts",
    "Show real-world application",
    "Summarize key formulas",
    "Explain step-by-step",
    "Explain with diagrams"
  ];
};
