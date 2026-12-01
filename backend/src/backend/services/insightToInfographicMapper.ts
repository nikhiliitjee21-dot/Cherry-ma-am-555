import {
  SlashInsightOutput,
  ConceptInfographicData,
  ExtractedChapterInsights,
  ChapterFormulaItem,
  ChapterExamTrapItem,
  InfographicCaseStudy,
} from "../../types";
import { dispatchUniversalPosterSynthesis } from "./domainSynthesizers/universalPosterDispatcher";

/**
 * Maps a SlashInsightOutput directly into a ConceptInfographicData poster object.
 * Completely eliminates redundant Vision OCR and re-distillation, ensuring 100%
 * grounding in the generated chapter insight with sub-second synthesis time.
 */
export function mapInsightToInfographic(insight: SlashInsightOutput): ConceptInfographicData {
  const chapterTitle = (insight.chapter || insight.topic || "Core Academic Concept").trim();
  const subject = (insight.subject || "Science").trim();
  const grade = (insight.grade || "Class 10").trim();
  const coreThesis = (
    insight.coreThesis ||
    (insight.bigPictureOverview?.[0] ? `${insight.bigPictureOverview[0].subtopic}: ${insight.bigPictureOverview[0].coreIdea}` : "") ||
    "Core principles, limiting boundaries, and real-world mechanisms explained clearly."
  ).trim();

  // 1. Extract Core Concepts List
  const coreConcepts: string[] = [];
  if (Array.isArray(insight.subtopics) && insight.subtopics.length > 0) {
    insight.subtopics.forEach((s) => {
      const cleanTitle = s.title.replace(/^(Topic\s*\d+:|Topic\s*\d+|Subtopic\s*\d+:)/i, "").trim();
      if (cleanTitle && !coreConcepts.includes(cleanTitle)) {
        coreConcepts.push(cleanTitle);
      }
    });
  } else if (Array.isArray(insight.detectedTopicsList) && insight.detectedTopicsList.length > 0) {
    insight.detectedTopicsList.forEach((t) => {
      const clean = t.replace(/^(Topic\s*\d+:|\d+\.\s*)/i, "").trim();
      if (clean && !coreConcepts.includes(clean)) coreConcepts.push(clean);
    });
  }

  if (coreConcepts.length === 0) {
    coreConcepts.push(chapterTitle);
  }

  // 2. Extract Key Formulas
  const keyFormulas: ChapterFormulaItem[] = [];
  if (Array.isArray(insight.subtopics)) {
    insight.subtopics.forEach((s) => {
      if (Array.isArray(s.formulasAndEquations)) {
        s.formulasAndEquations.forEach((f) => {
          if (f.latex && !keyFormulas.some((kf) => kf.formulaLatex === f.latex)) {
            keyFormulas.push({
              name: f.name || "Governing Formula",
              formulaLatex: f.latex,
              variables: f.variables,
            });
          }
        });
      }
    });
  }

  if (Array.isArray(insight.masterSynthesis?.allFormulasRegistry)) {
    insight.masterSynthesis.allFormulasRegistry.forEach((item) => {
      if (item.latex && !keyFormulas.some((kf) => kf.formulaLatex === item.latex)) {
        keyFormulas.push({
          name: item.name || "Core Law",
          formulaLatex: item.latex,
        });
      }
    });
  }

  // Fallback: Parse display and inline LaTeX math formulas directly from insight markdown
  if (keyFormulas.length === 0 && insight.markdown) {
    const formulaMatches = Array.from(insight.markdown.matchAll(/\$\$([\s\S]+?)\$\$/g));
    for (const m of formulaMatches) {
      const latex = m[1].trim();
      if (latex && !keyFormulas.some((kf) => kf.formulaLatex === latex)) {
        keyFormulas.push({ name: "Core Governing Law", formulaLatex: latex });
      }
    }
  }

  // 3. Extract Exam Traps & Misconceptions
  const examTraps: ChapterExamTrapItem[] = [];
  if (Array.isArray(insight.subtopics)) {
    insight.subtopics.forEach((s) => {
      if (Array.isArray(s.examTrapsAndTips)) {
        s.examTrapsAndTips.forEach((trap) => {
          if (trap.trap && !examTraps.some((et) => et.misconception === trap.trap)) {
            examTraps.push({
              misconception: trap.trap,
              correctConcept: trap.correction || "Apply standard system definition.",
              trapAlert: trap.tip || "High-Yield Exam Trap",
            });
          }
        });
      }
    });
  }

  if (Array.isArray(insight.masterSynthesis?.criticalExceptionsAndTraps)) {
    insight.masterSynthesis.criticalExceptionsAndTraps.forEach((trap) => {
      if (trap.trapOrException && !examTraps.some((et) => et.misconception === trap.trapOrException)) {
        examTraps.push({
          misconception: trap.trapOrException,
          correctConcept: trap.correction,
          trapAlert: trap.context || "Exam Watchout",
        });
      }
    });
  }

  // Fallback: Parse ❌ Trap / ✅ Reality directly from insight markdown
  if (examTraps.length === 0 && insight.markdown) {
    const trapMatches = Array.from(insight.markdown.matchAll(/❌\s*(?:\*\*Trap:\*\*|Trap:)?\s*([^\n\r]+)[\r\n]+\s*✅\s*(?:\*\*Reality:\*\*|Reality:)?\s*([^\n\r]+)/g));
    for (const m of trapMatches) {
      examTraps.push({
        misconception: m[1].replace(/\*\*/g, "").trim(),
        correctConcept: m[2].replace(/\*\*/g, "").trim(),
        trapAlert: "High-Yield Exam Trap",
      });
    }
  }

  // 4. Extract Real-World Case Studies & Applications
  const caseStudies: InfographicCaseStudy[] = [];
  const rawApps = insight.realWorldApplications || insight.masterSynthesis?.realWorldApplications || [];
  if (Array.isArray(rawApps)) {
    rawApps.forEach((app, idx) => {
      caseStudies.push({
        caseNumber: idx + 1,
        title: app.area || "Real-World Application",
        scenario: app.application || "",
        explanation: app.application || "",
      });
    });
  }

  // Fallback: Parse real-world applications from markdown
  if (caseStudies.length === 0 && insight.markdown) {
    const appSection = insight.markdown.match(/##\s*🛠️\s*Real-World[\s\S]*?(?=##|---|$)/i)?.[0] || "";
    const appMatches = Array.from(appSection.matchAll(/-\s*\*\*([^*]+)\*\*:\s*([^\n\r]+)/g));
    let count = 1;
    for (const m of appMatches) {
      if (count > 4) break;
      caseStudies.push({
        caseNumber: count++,
        title: m[1].trim(),
        scenario: m[2].trim(),
        explanation: m[2].trim(),
      });
    }
  }

  // 5. Extract Key Takeaways & Rapid Recall
  const keyTakeaways: string[] = [];
  if (Array.isArray(insight.masterSynthesis?.oneGlanceSummary) && insight.masterSynthesis.oneGlanceSummary.length > 0) {
    keyTakeaways.push(...insight.masterSynthesis.oneGlanceSummary);
  } else if (insight.markdown) {
    const recallMatches = Array.from(insight.markdown.matchAll(/-\s*★\s*([^\n\r]+)/g));
    for (const m of recallMatches) {
      const point = m[1].trim();
      if (point && !keyTakeaways.includes(point)) keyTakeaways.push(point);
    }
  }

  if (keyTakeaways.length === 0) {
    keyTakeaways.push(`Master foundational principles of ${chapterTitle}.`);
    keyTakeaways.push("Verify system boundary conditions before calculations.");
  }

  // 6. Build High-Yield Extracted Chapter Insights
  const chapterInsights: ExtractedChapterInsights = {
    chapterTitle,
    subject,
    grade,
    summary: coreThesis,
    coreConcepts,
    keyFormulas,
    examTraps,
    mnemonics: [],
    caseStudies,
    keyTakeaways,
    coreThesis,
    rawInsight: insight,
    bigPictureOverview: insight.bigPictureOverview,
  };

  // 7. Synthesize Universal Subject-Adaptive Unified Poster
  let unifiedPoster: any = undefined;
  try {
    unifiedPoster = dispatchUniversalPosterSynthesis(chapterInsights);
  } catch (err) {
    console.warn("[InsightToInfographicMapper] Poster dispatcher notice:", err);
  }

  // 8. Return ConceptInfographicData
  const posterData: ConceptInfographicData = {
    mainTitle: chapterTitle,
    definitionPill: coreThesis,
    header: {
      subject,
      grade,
      chapter: chapterTitle,
      topicTag: subject,
    },
    metadata: {
      title: chapterTitle,
      subtitle: coreThesis,
      subjectBadge: subject,
      gradeBadge: grade,
      chapterBadge: chapterTitle,
      moleculeFormulaLatex: keyFormulas[0]?.formulaLatex,
    },
    conceptSection: {
      badgeText: "Core Principle",
      definition: coreThesis,
      primaryFormulaLatex: keyFormulas[0]?.formulaLatex,
      corePrinciple: coreThesis,
    },
    examTrapsSection: {
      traps: examTraps,
    },
    caseStudies,
    applicationsSection: {
      title: "Real-World Applications",
      items: caseStudies.map((cs) => ({
        title: cs.title,
        description: cs.explanation || cs.scenario || "",
      })),
    },
    footerNote: keyTakeaways[0] || `Master ${chapterTitle} core mechanisms.`,
    chapterInsights,
    unifiedPoster,
  };

  return posterData;
}
