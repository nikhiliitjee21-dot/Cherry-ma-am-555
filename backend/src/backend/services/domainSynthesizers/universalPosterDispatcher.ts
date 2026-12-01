import { ExtractedChapterInsights } from "../../../types";
import { UnifiedPosterData, UnifiedPosterDomain } from "../../../types/unifiedInfographicTypes";
import { synthesizePhysicsPoster } from "./physicsSynthesizer";
import { synthesizeChemistryPoster } from "./chemistrySynthesizer";
import { synthesizeBiologyPoster } from "./biologySynthesizer";
import { synthesizeMathsPoster } from "./mathsSynthesizer";
import { synthesizeHumanitiesPoster } from "./humanitiesSynthesizer";

export function detectPosterDomain(
  subject: string,
  title: string,
  concepts: string[] = []
): UnifiedPosterDomain {
  const normSubject = (subject || "").toLowerCase().trim();
  const text = `${title} ${concepts.join(" ")}`.toLowerCase();

  // 1. Direct explicit subject matching
  if (normSubject.includes("physic")) return "physics";
  if (normSubject.includes("chem")) return "chemistry";
  if (normSubject.includes("math") || normSubject.includes("calculus") || normSubject.includes("algebra") || normSubject.includes("geometry")) return "mathematics";
  if (normSubject.includes("bio") || normSubject.includes("life science") || normSubject.includes("botany") || normSubject.includes("zoology")) return "biology";
  if (normSubject.includes("histor") || normSubject.includes("geograph") || normSubject.includes("civic") || normSubject.includes("polity") || normSubject.includes("social")) return "social_science";

  // 2. High-precision weighted keyword scoring for generic subject ("Science", "STEM", "")
  let physScore = 0;
  let chemScore = 0;
  let mathScore = 0;
  let bioScore = 0;
  let socScore = 0;

  // Chemistry signals
  const chemRegex = /\b(chem|reaction|reactant|product|acid|base|salt|compound|element|periodic|metal|non-metal|carbon|organic|inorganic|atom|atomic|molecule|molecular|ion|ionic|covalent|bond|haber|ammonia|nh3|molarity|mole|oxidation|reduction|redox|solution|gas prep|precipitate|iupac|isomer|alkane|alkene|alkyne|catalyst|ph\b|litmus|neutraliz)/i;
  const chemMatches = (text.match(new RegExp(chemRegex.source, "gi")) || []).length;
  chemScore += chemMatches * 3;

  // Physics signals
  const physRegex = /\b(physic|kinematic|motion|velocity|acceleration|force|newton|gravity|gravitation|friction|momentum|work|energy|power|prism|refraction|reflection|lens|mirror|optics|light|ray|spectrum|dispersion|angle of deviation|circuit|electric|electricity|current|voltage|resistance|resistor|ohm|magnetic|magnetism|induction|heat|temperature|thermodynamic|sound|wave|frequency|amplitude|oscillation|fluid|pressure|pascal)/i;
  const physMatches = (text.match(new RegExp(physRegex.source, "gi")) || []).length;
  physScore += physMatches * 3;

  // Biology signals
  const bioRegex = /\b(bio|cell|tissue|organ|system|photosynthesis|respiration|digestion|circulation|heart|blood|reproduction|genetics|heredity|evolution|dna|rna|plant|animal|eye|retina|vision|cornea|myopia|brain|neuron|nervous|hormone|enzyme|life process|ecosystem|ecology|microbe|bacteria)/i;
  const bioMatches = (text.match(new RegExp(bioRegex.source, "gi")) || []).length;
  bioScore += bioMatches * 3;

  // Mathematics signals
  const mathRegex = /\b(math|algebra|geometry|coordinate|section formula|trisection|straight line|slope|intercept|trigonometry|sin|cos|tan|calculus|integral|derivative|polynomial|quadratic|discriminant|arithmetic progression|probability|statistics|matrix|matrices|determinant|conic|hyperbola|parabola|circle|theorem|pythagoras)/i;
  const mathMatches = (text.match(new RegExp(mathRegex.source, "gi")) || []).length;
  mathScore += mathMatches * 3;

  // Social Science signals
  const socRegex = /\b(history|histor|nationalism|revolution|napoleon|europe|unification|civic|civics|polity|democracy|constitution|parliament|government|geography|geograph|migration|population|demographic|push factor|pull factor|climate|monsoon|resources|agriculture|trade)/i;
  const socMatches = (text.match(new RegExp(socRegex.source, "gi")) || []).length;
  socScore += socMatches * 3;

  // Low-weight generic indicators (e.g. equation, law, diagram)
  if (/\bequation\b/i.test(text)) {
    if (chemScore > 0) chemScore += 1;
    else if (physScore > 0) physScore += 1;
    else mathScore += 1;
  }

  const scores = [
    { domain: "physics" as UnifiedPosterDomain, score: physScore },
    { domain: "chemistry" as UnifiedPosterDomain, score: chemScore },
    { domain: "mathematics" as UnifiedPosterDomain, score: mathScore },
    { domain: "biology" as UnifiedPosterDomain, score: bioScore },
    { domain: "social_science" as UnifiedPosterDomain, score: socScore },
  ];

  scores.sort((a, b) => b.score - a.score);

  if (scores[0].score > 0) {
    return scores[0].domain;
  }

  // Fallback defaults
  return "physics";
}

export function dispatchUniversalPosterSynthesis(
  insights: ExtractedChapterInsights
): UnifiedPosterData {
  const subject = (insights.subject || "Physics").trim();
  const title = (insights.chapterTitle || "Foundational Concept").trim();
  const grade = (insights.grade || "Class 10").trim();

  const domain = detectPosterDomain(subject, title, insights.coreConcepts);

  switch (domain) {
    case "chemistry":
      return synthesizeChemistryPoster(insights, subject, grade, title);
    case "biology":
      return synthesizeBiologyPoster(insights, subject, grade, title);
    case "mathematics":
      return synthesizeMathsPoster(insights, subject, grade, title);
    case "social_science":
      return synthesizeHumanitiesPoster(insights, subject, grade, title);
    case "physics":
    default:
      return synthesizePhysicsPoster(insights, subject, grade, title);
  }
}
