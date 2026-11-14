/**
 * plannerData.ts
 * Subject-Adaptive 7-day personalized study & revision syllabus tasks data.
 * Tailored for Mathematics, Science, Social Science, and Languages with Cognitive Radar integration.
 */

export interface PlannerTask {
  id: string;
  label: string;
  trapTag?: string;
  completedViaQuiz?: boolean;
}

export interface PlannerDay {
  day: string;
  title: string;
  icon: string;
  theme: string;
  focus: string;
  tasks: PlannerTask[];
}

export type SubjectCategory = "math" | "science" | "social" | "language" | "general";

export function detectSubjectCategory(subject: string): SubjectCategory {
  const s = (subject || "").toLowerCase();
  if (
    s.includes("math") ||
    s.includes("गणित") ||
    s.includes("algebra") ||
    s.includes("geometry") ||
    s.includes("calculus")
  ) {
    return "math";
  }
  if (
    s.includes("sci") ||
    s.includes("विज्ञान") ||
    s.includes("phys") ||
    s.includes("chem") ||
    s.includes("bio") ||
    s.includes("भौतिक") ||
    s.includes("रसायन") ||
    s.includes("जीव")
  ) {
    return "science";
  }
  if (
    s.includes("social") ||
    s.includes("समाजिक") ||
    s.includes("hist") ||
    s.includes("इतिहास") ||
    s.includes("geog") ||
    s.includes("भूगोल") ||
    s.includes("civic") ||
    s.includes("नागरिक") ||
    s.includes("econ") ||
    s.includes("अर्थशास्त्र")
  ) {
    return "social";
  }
  if (
    s.includes("eng") ||
    s.includes("अंग्रेजी") ||
    s.includes("hindi") ||
    s.includes("हिंदी") ||
    s.includes("sanskrit") ||
    s.includes("संस्कृत") ||
    s.includes("language") ||
    s.includes("भाषा")
  ) {
    return "language";
  }
  return "general";
}

