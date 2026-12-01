/**
 * documentMetadataService.ts
 * Extracts chapter titles, academic disciplines, and question paper metadata
 * from parsed document markdown.
 */

import { normalizeSubjectName, classifyAcademicDiscipline } from "../state/sessionStore";

export interface DocumentMetadataResult {
  detectedTitle: string;
  detectedChapter: string;
  normalizedSubject: string;
  isQuestionPaper: boolean;
  validationReason: string;
  detectedDocType: string;
}

export async function resolveDocumentMetadata(
  markdown: string,
  filename: string,
  isPYQMode: boolean
): Promise<DocumentMetadataResult> {
  let detectedTitle = "";
  let detectedChapter = "";
  let detectedSubjectFromDoc = "";

  if (markdown) {
    const chapterMatch =
      markdown.match(/^#+\s*Chapter:\s*(.+)$/im) ||
      markdown.match(/^#+\s*Topic:\s*(.+)$/im) ||
      markdown.match(/^Chapter:\s*(.+)$/im) ||
      markdown.match(/^Title:\s*(.+)$/im) ||
      markdown.match(/^#+\s*(.+)$/m);

    if (chapterMatch && chapterMatch[1]) {
      const rawH = chapterMatch[1].replace(/[\*\_\[\]`#]/g, "").trim();
      if (
        rawH.length > 2 &&
        !rawH.toLowerCase().startsWith("file_") &&
        !rawH.toLowerCase().startsWith("slide_") &&
        !/^[0-9\s_.-]+$/.test(rawH) &&
        !rawH.toLowerCase().includes("topic header text")
      ) {
        detectedTitle = rawH;
        detectedChapter = rawH;
      }
    }

    if (!detectedTitle || /^[0-9\s_.-]+$/.test(detectedTitle)) {
      const allHeadings = markdown.match(/^#+\s*(.+)$/gm) || [];
      for (const h of allHeadings) {
        const cleanH = h.replace(/^#+\s*/, "").replace(/[\*\_\[\]`#]/g, "").trim();
        const candidate = cleanH
          .replace(/^Chapter:\s*/i, "")
          .replace(/^Topic:\s*/i, "")
          .replace(/^Title:\s*/i, "")
          .trim();
        if (
          candidate.length > 2 &&
          !/^Subject:/i.test(candidate) &&
          !/^[0-9\s_.-]+$/.test(candidate) &&
          !candidate.toLowerCase().startsWith("file_") &&
          !candidate.toLowerCase().startsWith("slide_") &&
          !candidate.toLowerCase().includes("topic header text")
        ) {
          detectedTitle = candidate;
          detectedChapter = candidate;
          break;
        }
      }
    }

    const subjectMatch =
      markdown.match(/^#+\s*Subject:\s*([A-Za-z\s]+)$/im) ||
      markdown.match(/\[DOC_TYPE:[^\]]*\|\s*SUBJECT:\s*([A-Za-z\s]+)[^\]]*\]/i);

    if (subjectMatch && subjectMatch[1]) {
      const parsedSubj = normalizeSubjectName(subjectMatch[1].trim());
      if (parsedSubj && parsedSubj !== "All Science") {
        detectedSubjectFromDoc = parsedSubj;
      }
    }
  }

  let normalizedSubject = detectedSubjectFromDoc || (await classifyAcademicDiscipline(markdown, filename));

  if (normalizedSubject === "All Science" || !normalizedSubject) {
    if (
      markdown.match(
        /(\bNH_?3\b|ammonia|haber process|hydrochloric acid|nitric acid|sulfuric acid|periodic table|chemical reaction|titration|covalent bond|ionic bond|molar mass|vapour density)/i
      )
    ) {
      normalizedSubject = "Chemistry";
    }
  }

  const isPhysicsContent =
    /\b(physics|velocity|acceleration|displacement|kinematics|gravitation|gravity|momentum|inertia|optics|reflection|refraction|focal length|prism|lens|mirror|convex|concave|myopia|hypermetropia|electricity|electric current|potential difference|voltage|resistance|resistivity|ohm's law|ohms law|circuit|resistor|ammeter|voltmeter|magnetic field|electromagnet|solenoid|fleming|electric motor|generator|electromagnetic induction|ray diagram|speed of light|lens formula|mirror formula|joule|watt|newton|newton's law|newtons law|laws of motion|friction|mechanics|electrostatics|coulomb|kinetic energy|potential energy|thermodynamics|sound|echo|frequency|wavelength|amplitude|hertz|simple harmonic|pendulum|torque|rotational motion|viscosity|surface tension|bernoulli|photoelectric|semiconductor|logic gate|bhautik|bhautiki)\b/i.test(
      markdown
    ) ||
    /\b(भौतिक|गति|वेग|त्वरण|विस्थापन|न्यूटन|जड़त्व|संवेग|गुरुत्वाकर्षण|कार्य|ऊर्जा|शक्ति|प्रकाश|परावर्तन|अपवर्तन|दर्पण|लेंस|प्रिज्म|विद्युत|धारा|विभवांतर|प्रतिरोध|ओम|परिपथ|चुंबक|चुंबकीय|ध्वनि|तरंग|बल|द्रव्यमान)\b/.test(
      markdown
    );

  if (isPhysicsContent && (normalizedSubject === "Mathematics" || normalizedSubject === "All Science")) {
    console.log(`[REST Server] Subject corrected from "${normalizedSubject}" to "Physics" due to physical laws and concepts.`);
    normalizedSubject = "Physics";
  }

  if (!detectedTitle || /^[0-9\s_.-]+$/.test(detectedTitle)) {
    const cleanName = filename
      .replace(/\.[^/.]+$/, "")
      .replace(/^[0-9a-fA-F_-]{10,}/, "")
      .replace(/_/g, " ")
      .trim();

    if (
      cleanName &&
      cleanName.length > 2 &&
      !/^(image|img|scan|doc|document|photo|file|\d+)$/i.test(cleanName) &&
      !/^[0-9\s_.-]+$/.test(cleanName)
    ) {
      detectedTitle = cleanName;
      detectedChapter = cleanName;
    } else {
      detectedTitle = `${normalizedSubject} Document Notes`;
      detectedChapter = detectedTitle;
    }
  }

  // PYQ Question Paper Validation Guardrail
  let isQuestionPaper = Boolean(isPYQMode);
  let validationReason = "";
  let detectedDocType = isPYQMode ? "question_paper" : "study_material";

  if (isPYQMode && markdown) {
    const docTypeMatch = markdown.match(
      /\[DOC_TYPE:\s*([A-Z_]+)(?:\s*\|\s*REASON:\s*([^\]]+))?(?:\s*\|\s*SUBJECT:\s*([^\]]+))?\]/i
    );

    if (docTypeMatch) {
      const typeStr = docTypeMatch[1].toUpperCase();
      if (
        typeStr.includes("NON_QUESTION_PAPER") ||
        typeStr.includes("IRRELEVANT") ||
        typeStr.includes("NOTES")
      ) {
        isQuestionPaper = false;
        detectedDocType = typeStr.toLowerCase();
        validationReason = docTypeMatch[2]
          ? docTypeMatch[2].trim()
          : "Document me questions, numerical problems ya exam sections nahi mile.";
      }
    } else {
      const hasQuestions =
        /(Q\d+|Question\s*\d+|Section\s+[A-E]|Marks|Find\s+the|Calculate|Prove\s+that|प्रश्न\s*\d+|अंक|खण्ड)/i.test(
          markdown
        );
      if (!hasQuestions && markdown.length > 50) {
        isQuestionPaper = false;
        detectedDocType = "notes_or_text";
        validationReason = "Is document me distinct questions ya exam marking patterns nahi mile.";
      }
    }
  }

  return {
    detectedTitle,
    detectedChapter,
    normalizedSubject,
    isQuestionPaper,
    validationReason,
    detectedDocType,
  };
}
