/**
 * motivationalThoughtsData.ts
 * Rich multi-lingual motivational thoughts for pre-class blackboard hub.
 * Fully localized in Bengali (বাংলা), Hindi (हिंदी), Odia (ଓଡ଼ିଆ), Marathi (मराठी), and English.
 * Strict < 300 LOC.
 */

import { AppLanguage } from "../../../theme/typography/types";

export interface LocalizedMotivationalThought {
  id: string;
  icon: string;
  thoughtHi: string;
  thoughtEn: string;
  thoughtBn: string;
  thoughtOr: string;
  thoughtMr: string;
  authorHi: string;
  authorEn: string;
  authorBn: string;
  authorOr: string;
  authorMr: string;
  tagHi: string;
  tagEn: string;
  tagBn: string;
  tagOr: string;
  tagMr: string;
  // Backward compatibility fields
  author: string;
  tag: string;
}

export const MOTIVATIONAL_THOUGHTS_DATA: LocalizedMotivationalThought[] = [
  {
    id: "thought-kalam-1",
    icon: "🌟",
    thoughtBn: "সাফল্যের কোনো গোপন রহস্য নেই, এটি প্রস্তুতি, কঠোর পরিশ্রম এবং ব্যর্থতা থেকে শেখারই ফল।",
    thoughtHi: "सफलता का कोई रहस्य नहीं है, यह तैयारी, कठिन परिश्रम और असफलता से सीखने का परिणाम है।",
    thoughtOr: "ସଫଳତାର କୌଣସି ଗୋପନୀୟ ରହସ୍ୟ ନାହିଁ, ଏହା ପ୍ରସ୍ତୁତି, କଠିନ ପରିଶ୍ରମ ଏବଂ ବିଫଳତାରୁ ଶିଖିବାର ପରିଣାମ।",
    thoughtMr: "यशाचे कोणतेही रहस्य नाही, हे पूर्वतयारी, कठोर परिश्रम आणि अपयशातून शिकण्याचे फळ आहे.",
    thoughtEn: "Success is no secret. It is the result of preparation, hard work, and learning from failure.",
    authorBn: "ডঃ এ.পি.জে. আবদুল কালাম",
    authorHi: "डॉ. ए.पी.जे. अब्दुल कलाम",
    authorOr: "ଡଃ ଏ.ପି.ଜେ. ଅବଦୁଲ କଲାମ",
    authorMr: "डॉ. ए.पी.जे. अब्दुल कलाम",
    authorEn: "Dr. A.P.J. Abdul Kalam",
    author: "Dr. A.P.J. Abdul Kalam",
    tagBn: "কঠোর পরিশ্রম ও নিষ্ঠা",
    tagHi: "कठिन परिश्रम और समर्पण",
    tagOr: "କଠିନ ପରିଶ୍ରମ ଓ ସମର୍ପଣ",
    tagMr: "कठोर परिश्रम आणि समर्पण",
    tagEn: "Hard Work & Dedication",
    tag: "Hard Work & Dedication"
  },
  {
    id: "thought-vivekananda",
    icon: "🚩",
    thoughtBn: "ওঠো, জাগো এবং লক্ষ্য অর্জন না হওয়া পর্যন্ত থেমো না।",
    thoughtHi: "उठो, जागो और तब तक मत रुको जब तक लक्ष्य की प्राप्ति न हो जाए।",
    thoughtOr: "ଜାଗ୍ରତ ହୁଅ, ଉଠ ଏବଂ ଲକ୍ଷ୍ୟ ହାସଲ ନହେବା ପର୍ଯ୍ୟନ୍ତ ଅଟକି ଯାଅ ନାହିଁ।",
    thoughtMr: "उठा, जागे व्हा आणि ध्येय गाठेपर्यंत थांबू नका.",
    thoughtEn: "Arise, awake, and stop not till the goal is reached.",
    authorBn: "স্বামী বিবেকানন্দ",
    authorHi: "स्वामी विवेकानंद",
    authorOr: "ସ୍ୱାମୀ ବିବେକାନନ୍ଦ",
    authorMr: "स्वामी विवेकानंद",
    authorEn: "Swami Vivekananda",
    author: "Swami Vivekananda",
    tagBn: "একাগ্রতা ও সংকল্প",
    tagHi: "एकाग्रता और दृढ़ निश्चय",
    tagOr: "ଏକାଗ୍ରତା ଓ ଦୃଢ଼ ସଂକଳ୍ପ",
    tagMr: "एकाग्रता आणि दृढनिश्चय",
    tagEn: "Focus & Determination",
    tag: "Focus & Determination"
  },
  {
    id: "thought-ambedkar",
    icon: "📘",
    thoughtBn: "জ্ঞানই আপনার সবচেয়ে বড় শক্তি। প্রতিদিন নিজেকে ১% উন্নত করার চেষ্টা করুন!",
    thoughtHi: "ज्ञान ही आपकी सबसे बड़ी शक्ति है। हर रोज़ 1% बेहतर बनने की कोशिश करें!",
    thoughtOr: "ଜ୍ଞାନ ହିଁ ତୁମର ସବୁଠାରୁ ବଡ଼ ଶକ୍ତି। ପ୍ରତିଦିନ ନିଜକୁ ୧% ଉନ୍ନତ କରିବାକୁ ଚେଷ୍ଟା କରନ୍ତୁ!",
    thoughtMr: "ज्ञान हीच तुमची सर्वात मोठी शक्ती आहे. दररोज १% अधिक चांगले होण्याचा प्रयत्न करा!",
    thoughtEn: "Knowledge is your greatest power. Strive to be 1% better every single day!",
    authorBn: "ডঃ বি.আর. আম্বেদকর",
    authorHi: "डॉ. बी.आर. अम्बेडकर",
    authorOr: "ଡଃ ବି.ଆର୍. ଆମ୍ବେଦକର",
    authorMr: "डॉ. बी.आर. आंबेडकर",
    authorEn: "Dr. B.R. Ambedkar",
    author: "Dr. B.R. Ambedkar",
    tagBn: "জ্ঞানের শক্তি",
    tagHi: "ज्ञान की शक्ति",
    tagOr: "ଜ୍ଞାନର ଶକ୍ତି",
    tagMr: "ज्ञानाची शक्ती",
    tagEn: "Power of Knowledge",
    tag: "Power of Knowledge"
  },
  {
    id: "thought-kalam-2",
    icon: "🚀",
    thoughtBn: "স্বপ্ন সেগুলি নয় যা আমরা ঘুমানোর সময় দেখি, স্বপ্ন হলো সেগুলি যা আমাদের ঘুমাতে দেয় না।",
    thoughtHi: "सपने वो नहीं जो हम सोते हुए देखते हैं, सपने वो हैं जो हमें सोने नहीं देते।",
    thoughtOr: "ସ୍ୱପ୍ନ ସେଇଟା ନୁହେଁ ଯାହା ଆମେ ଶୋଇବା ବେଳେ ଦେଖୁ, ସ୍ୱପ୍ନ ହେଉଛି ସେଇଟା ଯାହା ଆମକୁ ଶୋଇବାକୁ ଦିଏ ନାହିଁ।",
    thoughtMr: "स्वप्ने ती नसतात जी आपण झोपेत पाहतो, स्वप्ने ती असतात जी आपल्याला झोपू देत नाहीत.",
    thoughtEn: "Dreams are not what you see in sleep, dreams are things which do not let you sleep.",
    authorBn: "ডঃ এ.পি.জে. আবদুল কালাম",
    authorHi: "डॉ. ए.पी.जे. अब्दुल कलाम",
    authorOr: "ଡଃ ଏ.ପି.ଜେ. ଅବଦୁଲ କଲାମ",
    authorMr: "डॉ. ए.पी.जे. अब्दुल कलाम",
    authorEn: "Dr. A.P.J. Abdul Kalam",
    author: "Dr. A.P.J. Abdul Kalam",
    tagBn: "উচ্চাকাঙ্ক্ষী স্বপ্ন",
    tagHi: "बड़ा सपना",
    tagOr: "ବଡ଼ ସ୍ୱପ୍ନ",
    tagMr: "मोठी स्वप्ने",
    tagEn: "Big Dreams",
    tag: "Big Dreams"
  },
  {
    id: "thought-mandela",
    icon: "🌍",
    thoughtBn: "শিক্ষা হলো সবচেয়ে শক্তিশালী হাতিয়ার যা দিয়ে আপনি বিশ্বকে পরিবর্তন করতে পারেন।",
    thoughtHi: "शिक्षा सबसे शक्तिशाली हथियार है जिससे आप दुनिया को बदल सकते हैं।",
    thoughtOr: "ଶିକ୍ଷା ହେଉଛି ସବୁଠାରୁ ଶକ୍ତିଶାଳୀ ଅସ୍ତ୍ର ଯାହା ଦ୍ୱାରା ତୁମେ ଦୁନିଆକୁ ବଦଳାଇ ପାରିବ।",
    thoughtMr: "शिक्षण हे सर्वात शक्तिशाली शस्त्र आहे ज्याचा वापर करून तुम्ही जग बदलू शकता.",
    thoughtEn: "Education is the most powerful weapon which you can use to change the world.",
    authorBn: "নেলসন ম্যান্ডেলা",
    authorHi: "नेल्सन मंडेला",
    authorOr: "ନେଲସନ ମାଣ୍ଡେଲା",
    authorMr: "नेल्सन मंडेला",
    authorEn: "Nelson Mandela",
    author: "Nelson Mandela",
    tagBn: "রূপান্তরমূলক শিক্ষা",
    tagHi: "परिवर्तनकारी शिक्षा",
    tagOr: "ପରିବର୍ତ୍ତନକାରୀ ଶିକ୍ଷା",
    tagMr: "परिवर्तनकारी शिक्षण",
    tagEn: "Transformational Education",
    tag: "Transformational Education"
  },
  {
    id: "thought-einstein",
    icon: "🔬",
    thoughtBn: "সাফল্যের পথ ছোট নয়, তবে প্রতিটি অধ্যায় আপনাকে আপনার লক্ষ্যের কাছাকাছি নিয়ে যায়।",
    thoughtHi: "सफलता का सफर छोटा नहीं होता, लेकिन हर एक अध्याय आपको आपकी मंज़िल के करीब लाता है।",
    thoughtOr: "ସଫଳତାର ଯାତ୍ରା ଛୋଟ ନୁହେଁ, କିନ୍ତୁ ପ୍ରତ୍ୟେକ ଅଧ୍ୟାୟ ତୁମକୁ ତୁମ ଲକ୍ଷ୍ୟ ନିକଟକୁ ନେଇଯାଏ।",
    thoughtMr: "यशाचा प्रवास लहान नसतो, पण प्रत्येक धडा तुम्हाला तुमच्या ध्येयाच्या जवळ नेतो.",
    thoughtEn: "The journey of success is built step-by-step. Every chapter brings you closer to your goal.",
    authorBn: "আলবার্ট আইনস্টাইন",
    authorHi: "अल्बर्ट आइंस्टीन",
    authorOr: "ଆଲବର୍ଟ ଆଇନଷ୍ଟାଇନ",
    authorMr: "अल्बर्ट आइनस्टाइन",
    authorEn: "Albert Einstein",
    author: "Albert Einstein",
    tagBn: "ধারাবাহিক অগ্রগতি",
    tagHi: "निरंतर प्रगति",
    tagOr: "ନିରନ୍ତର ଉନ୍ନତି",
    tagMr: "सातत्यपूर्ण प्रगती",
    tagEn: "Continuous Progress",
    tag: "Continuous Progress"
  },
  {
    id: "thought-proverb",
    icon: "💡",
    thoughtBn: "যে শিক্ষার্থী প্রশ্ন করে সে ৫ মিনিটের জন্য নির্বোধ মনে হতে পারে, কিন্তু যে প্রশ্ন করে না সে আজীবন অজ্ঞ থেকে যায়।",
    thoughtHi: "जो छात्र प्रश्न पूछता है वह 5 मिनट के लिए मूर्ख रहता है, लेकिन जो नहीं पूछता वह जीवन भर मूर्ख रहता है।",
    thoughtOr: "ଯେଉଁ ଛାତ୍ର ପ୍ରଶ୍ନ ପଚାରେ ସେ ୫ ମିନିଟ୍ ପାଇଁ ମୂର୍ଖ ରହେ, କିନ୍ତୁ ଯିଏ ପଚାରେ ନାହିଁ ସେ ଜୀବନସାରା ମୂର୍ଖ ରହିଯାଏ।",
    thoughtMr: "जो विद्यार्थी प्रश्न विचारतो तो ५ मिनिटांसाठी मूर्ख राहतो, पण जो विचारत नाही तो आयुष्यभर मूर्ख राहतो.",
    thoughtEn: "The student who asks a question is a fool for 5 minutes, but he who does not ask remains a fool forever.",
    authorBn: "জ্ঞানগর্ভ প্রবাদ",
    authorHi: "ज्ञानवर्धक कहावत",
    authorOr: "ଜ୍ଞାନବର୍ଦ୍ଧକ ଲୋକକଥା",
    authorMr: "ज्ञानामृत बोधवचन",
    authorEn: "Timeless Proverb",
    author: "Timeless Proverb",
    tagBn: "জিজ্ঞাসা ও শিক্ষা",
    tagHi: "जिज्ञासा और सीखना",
    tagOr: "ଜିଜ୍ଞାସା ଓ ଶିକ୍ଷା",
    tagMr: "जिज्ञासा आणि शिकणे",
    tagEn: "Curiosity & Learning",
    tag: "Curiosity & Learning"
  }
];

export function getLocalizedThought(
  item: LocalizedMotivationalThought,
  lang: AppLanguage
): { text: string; author: string; tag: string } {
  switch (lang) {
    case "bn":
      return {
        text: item.thoughtBn || item.thoughtEn,
        author: item.authorBn || item.authorEn,
        tag: item.tagBn || item.tagEn
      };
    case "hi":
      return {
        text: item.thoughtHi || item.thoughtEn,
        author: item.authorHi || item.authorEn,
        tag: item.tagHi || item.tagEn
      };
    case "or":
      return {
        text: item.thoughtOr || item.thoughtEn,
        author: item.authorOr || item.authorEn,
        tag: item.tagOr || item.tagEn
      };
    case "mr":
      return {
        text: item.thoughtMr || item.thoughtEn,
        author: item.authorMr || item.authorEn,
        tag: item.tagMr || item.tagEn
      };
    case "en":
    default:
      return {
        text: item.thoughtEn,
        author: item.authorEn,
        tag: item.tagEn
      };
  }
}