export function getStudyDaysPlan(
  subject: string,
  isEnglish: boolean = false,
  lowestMetric?: any
): PlannerDay[] {
  const category = detectSubjectCategory(subject);
  const subjName = subject || (isEnglish ? "Mathematics" : "गणित");
  const weakName =
    typeof lowestMetric === "string"
      ? lowestMetric
      : lowestMetric?.name || lowestMetric?.label || "";

  // 1. SCIENCE (Physics, Chemistry, Biology)
  if (category === "science") {
    if (isEnglish) {
      return [
        {
          day: "Monday",
          title: "Core Laws & Principles",
          icon: "🔬",
          theme: "Scientific Foundations",
          focus: "Deep memorization of fundamental laws, definitions & principles",
          tasks: [
            {
              id: "mon-1",
              label: `Review 5 key scientific laws for ${subjName} from Chapter Books`,
            },
            {
              id: "mon-2",
              label: "Practice 1 core ray diagram, circuit diagram or biological cycle",
            },
            {
              id: "mon-3",
              label: "Take 1 quick 5-question baseline concept quiz",
            },
          ],
        },
        {
          day: "Tuesday",
          title: "Equation & Formula Sprint",
          icon: "⚡",
          theme: "Formula & Term Recall",
          focus: "Instant recall of formulas, valencies & biological terminologies",
          tasks: [
            {
              id: "tue-1",
              label: "Run through 15 scientific terms & formula flashcards",
            },
            {
              id: "tue-2",
              label: "Balance 5 chemical equations or verify Ohm's law circuits on scratchpad",
            },
            {
              id: "tue-3",
              label: "Bookmark tricky reaction conditions or enzyme functions",
            },
          ],
        },
        {
          day: "Wednesday",
          title: "Numerical & Experimental Drills",
          icon: "🧪",
          theme: "Precision & Calculation",
          focus: "Step-by-step numerical solving with strict SI unit precision",
          tasks: [
            {
              id: "wed-1",
              label: "Solve 3 numerical problems (Optics / Electricity / Stoichiometry)",
            },
            {
              id: "wed-2",
              label: "Verify scientific SI units and final decimal accuracy",
            },
            {
              id: "wed-3",
              label: "Check lab experiment apparatus steps against blackboard notes",
            },
          ],
        },
        {
          day: "Thursday",
          title: "Blindspot & Error Eradication",
          icon: "🔍",
          theme: "Targeted Weak-Zone Remediation",
          focus: weakName
            ? `Remediate deficit in ${weakName} and clear tricky misconceptions`
            : "Re-attempt previously missed questions until 100% clear",
          tasks: [
            {
              id: "thu-1",
              label: weakName
                ? `Re-attempt quiz focusing on weak area: ${weakName}`
                : "Re-take 1 quiz on previously missed assertion-reasoning questions",
            },
            {
              id: "thu-2",
              label: "Ask Cherry Ma'am during live lecture for science doubt clarity",
            },
            {
              id: "thu-3",
              label: "Summarize 1 complex reaction or physiological mechanism in own words",
            },
          ],
        },
        {
          day: "Friday",
          title: "Assertion-Reason Speed Fire",
          icon: "🔥",
          theme: "Cognitive Agility & Pace",
          focus: "Solve questions under 60-second exam countdown pressure",
          tasks: [
            {
              id: "fri-1",
              label: "Complete 1 Speed Sprint test on scientific reasoning in under 5 minutes",
            },
            {
              id: "fri-2",
              label: "Eliminate wrong MCQ options using scientific laws & mental elimination",
            },
            {
              id: "fri-3",
              label: "Log timing benchmarks on Agility radar",
            },
          ],
        },
        {
          day: "Saturday",
          title: "Comprehensive Board Mock",
          icon: "🎯",
          theme: "Full Syllabus Integration",
          focus: "Simulated board exam condition with mixed Physics, Chem & Bio questions",
          tasks: [
            {
              id: "sat-1",
              label: `Take complete 15-question ${subjName} board-pattern mock exam`,
            },
            {
              id: "sat-2",
              label: "Analyze Cognitive Radar shifts across concepts post-test",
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
              label: "Review weekly accuracy gains and earned science badges",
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

    // Hindi Science Plan
    return [
      {
        day: "सोमवार",
        title: "मूल नियम एवं परिभाषाएं",
        icon: "🔬",
        theme: "वैज्ञानिक आधार",
        focus: "मूलभूत वैज्ञानिक नियमों, परिभाषाओं एवं सिद्धांतों का गहन स्मरण",
        tasks: [
          {
            id: "mon-1",
            label: `चैप्टर बुक्स से ${subjName} के 5 प्रमुख नियमों का रिवीज़न करें`,
          },
          {
            id: "mon-2",
            label: "1 महत्वपूर्ण किरण आरेख (Ray Diagram) या परिपथ का अभ्यास करें",
          },
          {
            id: "mon-3",
            label: "5 प्रश्नों की त्वरित वैज्ञानिक बेसलाइन क्विज़ दें",
          },
        ],
      },
      {
        day: "मंगलवार",
        title: "सूत्र एवं समीकरण गति अभ्यास",
        icon: "⚡",
        theme: "सूत्र एवं शब्दावली स्मरण",
        focus: "उत्तर कुंजी देखे बिना वैज्ञानिक सूत्रों एवं रासायनिक अभिक्रियाओं का स्मरण",
        tasks: [
          {
            id: "tue-1",
            label: "15 महत्वपूर्ण वैज्ञानिक सूत्रों एवं शब्दावलियों के फ़्लैशकार्ड हल करें",
          },
          {
            id: "tue-2",
            label: "स्क्रैचपैड पर 5 रासायनिक समीकरण संतुलित करें",
          },
          {
            id: "tue-3",
            label: "कठिन अभिक्रिया परिस्थितियों एवं जैविक चक्रों को बुकमार्क करें",
          },
        ],
      },
      {
        day: "बुधवार",
        title: "संख्यात्मक एवं प्रायोगिक अभ्यास",
        icon: "🧪",
        theme: "सटीक संख्यात्मक गणना",
        focus: "सटीक SI मात्रकों के साथ प्रकाशिकी/विद्युत के प्रश्नों का चरणबद्ध हल",
        tasks: [
          {
            id: "wed-1",
            label: "प्रकाशिकी या विद्युत पर आधारित 3 संख्यात्मक (Numerical) प्रश्न हल करें",
          },
          {
            id: "wed-2",
            label: "वैज्ञानिक SI मात्रकों और अंतिम दशमलव मान की जांच करें",
          },
          {
            id: "wed-3",
            label: "ब्लैकबोर्ड नोट्स से प्रयोगशाला उपकरण एवं प्रक्रिया का मिलान करें",
          },
        ],
      },
      {
        day: "गुरुवार",
        title: "कमजोर बिंदु एवं शंका निवारण",
        icon: "🔍",
        theme: "लक्षित कमजोर क्षेत्रों का सुधार",
        focus: weakName
          ? `${weakName} की कमजोरी को दूर करें और गलतियों का सुधार करें`
          : "पिछली गलतियों वाले प्रश्नों को पुनः 100% स्पष्ट हल करें",
        tasks: [
          {
            id: "thu-1",
            label: weakName
              ? `कमजोर क्षेत्र (${weakName}) पर केंद्रित क्विज़ पुनः हल करें`
              : "कथन-कारण (Assertion-Reason) वाली पिछली गलतियों की क्विज़ पुनः हल करें",
          },
          {
            id: "thu-2",
            label: "लाइव क्लास में चेरी मैम से अपनी वैज्ञानिक शंकाओं का समाधान पाएं",
          },
          {
            id: "thu-3",
            label: "1 कठिन वैज्ञानिक क्रियाविधि को अपने शब्दों में संक्षेप में लिखें",
          },
        ],
      },
      {
        day: "शुक्रवार",
        title: "कथन-कारण एवं स्पीड अभ्यास",
        icon: "🔥",
        theme: "मानसिक चपलता एवं समय प्रबंधन",
        focus: "60-सेकंड की परीक्षा उलटी गिनती के दबाव में वैज्ञानिक प्रश्नों को हल करें",
        tasks: [
          {
            id: "fri-1",
            label: "5 मिनट में वैज्ञानिक तर्क पर आधारित 1 स्पीड स्प्रिंट टेस्ट पूरा करें",
          },
          {
            id: "fri-2",
            label: "वैज्ञानिक तर्क और एलिमिनेशन विधि से गलत विकल्पों को तुरंत छांटें",
          },
          {
            id: "fri-3",
            label: "एजिलिटी रडार पर अपने हल करने का समय दर्ज करें",
          },
        ],
      },
      {
        day: "शनिवार",
        title: "व्यापक विज्ञान बोर्ड मॉक",
        icon: "🎯",
        theme: "सम्पूर्ण पाठ्यक्रम अभ्यास",
        focus: "भौतिकी, रसायन एवं जीवविज्ञान के मिश्रित प्रश्नों का बोर्ड-पैटर्न अभ्यास",
        tasks: [
          {
            id: "sat-1",
            label: `15 प्रश्नों की सम्पूर्ण ${subjName} बोर्ड-पैटर्न मॉक परीक्षा दें`,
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
            label: "साप्ताहिक सटीकता और अर्जित विज्ञान बैज की समीक्षा करें",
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

  // 2. SOCIAL SCIENCE (History, Geography, Civics, Economics)
  if (category === "social") {
    if (isEnglish) {
      return [
        {
          day: "Monday",
          title: "Timelines & Key Concepts",
          icon: "🌍",
          theme: "Historical & Geographical Chronology",
          focus: "Mastering key events, cause-and-effect sequences & constitutional terms",
          tasks: [
            {
              id: "mon-1",
              label: `Review key events and timeline chronology for ${subjName}`,
            },
            {
              id: "mon-2",
              label: "Practice 1 map-pointing exercise (rivers, minerals or national centers)",
            },
            {
              id: "mon-3",
              label: "Take 1 quick 5-question baseline social science quiz",
            },
          ],
        },
        {
          day: "Tuesday",
          title: "Dates & Constitutional Terms",
          icon: "📜",
          theme: "Recall Acceleration",
          focus: "Rapid recall of treaties, dates, articles and economic indicators",
          tasks: [
            {
              id: "tue-1",
              label: "Run through 15 dates & constitutional terminology flashcards",
            },
            {
              id: "tue-2",
              label: "Draft key points of 1 major historical movement or economic policy",
            },
            {
              id: "tue-3",
              label: "Bookmark tricky geographical definitions into personal notebook",
            },
          ],
        },
        {
          day: "Wednesday",
          title: "Source-Based & Case Studies",
          icon: "📑",
          theme: "Passage Analysis & Evidence",
          focus: "Extracting historical evidence and analytical answers from excerpts",
          tasks: [
            {
              id: "wed-1",
              label: "Solve 2 source-based or case-study analytical questions",
            },
            {
              id: "wed-2",
              label: "Verify point-wise structure and keyword presence in long answers",
            },
            {
              id: "wed-3",
              label: "Check working notes against blackboard summary",
            },
          ],
        },
        {
          day: "Thursday",
          title: "Blindspot & Doubt Remediation",
          icon: "🔍",
          theme: "Targeted Error Correction",
          focus: weakName
            ? `Remediate deficit in ${weakName} with focused revision`
            : "Re-attempt missed questions and clear historical ambiguities",
          tasks: [
            {
              id: "thu-1",
              label: weakName
                ? `Re-take quiz targeting weak metric: ${weakName}`
                : "Re-take 1 quiz on previously missed assertion-reason questions",
            },
            {
              id: "thu-2",
              label: "Ask Cherry Ma'am during live lecture for doubt clarification",
            },
            {
              id: "thu-3",
              label: "Summarize 1 major constitutional or economic challenge in own words",
            },
          ],
        },
        {
          day: "Friday",
          title: "Rapid Fact & MCQ Sprint",
          icon: "🔥",
          theme: "Pacing & Mental Recall",
          focus: "Answer factual and analytical MCQs under 60-second exam timer",
          tasks: [
            {
              id: "fri-1",
              label: "Complete 1 Speed Sprint on Social Science in under 5 minutes",
            },
            {
              id: "fri-2",
              label: "Eliminate incorrect options in political science MCQs quickly",
            },
            {
              id: "fri-3",
              label: "Log timing benchmarks on Agility radar",
            },
          ],
        },
        {
          day: "Saturday",
          title: "Integrated Board Mock",
          icon: "🎯",
          theme: "Full Syllabus Integration",
          focus: "Complete mixed paper across History, Geography, Civics & Economics",
          tasks: [
            {
              id: "sat-1",
              label: `Take complete 15-question ${subjName} mixed mock exam`,
            },
            {
              id: "sat-2",
              label: "Analyze Cognitive Radar score shifts post-test",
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
          focus: "Relax, review weekly gains, and sync with Kiara AI counselor",
          tasks: [
            {
              id: "sun-1",
              label: "Review weekly accuracy gains and earned social badges",
            },
            {
              id: "sun-2",
              label: "Discuss study mindset & writing speed with Kiara AI",
            },
            {
              id: "sun-3",
              label: "Prepare chapter goals for the upcoming week",
            },
          ],
        },
      ];
    }

    // Hindi Social Science Plan
    return [
      {
        day: "सोमवार",
        title: "घटनाक्रम एवं मुख्य अवधारणाएं",
        icon: "🌍",
        theme: "ऐतिहासिक एवं भौगोलिक क्रम",
        focus: "महत्वपूर्ण घटनाओं, कारणों-परिणामों और संवैधानिक पदों का स्मरण",
        tasks: [
          {
            id: "mon-1",
            label: `चैप्टर बुक्स से ${subjName} के महत्वपूर्ण घटनाक्रम का रिवीज़न करें`,
          },
          {
            id: "mon-2",
            label: "1 मानचित्र (Map) अभ्यास पूरा करें (नदियाँ, खनिज या राष्ट्रीय केंद्र)",
          },
          {
            id: "mon-3",
            label: "5 प्रश्नों की त्वरित सामाजिक विज्ञान बेसलाइन क्विज़ दें",
          },
        ],
      },
      {
        day: "मंगलवार",
        title: "तिथियां एवं संवैधानिक शब्दावली",
        icon: "📜",
        theme: "त्वरित स्मरण अभ्यास",
        focus: "संधियों, मुख्य तिथियों, अनुच्छेदों एवं आर्थिक संकेतकों का त्वरित स्मरण",
        tasks: [
          {
            id: "tue-1",
            label: "15 महत्वपूर्ण तिथियों एवं संवैधानिक पदों के फ़्लैशकार्ड हल करें",
          },
          {
            id: "tue-2",
            label: "किसी 1 प्रमुख ऐतिहासिक आंदोलन के मुख्य बिंदु स्क्रैचपैड पर लिखें",
          },
          {
            id: "tue-3",
            label: "कठिन भौगोलिक परिभाषाओं को पर्सनल नोटबुक में बुकमार्क करें",
          },
        ],
      },
      {
        day: "बुधवार",
        title: "स्रोत आधारित एवं केस स्टडी प्रश्न",
        icon: "📑",
        theme: "विश्लेषणात्मक गद्यांश हल",
        focus: "गद्यांश से ऐतिहासिक साक्ष्य और विश्लेषणात्मक उत्तर खोजने का अभ्यास",
        tasks: [
          {
            id: "wed-1",
            label: "2 स्रोत-आधारित या केस-स्टडी विश्लेषणात्मक प्रश्न हल करें",
          },
          {
            id: "wed-2",
            label: "दीर्घ उत्तरीय प्रश्नों में बिंदुवार संरचना और कीवर्ड की जांच करें",
          },
          {
            id: "wed-3",
            label: "ब्लैकबोर्ड सारांश से अपने उत्तर के मुख्य बिंदुओं का मिलान करें",
          },
        ],
      },
      {
        day: "गुरुवार",
        title: "कमजोर बिंदु एवं शंका निवारण",
        icon: "🔍",
        theme: "लक्षित कमजोर क्षेत्रों का सुधार",
        focus: weakName
          ? `${weakName} की कमजोरी को दूर करें और गलतियों का सुधार करें`
          : "पिछली गलतियों वाले प्रश्नों को पुनः 100% स्पष्ट हल करें",
        tasks: [
          {
            id: "thu-1",
            label: weakName
              ? `कमजोर क्षेत्र (${weakName}) पर केंद्रित क्विज़ पुनः हल करें`
              : "कथन-कारण वाली पिछली गलतियों की क्विज़ पुनः हल करें",
          },
          {
            id: "thu-2",
            label: "लाइव क्लास में चेरी मैम से अपनी शंकाओं का समाधान पाएं",
          },
          {
            id: "thu-3",
            label: "1 प्रमुख संवैधानिक या आर्थिक मुद्दे को अपने शब्दों में संक्षेप में लिखें",
          },
        ],
      },
      {
        day: "शुक्रवार",
        title: "रैपिड फैक्ट एवं स्पीड अभ्यास",
        icon: "🔥",
        theme: "मानसिक चपलता एवं समय प्रबंधन",
        focus: "60-सेकंड की परीक्षा उलटी गिनती में तथ्यात्मक बहुविकल्पीय प्रश्न हल करें",
        tasks: [
          {
            id: "fri-1",
            label: "5 मिनट में सामाजिक विज्ञान पर आधारित 1 स्पीड स्प्रिंट टेस्ट पूरा करें",
          },
          {
            id: "fri-2",
            label: "राजनीति विज्ञान के प्रश्नों में गलत विकल्पों को तुरंत छांटें",
          },
          {
            id: "fri-3",
            label: "एजिलिटी रडार पर अपने हल करने का समय नोट करें",
          },
        ],
      },
      {
        day: "शनिवार",
        title: "व्यापक सामाजिक विज्ञान बोर्ड मॉक",
        icon: "🎯",
        theme: "सम्पूर्ण पाठ्यक्रम अभ्यास",
        focus: "इतिहास, भूगोल, नागरिक शास्त्र एवं अर्थशास्त्र की मिश्रित बोर्ड परीक्षा",
        tasks: [
          {
            id: "sat-1",
            label: `15 प्रश्नों की सम्पूर्ण ${subjName} बोर्ड-पैटर्न मॉक परीक्षा दें`,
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

  // 3. LANGUAGES (English, Hindi, Sanskrit)
  if (category === "language") {
    if (isEnglish) {
      return [
        {
          day: "Monday",
          title: "Reading Comprehension & Lexicon",
          icon: "📚",
          theme: "Reading & Vocabulary Mastery",
          focus: "Unseen passage inferencing, theme identification & vocabulary",
          tasks: [
            {
              id: "mon-1",
              label: `Practice 1 reading comprehension passage for ${subjName}`,
            },
            {
              id: "mon-2",
              label: "Extract and write 5 new academic vocabulary words with sentences",
            },
            {
              id: "mon-3",
              label: "Take 1 quick 5-question reading baseline quiz",
            },
          ],
        },
        {
          day: "Tuesday",
          title: "Grammar & Error Spotting",
          icon: "✍️",
          theme: "Structural Accuracy",
          focus: "Tenses, modals, subject-verb concord and direct/indirect speech",
          tasks: [
            {
              id: "tue-1",
              label: "Run through 15 grammar rules & error-correction flashcards",
            },
            {
              id: "tue-2",
              label: "Solve 5 sentence transformation or gap-filling questions",
            },
            {
              id: "tue-3",
              label: "Bookmark tricky prepositional or idiom rules in notebook",
            },
          ],
        },
        {
          day: "Wednesday",
          title: "Writing Section Formats",
          icon: "📝",
          theme: "Expression & Creative Flow",
          focus: "Format perfection for analytical paragraphs, letters, or notices",
          tasks: [
            {
              id: "wed-1",
              label: "Draft 1 formal letter or analytical paragraph adhering to format",
            },
            {
              id: "wed-2",
              label: "Check word count bounds, paragraph structure and transition words",
            },
            {
              id: "wed-3",
              label: "Review blackboard sample answer against your draft",
            },
          ],
        },
        {
          day: "Thursday",
          title: "Literature Theme & Character Depth",
          icon: "🔍",
          theme: "Literary Analysis",
          focus: weakName
            ? `Targeted improvement in: ${weakName}`
            : "Character sketches, poetic devices, and thematic justification",
          tasks: [
            {
              id: "thu-1",
              label: weakName
                ? `Re-attempt literature quiz focusing on weak area: ${weakName}`
                : "Re-take 1 quiz on previously missed extract-based questions",
            },
            {
              id: "thu-2",
              label: "Ask Cherry Ma'am during live lecture for poem or chapter analysis",
            },
            {
              id: "thu-3",
              label: "Write a 50-word character sketch of a protagonist in your own words",
            },
          ],
        },
        {
          day: "Friday",
          title: "Speed Grammar & Rapid Recall",
          icon: "🔥",
          theme: "Quick Decision Making",
          focus: "Solve grammar and literature MCQs under strict 60-second timer",
          tasks: [
            {
              id: "fri-1",
              label: "Complete 1 Speed Sprint test on grammar in under 5 minutes",
            },
            {
              id: "fri-2",
              label: "Eliminate incorrect grammar options using syntax elimination rules",
            },
            {
              id: "fri-3",
              label: "Log timing benchmarks on Agility radar",
            },
          ],
        },
        {
          day: "Saturday",
          title: "Integrated Board Language Mock",
          icon: "🎯",
          theme: "Full Syllabus Integration",
          focus: "Simulated exam with Section A (Reading), B (Writing/Grammar) & C (Literature)",
          tasks: [
            {
              id: "sat-1",
              label: `Take complete 15-question ${subjName} board mock paper`,
            },
            {
              id: "sat-2",
              label: "Analyze Cognitive Radar language comprehension shifts",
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
          focus: "Relax, review weekly gains, and sync with Kiara AI counselor",
          tasks: [
            {
              id: "sun-1",
              label: "Review weekly accuracy gains and earned language badges",
            },
            {
              id: "sun-2",
              label: "Discuss exam writing stamina with Kiara AI",
            },
            {
              id: "sun-3",
              label: "Prepare literature chapters for the upcoming week",
            },
          ],
        },
      ];
    }

    // Hindi Language Plan
    return [
      {
        day: "सोमवार",
        title: "अपठित बोध एवं शब्द सामर्थ्य",
        icon: "📚",
        theme: "पठन एवं शब्दावली विकास",
        focus: "अपठित गद्यांश से भावार्थ ग्रहण, केंद्रीय विचार एवं कठिन शब्दार्थ",
        tasks: [
          {
            id: "mon-1",
            label: `${subjName} के 1 अपठित गद्यांश का अभ्यास एवं प्रश्नोत्तर हल करें`,
          },
          {
            id: "mon-2",
            label: "5 नए मानक शब्दों के अर्थ एवं वाक्यों में प्रयोग लिखें",
          },
          {
            id: "mon-3",
            label: "5 प्रश्नों की त्वरित पठन बेसलाइन क्विज़ दें",
          },
        ],
      },
      {
        day: "मंगलवार",
        title: "व्याकरण एवं त्रुटि सुधार",
        icon: "✍️",
        theme: "व्याकरणिक शुद्धता",
        focus: "संधि, समास, मुहावरे, पद-परिचय एवं वाक्य रूपांतरण का अभ्यास",
        tasks: [
          {
            id: "tue-1",
            label: "15 महत्वपूर्ण व्याकरणिक नियमों के फ़्लैशकार्ड हल करें",
          },
          {
            id: "tue-2",
            label: "5 वाक्यों में व्याकरणिक अशुद्धि संशोधन का अभ्यास करें",
          },
          {
            id: "tue-3",
            label: "कठिन मुहावरों और लोकोक्तियों को नोटबुक में बुकमार्क करें",
          },
        ],
      },
      {
        day: "बुधवार",
        title: "रचनात्मक लेखन प्रारूप",
        icon: "📝",
        theme: "अभिव्यक्ति एवं रचनात्मकता",
        focus: "पत्र लेखन, अनुच्छेद लेखन या विज्ञापन का प्रारूप-सम्मत अभ्यास",
        tasks: [
          {
            id: "wed-1",
            label: "1 औपचारिक पत्र या सारगर्भित अनुच्छेद का प्रारूप सहित लेखन करें",
          },
          {
            id: "wed-2",
            label: "शब्द-सीमा, वर्तनी की शुद्धता और विराम चिह्नों की जांच करें",
          },
          {
            id: "wed-3",
            label: "ब्लैकबोर्ड पर दिए गए आदर्श प्रारूप से अपने आलेख का मिलान करें",
          },
        ],
      },
      {
        day: "गुरुवार",
        title: "साहित्य एवं चरित्र-चित्रण",
        icon: "🔍",
        theme: "साहित्यिक विश्लेषण",
        focus: weakName
          ? `${weakName} की कमजोरी को दूर करें और गलतियों का सुधार करें`
          : "पद्यांश/गद्यांश आधारित प्रश्नों और पात्रों के चरित्र-चित्रण का अभ्यास",
        tasks: [
          {
            id: "thu-1",
            label: weakName
              ? `कमजोर क्षेत्र (${weakName}) पर केंद्रित क्विज़ पुनः हल करें`
              : "साहित्य के पिछली गलतियों वाले प्रश्नों की क्विज़ पुनः हल करें",
          },
          {
            id: "thu-2",
            label: "लाइव क्लास में चेरी मैम से कविता या पाठ के भावार्थ पर चर्चा करें",
          },
          {
            id: "thu-3",
            label: "मुख्य पात्र की विशेषताओं को 50 शब्दों में अपने शब्दों में लिखें",
          },
        ],
      },
      {
        day: "शुक्रवार",
        title: "स्पीड व्याकरण एवं रैपिड अभ्यास",
        icon: "🔥",
        theme: "मानसिक चपलता एवं समय प्रबंधन",
        focus: "60-सेकंड की समय सीमा में व्याकरण और साहित्य के बहुविकल्पीय प्रश्न हल करें",
        tasks: [
          {
            id: "fri-1",
            label: "5 मिनट में व्याकरण पर आधारित 1 स्पीड स्प्रिंट टेस्ट पूरा करें",
          },
          {
            id: "fri-2",
            label: "मानसिक व्याकरणिक नियमों से गलत विकल्पों को तुरंत हटाएं",
          },
          {
            id: "fri-3",
            label: "एजिलिटी रडार पर अपने हल करने का समय नोट करें",
          },
        ],
      },
      {
        day: "शनिवार",
        title: "व्यापक बोर्ड भाषा मॉक",
        icon: "🎯",
        theme: "सम्पूर्ण पाठ्यक्रम अभ्यास",
        focus: "खण्ड क (अपठित), खण्ड ख (व्याकरण/लेखन) एवं खण्ड ग (साहित्य) का सम्पूर्ण अभ्यास",
        tasks: [
          {
            id: "sat-1",
            label: `15 प्रश्नों की सम्पूर्ण ${subjName} बोर्ड-पैटर्न मॉक परीक्षा दें`,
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
            label: "साप्ताहिक सटीकता और अर्जित भाषा बैज की समीक्षा करें",
          },
          {
            id: "sun-2",
            label: "कियारा AI काउंसलर से अध्ययन मानसिकता एवं गति पर चर्चा करें",
          },
          {
            id: "sun-3",
            label: "आगामी सप्ताह के लिए नए पाठ के लक्ष्य तय करें",
          },
        ],
      },
    ];
  }

  // 4. MATHEMATICS / DEFAULT (Math & General)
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
        focus: weakName
          ? `Remediate deficit in ${weakName} and clear tricky misconceptions`
          : "Re-attempt previously missed questions until 100% clear",
        tasks: [
          {
            id: "thu-1",
            label: weakName
              ? `Re-take quiz targeting weak area: ${weakName}`
              : "Re-take 1 quiz with previous mistakes",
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

  // Hindi Math / Default Plan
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
      focus: weakName
        ? `${weakName} की कमजोरी को दूर करें और गलतियों का सुधार करें`
        : "पिछली गलतियों वाले प्रश्नों को पुनः 100% स्पष्ट हल करें",
      tasks: [
        {
          id: "thu-1",
          label: weakName
            ? `कमजोर क्षेत्र (${weakName}) पर केंद्रित क्विज़ पुनः हल करें`
            : "पिछली गलतियों वाली क्विज़ को पुनः हल करें",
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
