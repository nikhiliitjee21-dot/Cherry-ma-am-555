/**
 * bootcampTeacherManifesto.ts
 * Master Teacher Persona, Syllabus Guidelines, Spoken Script, Presentation Slides,
 * and Q&A Knowledge Base for the EDURACT 5-Day Maths Bootcamp Orientation Class.
 * Teacher: Pooja Ma'am (Senior CBSE Class 10 Maths Mentor).
 * 100% Brand Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Standards: Ultra-Clean UI Pro Max, Low-Text, High-Impact Infographics.
 */

export interface TeacherProfile {
  name: string;
  salutation: string;
  role: string;
  credentials: string;
  experience: string;
  tagline: string;
  voiceConfig: {
    lang: string;
    rate: number;
    pitch: number;
  };
}

export interface SlideCardItem {
  icon: string;
  title: string;
  subtitle?: string;
  highlight?: string;
  color?: "purple" | "emerald" | "amber" | "indigo" | "rose" | "blue";
}

export interface SlideMetricBadge {
  label: string;
  value: string;
  sublabel?: string;
  accentColor?: string;
}

export interface SlideTimelineStep {
  stepNumber: number;
  duration: string;
  title: string;
  desc: string;
  badge: string;
}

export interface OrientationSlideData {
  slideType: "welcome-target" | "blueprint-data" | "deliverables-tools" | "daily-timeline" | "kickoff-action";
  heroPill: {
    icon: string;
    text: string;
    variant: "target" | "formula" | "tools" | "routine" | "launch";
  };
  headline: string;
  subheadline: string;
  metrics?: SlideMetricBadge[];
  cards?: SlideCardItem[];
  timeline?: SlideTimelineStep[];
  callout?: {
    icon: string;
    text: string;
    tag: string;
  };
}

export interface OrientationChapter {
  id: string;
  index: number;
  title: string;
  icon: string;
  timeRange: string;
  badge: string;
  headline: string;
  bulletPoints: string[];
  spokenText: string;
  slideData: OrientationSlideData;
}

export interface TeacherFAQ {
  id: string;
  question: string;
  shortAnswer: string;
  spokenAnswer: string;
  tag: string;
}

export const POOJA_MAAM_PROFILE: TeacherProfile = {
  name: "Pooja Ma'am",
  salutation: "Namaste beta!",
  role: "Senior CBSE Class 10 Maths Mentor",
  credentials: "Ex-Board Paper Evaluator · Guided 25,000+ Students to 90%+ in Maths",
  experience: "12+ Years CBSE Board Experience",
  tagline: "30 Mother Blueprints = 70+ Marks Guaranteed",
  voiceConfig: {
    lang: "hi-IN",
    rate: 0.95,
    pitch: 1.05,
  },
};

