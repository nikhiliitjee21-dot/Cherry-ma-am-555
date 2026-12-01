import { ChalkTheme } from "./types";

export const checkIsLightBgActive = (): boolean => {
  if (typeof document === "undefined") return false;
  const el = document.getElementById("chalkboard-main-slate");
  return el ? el.classList.contains("light-board-chalk") || el.classList.contains("notebook-paper-board") : false;
};

export const checkIsNotebookActive = (): boolean => {
  if (typeof document === "undefined") return false;
  const el = document.getElementById("chalkboard-main-slate");
  return el ? el.classList.contains("notebook-paper-board") : false;
};

export const isValidDefinitionLabel = (label: string): boolean => {
  const clean = label.trim();
  if (/^(HEADING|SUB-HEADING|TITLE|TOPIC)$/i.test(clean)) return true;
  if (clean.length > 35) return false;
  if (clean.match(/[\$\*\\\{\}\^\[\]_<>]/)) return false;
  if (clean.match(/[.!?]$/)) return false;
  const knownLabels = /^(definition|formula|golden\s*formula|equation|reaction|chemical\s*reaction|chemical\s*equation|balanced\s*equation|balanced\s*chemical\s*equation|intuition|core\s*intuition|law|core\s*law|principle|big\s*idea|takeaway|key\s*takeaway|note|important|hint|instruction|warning|alert|tip|goal|case|proof|theorem|lemma|corollary|syllabus|exercise|question|answer|solution|final\s*answer|explanation|key\s+concept|concept|step|recall|observe|examples|tools\s*used|common\s*tools\s*used|key\s*features|subject|class|grade|board|tip\s*for\s*notebook|paradox|the\s*daily\s*life\s*paradox|daily\s*life\s*paradox|mission|mystery|curiosity|doubt|doubt\s*solver|cognitive\s*breakdown|misconception|trap|trap\s*alert|pitfall|common\s*mistake|jugaad|mnemonic|checkpoint|परिभाषा|सूत्र|समीकरण|अभिक्रिया|रासायनिक\s*अभिक्रिया|रासायनिक\s*समीकरण|नोट|महत्वपूर्ण|उदाहरण|प्रश्न|उत्तर|जिज्ञासा|सावधानी)$/i;
  if (knownLabels.test(clean)) return true;
  const wordsList = clean.split(/\s+/);
  if (wordsList.length > 3) return false;
  return true;
};

