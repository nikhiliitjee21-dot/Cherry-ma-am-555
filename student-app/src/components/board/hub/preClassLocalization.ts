/**
 * preClassLocalization.ts
 * Clean localization dictionary & helpers for PreClassClassroomHub & Board empty states.
 * Fully supports Bengali, Odia, Hindi, Marathi, and English scripts.
 * Strict < 300 LOC.
 */

import { AppLanguage } from "../../../theme/typography/types";
import { convertDigits } from "./topicLocalization";

export interface PreClassTextBundle {
  classroomTitlePrefix: string;
  classroomTitleHighlight: string;
  generalSubject: string;
  partsLabel: (count: number) => string;
  thoughtHeading: string;
  nextThoughtTooltip: string;
  synthAudioTooltip: string;
  diagnosticReviewReady: string;
}

const LOCALIZED_TEXT: Record<AppLanguage, PreClassTextBundle> = {
  bn: {
    classroomTitlePrefix: "চেরি ম্যামের",
    classroomTitleHighlight: "ইন্টারেক্টিভ ক্লাসরুম",
    generalSubject: "সাধারণ বিজ্ঞান ও গণিত",
    partsLabel: (count: number) => `${convertDigits(String(count), "bn")}টি অংশ`,
    thoughtHeading: "শেখা ও আত্মোন্নয়নের অনুপ্রেরণা",
    nextThoughtTooltip: "পরবর্তী অনুপ্রেরণামূলক ভাবনা পড়ুন",
    synthAudioTooltip: "মনোযোগ বাড়াতে শান্ত আবহ সঙ্গীত চালু/বন্ধ করুন",
    diagnosticReviewReady: "উত্তরপত্র বিশ্লেষণ প্রস্তুত • পর্যালোচনার জন্য প্রস্তুত",
  },
  hi: {
    classroomTitlePrefix: "चेरी मैम की",
    classroomTitleHighlight: "इंटरैक्टिव कक्षा",
    generalSubject: "सामान्य विज्ञान और गणित",
    partsLabel: (count: number) => `${convertDigits(String(count), "hi")} भाग`,
    thoughtHeading: "सीखने और निरंतर प्रगति की प्रेरणा",
    nextThoughtTooltip: "अगला प्रेरक विचार पढ़ें",
    synthAudioTooltip: "पढ़ाई के लिए शांत बैकग्राउंड संगीत चालू/बंद करें",
    diagnosticReviewReady: "उत्तरपुस्तिका जांची गई • समीक्षा के लिए तैयार",
  },
  or: {
    classroomTitlePrefix: "ଚେରି ମ୍ୟାଡାମଙ୍କ",
    classroomTitleHighlight: "ଇଣ୍ଟରାକ୍ଟିଭ୍ କ୍ଲାସରୁମ୍",
    generalSubject: "ସାଧାରଣ ବିଜ୍ଞାନ ଓ ଗଣିତ",
    partsLabel: (count: number) => `${convertDigits(String(count), "or")}ଟି ଭାଗ`,
    thoughtHeading: "ଶିକ୍ଷା ଓ ପ୍ରଗତିର ପ୍ରେରଣା",
    nextThoughtTooltip: "ପରବର୍ତ୍ତୀ ପ୍ରେରଣାଦାୟକ ବିଚାର ପଢନ୍ତୁ",
    synthAudioTooltip: "ପାଠପଢ଼ା ପାଇଁ ଶାନ୍ତ ସଙ୍ଗୀତ ଚାଲୁ/ବନ୍ଦ କରନ୍ତୁ",
    diagnosticReviewReady: "ଉତ୍ତରଖାତା ବିଶ୍ଳେଷଣ ପ୍ରସ୍ତୁତ • ପୁନର୍ନିରୀକ୍ଷଣ ପାଇଁ ପ୍ରସ୍ତୁତ",
  },
  mr: {
    classroomTitlePrefix: "चेरी मॅडमचा",
    classroomTitleHighlight: "परस्परसंवादी वर्ग",
    generalSubject: "सामान्य विज्ञान आणि गणित",
    partsLabel: (count: number) => `${convertDigits(String(count), "mr")} भाग`,
    thoughtHeading: "शिकण्याची आणि प्रगतीची प्रेरणा",
    nextThoughtTooltip: "पुढील प्रेरक विचार वाचा",
    synthAudioTooltip: "अभ्यासासाठी शांत संगीत सुरू/बंद करा",
    diagnosticReviewReady: "उत्तरपत्रिका तपासली गेली • पुनरावलोकनासाठी तयार",
  },
  en: {
    classroomTitlePrefix: "Cherry Ma'am's",
    classroomTitleHighlight: "Interactive Classroom",
    generalSubject: "General Science / Maths",
    partsLabel: (count: number) => `${count} ${count === 1 ? "Part" : "Parts"}`,
    thoughtHeading: "Inspiration for Learning & Growth",
    nextThoughtTooltip: "Read another motivational thought",
    synthAudioTooltip: "Toggle study-friendly relaxing synth background sound",
    diagnosticReviewReady: "Work Copy Diagnosed • Ready for Review",
  },
};

export const SUBJECT_TRANSLATIONS: Record<string, Record<AppLanguage, string>> = {
  biology: {
    bn: "জীববিজ্ঞান (উদ্ভিদ ও প্রাণী)",
    hi: "जीव विज्ञान (वनस्पति + प्राणि)",
    or: "ଜୀବବିଜ୍ଞାନ (ଉଦ୍ଭିଦ ଓ ପ୍ରାଣୀ)",
    mr: "जीवशास्त्र (वनस्पती + प्राणी)",
    en: "Biology (Botany + Zoology)",
  },
  physics: {
    bn: "পদার্থবিজ্ঞান",
    hi: "भौतिक विज्ञान",
    or: "ପଦାର୍ଥ ବିଜ୍ଞାନ",
    mr: "भौतिकशास्त्र",
    en: "Physics",
  },
  chemistry: {
    bn: "রসায়ন বিজ্ঞান",
    hi: "रसायन विज्ञान",
    or: "ରସାୟନ ବିଜ୍ଞାନ",
    mr: "रसायनशास्त्र",
    en: "Chemistry",
  },
  mathematics: {
    bn: "গণিত ও বীজগণিত",
    hi: "गणित और बीजगणित",
    or: "ଗଣିତ",
    mr: "गणित",
    en: "Mathematics",
  },
  maths: {
    bn: "গণিত",
    hi: "गणित",
    or: "ଗଣିତ",
    mr: "गणित",
    en: "Maths",
  },
  science: {
    bn: "বিজ্ঞান",
    hi: "विज्ञान",
    or: "ବିଜ୍ଞାନ",
    mr: "विज्ञान",
    en: "Science",
  },
};

export function getLocalizedSubject(rawSubject: string | undefined, lang: AppLanguage): string {
  if (!rawSubject || rawSubject.trim() === "") {
    return LOCALIZED_TEXT[lang]?.generalSubject || LOCALIZED_TEXT.en.generalSubject;
  }
  const lower = rawSubject.toLowerCase();
  for (const [key, mapping] of Object.entries(SUBJECT_TRANSLATIONS)) {
    if (lower.includes(key)) {
      return mapping[lang] || mapping.en;
    }
  }
  return rawSubject;
}

export function getPreClassText(lang: AppLanguage): PreClassTextBundle {
  return LOCALIZED_TEXT[lang] || LOCALIZED_TEXT.en;
}