export const BOOTCAMP_ORIENTATION_CHAPTERS: OrientationChapter[] = [
  {
    id: "welcome",
    index: 1,
    title: "Welcome & Teacher Intro",
    icon: "👩‍🏫",
    timeRange: "0:00 - 0:18",
    badge: "Orientation",
    headline: "Namaste! Mai hoon aapki Maths mentor, Pooja Ma'am.",
    bulletPoints: [
      "12+ saal se CBSE Board Maths padha rahi hoon",
      "Board exam ka darr aur tension aaj se permanently khatam",
      "Agli 1 minute me samjhiye ye 5-Day Bootcamp kaise kaam karega",
    ],
    spokenText:
      "Namaste beta! Mai hoon aapki Maths mentor, Pooja Ma'am. Sabse pehle, EDURACT 5-Day Board Maths Bootcamp me aapka warm welcome! Mujhe pata hai exam paas aate hi dimaag me kitni tension hoti hai—syllabus itna bada hai, formulas bhool jate hain, aur samajh nahi aata ki kahan se shuru karein. Lekin agle 5 dino ke liye apni saari chinta mujhe de dijiye. Agle 1 minute me mai aapko batane wali hoon ki ye Bootcamp kya hai, isme aapko kya-kya milega, aur ise kaise use karke aap 70+ marks guarantee kar sakte hain.",
    slideData: {
      slideType: "welcome-target",
      heroPill: {
        icon: "🎯",
        text: "Target: 70+ / 80 Marks",
        variant: "target",
      },
      headline: "Board exam ki saari tension ab meri — 70+ guaranteed!",
      subheadline: "Agle 5 dino me 30 Mother Blueprints ke sath score lock karenge.",
      metrics: [
        { label: "Daily Routine", value: "5 Days", sublabel: "75m / Day" },
        { label: "Core Method", value: "30 Blueprints", sublabel: "CBSE Secret" },
        { label: "Mentor Impact", value: "25,000+", sublabel: "Students Guided" },
      ],
      cards: [
        {
          icon: "⚡",
          title: "Exam Panic",
          subtitle: "Bada syllabus & darr",
          color: "rose",
        },
        {
          icon: "✨",
          title: "30 Blueprints",
          subtitle: "Fixed CBSE patterns",
          color: "emerald",
        },
      ],
      callout: {
        icon: "👩‍🏫",
        text: "25,000+ Students Guided · 12+ Years CBSE Evaluator Experience",
        tag: "Guaranteed",
      },
    },
  },
  {
    id: "what-is-bootcamp",
    index: 2,
    title: "What is Bootcamp?",
    icon: "🎯",
    timeRange: "0:18 - 0:42",
    badge: "Core Philosophy",
    headline: "10 Saal ke CBSE Papers ke 30 Fixed Mother Blueprints.",
    bulletPoints: [
      "Ye koi aam lambi revision class ya boring video lecture nahi hai",
      "CBSE har saal naye questions nahi banata, fixed structures repeat hoti hain",
      "In 30 Mother Blueprints ke bahar se board paper nahi banta",
    ],
    spokenText:
      "Pehli aur sabse zaroori baat—ye koi aam revision class ya lambe YouTube lectures nahi hain. Humne pichle 10 saal ke CBSE board papers ko deeply analyze kiya, aur dekha ki CBSE har saal naye questions nahi banata! Har chapter me sirf 2 se 3 aisi fixed problem structures hoti hain jinhe hum Mother Blueprints kehte hain. Agar aap in 30 Mother Blueprints par pakad bana lete hain, toh board paper ka lagbhag har numerical aap pehle se pehchan lenge!",
    slideData: {
      slideType: "blueprint-data",
      heroPill: {
        icon: "🔬",
        text: "10-Year CBSE Reverse-Engineering",
        variant: "formula",
      },
      headline: "30 Fixed Blueprints me 80% Board Paper Locked!",
      subheadline: "10 saal ke papers ka secret: har numerical fixed pattern par banta hai.",
      metrics: [
        { label: "CBSE Archive", value: "10 Years", sublabel: "Official Papers" },
        { label: "Blueprints", value: "30 Fixed", sublabel: "Key Secret" },
        { label: "Exam Match", value: "80%+", sublabel: "Direct Repeat" },
      ],
      cards: [
        {
          icon: "🚫",
          title: "Zero Lectures",
          subtitle: "Sirf high-yield blueprints",
          color: "indigo",
        },
        {
          icon: "🎯",
          title: "Instant Recall",
          subtitle: "Har question pehchanenge",
          color: "purple",
        },
      ],
      callout: {
        icon: "💡",
        text: "In 30 Blueprints ke bahar se CBSE board paper nahi banata!",
        tag: "100% Locked",
      },
    },
  },
  {
    id: "deliverables",
    index: 3,
    title: "What You Get?",
    icon: "📦",
    timeRange: "0:42 - 1:12",
    badge: "5 Powerful Weapons",
    headline: "5 Targeted Tools to Guarantee 70+ Marks in Board Exam.",
    bulletPoints: [
      "30 Mother Questions + CBSE Official Step-Marking Scheme",
      "Daily 10-Min Formula Speed Sprint (Calculation silly mistakes khatam)",
      "Daily 4-Mark Section E Case Study Lab (Real-life math)",
      "Live Marks Locked Meter (0 se 80 tak real-time progress)",
      "Personalized GPS Roadmap (Exam tak daily 20m + 3 Full Mocks)",
    ],
    spokenText:
      "Is 5-day journey me aapko milte hain 5 powerful weapons: Pehla, 30 Mother Questions with official Step-Marking taaki examiner aapka aadha number bhi na kaat sake. Doosra, 10-Minute Formula Speed Sprint, jo aapki calculation speed 2x karega taaki paper kabhi na chhoote. Teesri, Section E Case Study Lab, jisse board ka 4-mark case study 100% secure hoga. Chautha, Live Marks Locked Meter, jahan har question solve karte hi aapke marks lock honge. Aur paanchva, Personalized GPS Revision Roadmap, jo bootcamp ke baad roz sirf 20 minute me pura revision chalayega!",
    slideData: {
      slideType: "deliverables-tools",
      heroPill: {
        icon: "⚔️",
        text: "5 Powerful Weapons Arsenal",
        variant: "tools",
      },
      headline: "Examiner aadha number bhi na kaat sake!",
      subheadline: "5 targeted weapons taaki paper me zero marks deduction ho.",
      cards: [
        {
          icon: "📝",
          title: "30 Mother Questions",
          subtitle: "CBSE Step-Marking Scheme",
          color: "purple",
        },
        {
          icon: "⚡",
          title: "Formula Sprint",
          subtitle: "10-Min Drills for 2x Pace",
          color: "amber",
        },
        {
          icon: "🔬",
          title: "Case Study Lab",
          subtitle: "4/4 Section E Marks",
          color: "emerald",
        },
        {
          icon: "🎯",
          title: "Live Marks Meter",
          subtitle: "Real-Time 0 to 80 Lock",
          color: "indigo",
        },
        {
          icon: "🧭",
          title: "GPS Master Roadmap",
          subtitle: "Daily 20m + 3 Full Mocks",
          color: "blue",
        },
      ],
    },
  },
  {
    id: "daily-routine",
    index: 4,
    title: "How to Study Daily?",
    icon: "⏱️",
    timeRange: "1:12 - 1:40",
    badge: "The 75-Min Golden Rule",
    headline: "Daily 75 Mins = 4 Fixed Disciplined Steps.",
    bulletPoints: [
      "Step 1 (15 Mins): Video Masterclass (Core Blueprint Intuition)",
      "Step 2 (35 Mins): 6 Mother Questions Deck (Active Hand-Solving)",
      "Step 3 (10 Mins): Formula Speed Sprint (Time-Attack Drills)",
      "Step 4 (15 Mins): Section E Case Study Lab (Full Presentation)",
      "Golden Rule: Pen aur Notebook sath rakhein, sirf dekhna nahi hai!",
    ],
    spokenText:
      "Ab sabse important—isse maximum marks nikalne ka formula kya hai? Bas 3 golden rules yaad rakhiye. Rule Number 1: Roz bina fail hue 75 minutes nikalne hain. 4 steps hain—pehle 15 min Masterclass, fir 35 min Question Deck, fir 10 min Sprint, aur aakhiri 15 min Case Study. Rule Number 2: Pen aur Copy sath rakhein, sirf screen dekhne se maths nahi aati, khud calculate karein. Aur Rule Number 3: Kahin atko toh mera Socratic Step Hint button dabayein, mai aapko step-by-step guide karungi.",
    slideData: {
      slideType: "daily-timeline",
      heroPill: {
        icon: "⏱️",
        text: "The 75-Minute Golden Routine",
        variant: "routine",
      },
      headline: "Rozana 75 Minutes = 4 Fixed Disciplined Steps!",
      subheadline: "Pooja Ma'am ke 3 Golden Rules ke sath maximum score nikaalein.",
      timeline: [
        {
          stepNumber: 1,
          duration: "15m",
          title: "Masterclass",
          desc: "Core Intuition",
          badge: "20%",
        },
        {
          stepNumber: 2,
          duration: "35m",
          title: "Question Deck",
          desc: "Hand-Solving",
          badge: "47%",
        },
        {
          stepNumber: 3,
          duration: "10m",
          title: "Speed Sprint",
          desc: "Silly Errors Zero",
          badge: "13%",
        },
        {
          stepNumber: 4,
          duration: "15m",
          title: "Case Study",
          desc: "Section E 4/4",
          badge: "20%",
        },
      ],
      cards: [
        {
          icon: "⏱️",
          title: "Rule 1: 75m Daily",
          subtitle: "4 Steps bina gap",
          color: "purple",
        },
        {
          icon: "✍️",
          title: "Rule 2: Pen & Paper",
          subtitle: "Active hand-solving",
          color: "amber",
        },
        {
          icon: "💡",
          title: "Rule 3: Socratic AI",
          subtitle: "24/7 Step Hint",
          color: "emerald",
        },
      ],
      callout: {
        icon: "📝",
        text: "Sirf dekhna mana hai — Pen aur copy sath lekar baithein!",
        tag: "Golden Discipline",
      },
    },
  },
  {
    id: "kickoff",
    index: 5,
    title: "Mission Kickoff",
    icon: "🚀",
    timeRange: "1:40 - 2:00",
    badge: "Day 1 Ready",
    headline: "Target 70+ Aana Tay Hai! Chaliye Shuru Karte Hain.",
    bulletPoints: [
      "Pura syllabus ratna band, sirf high-yield blueprints par command",
      "Pooja Ma'am har step par aapke sath rahengi",
      "Niche click karein aur Day 1 ka mission unlock karein",
    ],
    spokenText:
      "Chahe aapki maths ki taiyari abhi tak jaisi bhi rahi ho—agar aapne agle 5 din mere sath ye 30 Blueprints imandari se solve kar liye, toh 70+ marks aane se aapko koi nahi rok sakta! Kya aap apne board exam me best score lane ke liye ready hain? Niche diye gaye button par click karein aur chaliye Day 1 ka mission unlock karte hain!",
    slideData: {
      slideType: "kickoff-action",
      heroPill: {
        icon: "🚀",
        text: "Mission Kickoff",
        variant: "launch",
      },
      headline: "5 Din me 70+ Marks Aana Tay Hai!",
      subheadline: "30 Blueprints solve karein — Pooja Ma'am har step par sath rahengi.",
      metrics: [
        { label: "Day 1 Chapter", value: "Real Numbers", sublabel: "6 Marks Board" },
        { label: "Milestone", value: "6 Blueprints", sublabel: "HCF/LCM Proofs" },
        { label: "Guidance", value: "Socratic AI", sublabel: "Pooja Ma'am" },
      ],
      cards: [
        {
          icon: "✍️",
          title: "Notebook & Pen Ready",
          subtitle: "Dedicated math register",
          color: "emerald",
        },
        {
          icon: "🔓",
          title: "Day 1 Mission Unlocked",
          subtitle: "6 Blueprints · Real Numbers",
          color: "purple",
        },
      ],
      callout: {
        icon: "🚀",
        text: "Niche button par tap karein aur Day 1 Mission shuru karein!",
        tag: "Unlock Day 1 ➔",
      },
    },
  },
];