export const getChalkThemeForLabel = (label: string, isLightParam?: boolean): ChalkTheme => {
  let clean = label.toLowerCase().trim().replace(/^teacher\s+/i, "").replace(/^[*_~\s#\-]+|[*_~\s#\-]+$/g, "");
  const cleanTitle = label.replace(/^teacher\s+/i, "").replace(/^[*_~\s#\-]+|[*_~\s#\-]+$/g, "").trim();
  const isLight = isLightParam !== undefined ? isLightParam : checkIsLightBgActive();
  const isNotebook = checkIsNotebookActive();

  // 0a. Socratic Doubt / Cognitive Breakdown / Misconception (Electric Violet #796AEF / Lavender Marker)
  if (
    /^(doubt|doubt\s*solver|cognitive\s*breakdown|misconception|query|confusion|जिज्ञासा)$/i.test(clean) ||
    clean.includes("doubt") ||
    clean.includes("cognitive") ||
    clean.includes("misconception")
  ) {
    return {
      color: isNotebook ? "#3730a3" : isLight ? "#4f46e5" : "#a5b4fc",
      bg: isNotebook ? "rgba(224, 231, 255, 0.70)" : isLight ? "#eef2ff" : "rgba(121, 106, 239, 0.08)",
      border: isNotebook ? "#6366f1" : isLight ? "#796aef" : "rgba(121, 106, 239, 0.8)",
      shadow: "none",
      emoji: "🔍",
      labelTitle: "Doubt & Cognitive Breakdown",
      highlightBg: isNotebook ? "rgba(199, 210, 254, 0.80)" : isLight ? "#e0e7ff" : "rgba(121, 106, 239, 0.25)",
      highlightBorder: isNotebook ? "#4f46e5" : isLight ? "#796aef" : "#a5b4fc",
    };
  }

  // 0b. Exam Trap / Pitfall / Common Mistake (Rose Pink #FB7185 / Pink Marker)
  if (
    /^(trap|trap\s*alert|pitfall|common\s*mistake|warning|alert|सावधानी)$/i.test(clean) ||
    clean.includes("trap") ||
    clean.includes("pitfall") ||
    clean.includes("mistake")
  ) {
    return {
      color: isNotebook ? "#9f1239" : isLight ? "#be123c" : "#fb7185",
      bg: isNotebook ? "rgba(254, 205, 211, 0.65)" : isLight ? "#fff1f2" : "rgba(251, 113, 133, 0.08)",
      border: isNotebook ? "#f43f5e" : isLight ? "#f43f5e" : "rgba(251, 113, 133, 0.8)",
      shadow: "none",
      emoji: "⚠️",
      labelTitle: "Exam Trap Alert",
      highlightBg: isNotebook ? "rgba(253, 164, 175, 0.75)" : isLight ? "#ffe4e6" : "rgba(251, 113, 133, 0.25)",
      highlightBorder: isNotebook ? "#e11d48" : isLight ? "#e11d48" : "#fb7185",
    };
  }

  // 0c. Core Intuition / Fundamental Law / Big Idea (Mint Emerald #34D399 / Mint Marker)
  if (
    /^(intuition|core\s*intuition|law|core\s*law|principle|big\s*idea|takeaway|key\s*takeaway|मूल\s*सिद्धांत)$/i.test(clean) ||
    clean.includes("intuition") ||
    clean.includes("big idea") ||
    clean.includes("takeaway")
  ) {
    return {
      color: isNotebook ? "#065f46" : isLight ? "#047857" : "#34d399",
      bg: isNotebook ? "rgba(187, 247, 208, 0.65)" : isLight ? "#ecfdf5" : "rgba(52, 211, 153, 0.08)",
      border: isNotebook ? "#10b981" : isLight ? "#10b981" : "rgba(52, 211, 153, 0.8)",
      shadow: "none",
      emoji: "💡",
      labelTitle: "Core Intuition",
      highlightBg: isNotebook ? "rgba(167, 243, 208, 0.75)" : isLight ? "#d1fae5" : "rgba(52, 211, 153, 0.25)",
      highlightBorder: isNotebook ? "#059669" : isLight ? "#059669" : "#34d399",
    };
  }

  // 0d. Jugaad / Mnemonic / Checkpoint (Fresh Mint Emerald & Amber)
  if (/^(jugaad|mnemonic|checkpoint|trick|shortcut)$/i.test(clean) || clean.includes("jugaad") || clean.includes("mnemonic")) {
    return {
      color: isNotebook ? "#065f46" : isLight ? "#047857" : "#6ee7b7",
      bg: isNotebook ? "rgba(187, 247, 208, 0.65)" : isLight ? "#ecfdf5" : "rgba(52, 211, 153, 0.08)",
      border: isNotebook ? "#10b981" : isLight ? "#10b981" : "rgba(52, 211, 153, 0.8)",
      shadow: "none",
      emoji: "💡",
      labelTitle: "Intuitive Jugaad & Mnemonic",
      highlightBg: isNotebook ? "rgba(167, 243, 208, 0.75)" : isLight ? "#d1fae5" : "rgba(52, 211, 153, 0.25)",
      highlightBorder: isNotebook ? "#059669" : isLight ? "#059669" : "#34d399",
    };
  }

  // 0. Real-World Paradox / Golden Hook / Mission / Mystery (Electric Violet)
  if (/^(paradox|the\s*daily\s*life\s*paradox|daily\s*life\s*paradox|mission|mystery|curiosity|hook|riddle)$/i.test(clean) || clean.includes("paradox") || clean.includes("mystery")) {
    return {
      color: isNotebook ? "#5b21b6" : isLight ? "#6d28d9" : "#c084fc",
      bg: isNotebook ? "rgba(237, 233, 254, 0.70)" : isLight ? "#faf5ff" : "rgba(192, 132, 252, 0.08)",
      border: isNotebook ? "#796aef" : isLight ? "#796aef" : "rgba(192, 132, 252, 0.8)",
      shadow: "none",
      emoji: "⚡",
      labelTitle: "Daily Life Paradox",
      highlightBg: isNotebook ? "rgba(221, 214, 254, 0.80)" : isLight ? "#f3e8ff" : "rgba(192, 132, 252, 0.25)",
      highlightBorder: isNotebook ? "#796aef" : isLight ? "#796aef" : "#c084fc"
    };
  }

  // 1. Tips / Teacher Tips / Hints / Advice (Yellow Highlighter)
  if (/^(tip|hint|exam\s*tip|notebook\s*tip|tip\s*for\s*notebook|teacher\s*tip|suggestion|sujhav|सुझाव)$/i.test(clean) || clean.includes("tip")) {
    return {
      color: isNotebook ? "#78350f" : isLight ? "#854d0e" : "#fef08a",
      bg: isNotebook ? "rgba(254, 240, 138, 0.65)" : isLight ? "#fffbeb" : "rgba(254, 240, 138, 0.05)",
      border: isNotebook ? "#eab308" : isLight ? "#f59e0b" : "rgba(254, 240, 138, 0.75)",
      shadow: "none",
      emoji: "💡",
      labelTitle: "Tip for Notebook",
      highlightBg: isNotebook ? "rgba(253, 224, 71, 0.75)" : isLight ? "#fef3c7" : "rgba(254, 240, 138, 0.2)",
      highlightBorder: isNotebook ? "#d97706" : isLight ? "#d97706" : "rgba(254, 240, 138, 0.9)"
    };
  }
  
  // 2. Question / Given Data (Pastel Blue/Sky)
  if (/^(question|prashna|given|given\s*data|to\s*find|problem|प्रश्न)$/i.test(clean) || clean.includes("question")) {
    return {
      color: isLight ? "#0369a1" : "#bae6fd",
      bg: isLight ? "#f0f9ff" : "rgba(186, 230, 253, 0.05)",
      border: isLight ? "#0284c7" : "rgba(186, 230, 253, 0.75)",
      shadow: "none",
      emoji: "📌",
      labelTitle: "Question",
      highlightBg: isLight ? "#e0f2fe" : "rgba(186, 230, 253, 0.2)",
      highlightBorder: isLight ? "#0284c7" : "rgba(186, 230, 253, 0.9)"
    };
  }

  // 3. Answer / Final Answer / Solution (Fresh Emerald/Teal)
  if (/^(answer|final\s*answer|solution|uttar|उत्तर|परिणाम)$/i.test(clean) || clean.includes("answer") || clean.includes("solution")) {
    return {
      color: isLight ? "#065f46" : "#a7f3d0",
      bg: isLight ? "#ecfdf5" : "rgba(167, 243, 208, 0.05)",
      border: isLight ? "#10b981" : "rgba(167, 243, 208, 0.75)",
      shadow: "none",
      emoji: "📝",
      labelTitle: "Answer",
      highlightBg: isLight ? "#d1fae5" : "rgba(167, 243, 208, 0.2)",
      highlightBorder: isLight ? "#059669" : "rgba(167, 243, 208, 0.9)"
    };
  }

  // 4. Subject Detected / Main Concept / Topic / Examples (Soft Indigo/Purple)
  if (/^(subject|subject\s*detected|topic|main\s*concept|concept|examples|tools\s*used|common\s*tools\s*used|key\s*features|विषय)$/i.test(clean) || clean.includes("subject") || clean.includes("concept") || clean.includes("example")) {
    return {
      color: isLight ? "#4338ca" : "#c7d2fe",
      bg: isLight ? "#f5f3ff" : "rgba(199, 210, 254, 0.05)",
      border: isLight ? "#6366f1" : "rgba(199, 210, 254, 0.75)",
      shadow: "none",
      emoji: "💻",
      labelTitle: cleanTitle || "Subject",
      highlightBg: isLight ? "#ede9fe" : "rgba(199, 210, 254, 0.2)",
      highlightBorder: isLight ? "#4f46e5" : "rgba(199, 210, 254, 0.9)"
    };
  }

  // 4b. Chemical Reaction / Chemical Equation / Reaction (Mint Emerald / Turquoise with Flask ⚗️)
  if (/^(chemical\s*reaction|reaction|chemical\s*equation|balanced\s*equation|balanced\s*chemical\s*equation|abhikriya|rasayanik\s*abhikriya|अभिक्रिया|रासायनिक\s*अभिक्रिया|रासायनिक\s*समीकरण)$/i.test(clean) || clean.includes("reaction") || clean.includes("अभिक्रिया")) {
    return {
      color: isLight ? "#0f766e" : "#2dd4bf",
      bg: isLight ? "#f0fdfa" : "rgba(45, 212, 191, 0.06)",
      border: isLight ? "#0d9488" : "rgba(45, 212, 191, 0.8)",
      shadow: "none",
      emoji: "⚗️",
      labelTitle: cleanTitle || "Chemical Reaction",
      highlightBg: isLight ? "#ccfbf1" : "rgba(45, 212, 191, 0.22)",
      highlightBorder: isLight ? "#0d9488" : "#2dd4bf"
    };
  }

  // 5. Formulas / Golden Formula / Equations / Step-by-Step (Golden Amber #FCD34D / Yellow Marker)
  if (/^(formula|golden\s*formula|equation|step|steps|working|method|सूत्र|समीकरण)$/i.test(clean) || clean.includes("formula") || clean.includes("equation")) {
    return {
      color: isNotebook ? "#78350f" : isLight ? "#b45309" : "#fcd34d",
      bg: isNotebook ? "rgba(254, 240, 138, 0.65)" : isLight ? "#fffbeb" : "rgba(252, 211, 77, 0.06)",
      border: isNotebook ? "#eab308" : isLight ? "#f59e0b" : "rgba(252, 211, 77, 0.8)",
      shadow: "none",
      emoji: "✍️",
      labelTitle: clean.includes("golden") ? "Golden Formula" : (cleanTitle || "Formula"),
      highlightBg: isNotebook ? "rgba(253, 224, 71, 0.75)" : isLight ? "#fef3c7" : "rgba(252, 211, 77, 0.25)",
      highlightBorder: isNotebook ? "#d97706" : isLight ? "#d97706" : "#fcd34d"
    };
  }

  // Default: Clean Yellow/Gold Card
  return {
    color: isLight ? "#854d0e" : "#fef08a",
    bg: isLight ? "#fefce8" : "rgba(254, 240, 138, 0.05)",
    border: isLight ? "#eab308" : "rgba(254, 240, 138, 0.75)",
    shadow: "none",
    emoji: "🌟",
    labelTitle: cleanTitle,
    highlightBg: isLight ? "#fef9c3" : "rgba(254, 240, 138, 0.2)",
    highlightBorder: isLight ? "#ca8a04" : "rgba(254, 240, 138, 0.9)"
  };
};
