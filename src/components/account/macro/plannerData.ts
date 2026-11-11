/**
 * plannerData.ts
 * Default 7-day personalized study and revision syllabus tasks data with full bilingual support.
 */

export interface PlannerTask {
  id: string;
  label: string;
}

export interface PlannerDay {
  day: string;
  title: string;
  icon: string;
  theme: string;
  focus: string;
  tasks: PlannerTask[];
}

export function getStudyDaysPlan(
  subject: string,
  isEnglish: boolean = false
): PlannerDay[] {
  const subjName = subject || (isEnglish ? "Mathematics" : "गणित");

  if (isEnglish) {
    return [
      {
        day: "Monday",
        title: "Core Theory & Definitions",
        icon: "📖",
        theme: "Theoretical Foundations",
        focus: "Deep definition memorization & theorem statements",
        tasks: [
          {
            id: "mon-1",
            label: `Review 5 key theorems for ${subjName} from Chapter Books`,
          },
          {
            id: "mon-2",
            label: "Practice 1 foundational conceptual derivation",
          },
          {
            id: "mon-3",
            label: "Take 1 quick 5-question baseline quiz",
          },
        ],
      },
      {
        day: "Tuesday",
        title: "Formula & Identity Sprint",
        icon: "⚡",
        theme: "Formula Recall Acceleration",
        focus: "Instant flashcard recall without looking at answer keys",
        tasks: [
          {
            id: "tue-1",
            label: "Run through 15 flashcards in Speed Mode",
          },
          {
            id: "tue-2",
            label: "Derive key identity equations on scratchpad",
          },
          {
            id: "tue-3",
            label: "Bookmark tricky formulas into personal notebook",
          },
        ],
      },
      {
        day: "Wednesday",
        title: "Numerical & Precision Drills",
        icon: "🧮",
        theme: "Calculation Accuracy",
        focus: "Step-by-step arithmetic without sign or rounding errors",
        tasks: [
          {
            id: "wed-1",
            label: "Solve 3 multi-step calculation problems",
          },
          {
            id: "wed-2",
            label: "Verify unit conversions and final decimal precision",
          },
          {
            id: "wed-3",
            label: "Check working steps against blackboard notes",
          },
        ],
      },
      {
        day: "Thursday",
        title: "Blindspot & Error Eradication",
        icon: "🔍",
        theme: "Targeted Weak-Zone Remediation",
        focus: "Re-attempt previously missed questions until 100% clear",
        tasks: [
          {
            id: "thu-1",
            label: "Re-take 1 quiz with previous mistakes",
          },
          {
            id: "thu-2",
            label: "Ask Cherry Ma'am during live lecture for doubts",
          },
          {
            id: "thu-3",
            label: "Summarize 1 tricky concept in own words",
          },
        ],
      },
      {
        day: "Friday",
        title: "Socratic Speed & Rapid Fire",
        icon: "🔥",
        theme: "Cognitive Agility & Pace",
        focus: "Solve questions under 60-second exam countdown pressure",
        tasks: [
          {
            id: "fri-1",
            label: "Complete 1 Speed Sprint test in under 5 minutes",
          },
          {
            id: "fri-2",
            label: "Eliminate wrong MCQ options using mental shortcuts",
          },
          {
            id: "fri-3",
            label: "Log timing benchmarks on Agility radar",
          },
        ],
      },
      {
        day: "Saturday",
        title: "Comprehensive Mock Sitting",
        icon: "🎯",
        theme: "Full Syllabus Integration",
        focus: "Simulated board exam condition with mixed chapter questions",
        tasks: [
          {
            id: "sat-1",
            label: "Take complete 15-question mixed chapter exam",
          },
          {
            id: "sat-2",
            label: "Analyze Cognitive Radar shifts post-test",
          },
          {
            id: "sat-3",
            label: "Export/Print updated Performance Report Card",
          },
        ],
      },
      {
        day: "Sunday",
        title: "Consolidation & Strategy Reset",
        icon: "🧘",
        theme: "Reflection & Next Week Planning",
        focus: "Relax, review overall progress, and sync with Kiara AI counselor",
        tasks: [
          {
            id: "sun-1",
            label: "Review weekly accuracy gains and earned badges",
          },
          {
            id: "sun-2",
            label: "Discuss study mindset & exam pacing with Kiara AI",
          },
          {
            id: "sun-3",
            label: "Prepare chapter goals for the upcoming week",
          },
        ],
      },
    ];
  }

  // Hindi localization (default)
  return [
    {
      day: "सोमवार",
      title: "मूल सिद्धांत एवं परिभाषाएं",
      icon: "📖",
      theme: "सैद्धांतिक आधार",
      focus: "गहन परिभाषा स्मरण एवं महत्वपूर्ण प्रमेय कथन",
      tasks: [
        {
          id: "mon-1",
          label: `चैप्टर बुक्स से ${subjName} के 5 प्रमुख सिद्धांतों का रिवीज़न करें`,
        },
        {
          id: "mon-2",
          label: "1 आधारभूत वैचारिक उपपत्ति (Derivation) का अभ्यास करें",
        },
        {
          id: "mon-3",
          label: "5 प्रश्नों की त्वरित बेसलाइन क्विज़ दें",
        },
      ],
    },
    {
      day: "मंगलवार",
      title: "सूत्र एवं पहचान गति अभ्यास",
      icon: "⚡",
      theme: "सूत्र स्मरण गति",
      focus: "उत्तर कुंजी देखे बिना त्वरित फ़्लैशकार्ड स्मरण",
      tasks: [
        {
          id: "tue-1",
          label: "स्पीड मोड में 15 फ़्लैशकार्ड हल करें",
        },
        {
          id: "tue-2",
          label: "स्क्रैचपैड पर महत्वपूर्ण समीकरण एवं सूत्र हल करें",
        },
        {
          id: "tue-3",
          label: "कठिन सूत्रों को पर्सनल नोटबुक में बुकमार्क करें",
        },
      ],
    },
    {
      day: "बुधवार",
      title: "गणना एवं सटीकता अभ्यास",
      icon: "🧮",
      theme: "सटीक गणना अभ्यास",
      focus: "चिह्न या दशमलव त्रुटि के बिना चरणबद्ध हल",
      tasks: [
        {
          id: "wed-1",
          label: "3 बहु-चरणीय कठिन समस्याओं को हल करें",
        },
        {
          id: "wed-2",
          label: "इकाई परिवर्तन और अंतिम दशमलव मान की जांच करें",
        },
        {
          id: "wed-3",
          label: "ब्लैकबोर्ड नोट्स से अपने हल के चरणों का मिलान करें",
        },
      ],
    },
    {
      day: "गुरुवार",
      title: "कमजोर बिंदु एवं शंका निवारण",
      icon: "🔍",
      theme: "लक्षित कमजोर क्षेत्रों का सुधार",
      focus: "पिछली गलतियों वाले प्रश्नों को पुनः 100% स्पष्ट हल करें",
      tasks: [
        {
          id: "thu-1",
          label: "पिछली गलतियों वाली क्विज़ को पुनः हल करें",
        },
        {
          id: "thu-2",
          label: "लाइव क्लास में चेरी मैम से अपनी शंकाएं पूछें",
        },
        {
          id: "thu-3",
          label: "1 कठिन अवधारणा को अपने शब्दों में संक्षेप में लिखें",
        },
      ],
    },
    {
      day: "शुक्रवार",
      title: "रैपिड-फ़ायर एवं स्पीड अभ्यास",
      icon: "🔥",
      theme: "मानसिक चपलता एवं समय प्रबंधन",
      focus: "60-सेकंड की परीक्षा उलटी गिनती के दबाव में हल करें",
      tasks: [
        {
          id: "fri-1",
          label: "5 मिनट से कम समय में 1 स्पीड स्प्रिंट टेस्ट पूरा करें",
        },
        {
          id: "fri-2",
          label: "मानसिक शॉर्टकट से गलत विकल्पों को तुरंत हटाएं",
        },
        {
          id: "fri-3",
          label: "एजिलिटी रडार पर अपने हल करने का समय नोट करें",
        },
      ],
    },
    {
      day: "शनिवार",
      title: "व्यापक मॉक परीक्षा सत्र",
      icon: "🎯",
      theme: "सम्पूर्ण पाठ्यक्रम अभ्यास",
      focus: "मिश्रित अध्यायों के साथ बोर्ड परीक्षा जैसी स्थिति में अभ्यास",
      tasks: [
        {
          id: "sat-1",
          label: "15 प्रश्नों की सम्पूर्ण मिश्रित अध्याय परीक्षा दें",
        },
        {
          id: "sat-2",
          label: "टेस्ट के बाद कॉग्निटिव रडार में सुधार का विश्लेषण करें",
        },
        {
          id: "sat-3",
          label: "अपडेटेड परफॉर्मेंस रिपोर्ट कार्ड एक्सपोर्ट/प्रिंट करें",
        },
      ],
    },
    {
      day: "रविवार",
      title: "समीक्षा एवं अगली रणनीति",
      icon: "🧘",
      theme: "आत्म-विश्लेषण एवं अगले सप्ताह की योजना",
      focus: "समीक्षा करें, मानसिक रूप से शांत रहें और कियारा AI से परामर्श लें",
      tasks: [
        {
          id: "sun-1",
          label: "साप्ताहिक सटीकता और अर्जित बैज की समीक्षा करें",
        },
        {
          id: "sun-2",
          label: "कियारा AI काउंसलर से अध्ययन मानसिकता एवं गति पर चर्चा करें",
        },
        {
          id: "sun-3",
          label: "आगामी सप्ताह के लिए नए अध्याय के लक्ष्य तय करें",
        },
      ],
    },
  ];
}