export const TEACHER_ORIENTATION_FAQS: TeacherFAQ[] = [
  {
    id: "faq-zero-prep",
    tag: "Low Confidence",
    question: "Maine saal bhar maths nahi padhi, kya mai sach me 70+ laa sakta hoon?",
    shortAnswer: "Haan beta, kyunki CBSE paper me 70% questions inhi 30 fixed patterns se bante hain!",
    spokenAnswer:
      "Haan bilkul beta! CBSE board paper me 80 me se 55 marks direct blueprint questions ke hote hain. Agar aap abhi poori moti kitaabein padhenge toh confuse ho jayenge. Isliye hum sirf in 30 Mother Blueprints par focus karenge. 5 din mere sath mehnat kijiye, 70+ marks pakka secure honge.",
  },
  {
    id: "faq-silly-mistakes",
    tag: "Calculation Errors",
    question: "Mujhse hamesha calculation me silly mistakes aur sign errors hoti hain, kya karoon?",
    shortAnswer: "Daily 10-Min Formula Speed Sprint se silly errors permanently khatam honge.",
    spokenAnswer:
      "Isi ke liye humne daily 10-Minute Formula Speed Sprint banaya hai beta. Isme hum time-attack drills aur cross-verification sikhate hain jisse plus-minus ki silly mistakes aur calculation traps hamesha ke liye door ho jate hain.",
  },
  {
    id: "faq-books",
    tag: "Study Material",
    question: "Kya iske baad mujhe NCERT ya RD Sharma ke saare questions lagane padenge?",
    shortAnswer: "Bilkul nahi! 10 saal ke NCERT aur Exemplar ke all high-yield archetypes isme covered hain.",
    spokenAnswer:
      "Bilkul nahi beta! In 5 dino me humne NCERT, Exemplar, aur CBSE ke pichle 10 saal ke sabhi high-yield questions ko filter karke 30 Blueprints me pack kar diya hai. Aapko alag se koi moti book kholne ki zaroorat nahi hai.",
  },
  {
    id: "faq-stuck",
    tag: "Doubt Support",
    question: "Agar koi question mujhse solve na ho toh mai kya karoon?",
    shortAnswer: "Socratic Step Hint button dabayein, Pooja Ma'am aapko step-by-step guide karengi.",
    spokenAnswer:
      "Ghabraiye mat beta! Har question ke paas mera Socratic Step Hint button hai. Mai aapko seedha answer nahi bataungi, balki ek helpful hint dungi jisse aap khud step complete kar payenge aur aapka confidence badhega.",
  },
  {
    id: "faq-after-day5",
    tag: "Post-Bootcamp",
    question: "5 Din ke baad mera revision kaise chalega?",
    shortAnswer: "Aapka 28-Day GPS Roadmap activate hoga: Daily 20 Mins + 3 Full Board Mocks.",
    spokenAnswer:
      "5 din me jab aap 30 Blueprints master kar lenge, tab aapka personalized GPS Revision Roadmap start hoga. Exam ke din tak roz sirf 20 minute ka micro-revision aur 3 full board mocks hum complete karenge.",
  },
];

export const FULL_ORIENTATION_AUDIO_SCRIPT = BOOTCAMP_ORIENTATION_CHAPTERS.map(
  (c) => c.spokenText
).join(" ");
