import { SubjectBadge } from "./snapshotTypes";

/**
 * Intelligent Subject Auto-Detection for Canvas Snapshot Styling
 */
export function detectSubjectForSnapshot(text: string, titleStr: string, fallbackSub: string): SubjectBadge {
  const norm = `${text} ${titleStr}`.toLowerCase();

  const chemMatches = (norm.match(/chemistry|reaction|acid|base|salt|organic|inorganic|molecule|atom|bond|covalent|periodic|element|carbon|h2o|co2|catalyst|molecular|equation|valency|hydrocarbon|alkane|alkene|alkyne|ester|saponification|displacement|neutralization|precipitate|litmus|रसायन|अभिक्रिया|अम्ल|क्षारक|लवण|धातु|अधातु|कार्बन|तत्व|परमाणु|अणु|संयोजकता/g) || []).length;
  const physMatches = (norm.match(/physics|gravity|velocity|acceleration|quantum|photon|relativity|newton|joule|einstein|kinematics|optics|lens|mirror|current|voltage|ohm|resistance|mechanics|motion|reflection|refraction|dispersion|solenoid|fleming|generator|भौतिक|गति|वेग|त्वरण|दूरी|विस्थापन|गुरुत्वाकर्षण|कार्य|ऊर्जा|शक्ति|प्रकाश|परावर्तन|अपवर्तन|दर्पण|लेंस|विद्युत|धारा|प्रतिरोध|चुंबक/g) || []).length;
  const bioMatches = (norm.match(/biology|cell|mitochondria|photosynthesis|dna|neuron|organism|organelle|plant|animal|chloroplast|genetics|evolution|anatomy|botany|zoology|excretion|respiration|circulation|nephron|synapse|reflex|hormone|जीव विज्ञान|जैव प्रक्रम|पोषण|श्वसन|परिवहन|उत्सर्जन|तंत्रिका|हार्मोन|जनन|कोशिका|प्रकाश संश्लेषण/g) || []).length;
  const mathMatches = (norm.match(/\\frac|\\sum|\\prod|\\int|quadratic|theorem|trigonometr|algebra|math|matrix|calculus|derive|proof|geometry|triangle|integral|arithmetic progression|hypotenuse|tangent|गणित|वास्तविक संख्याएं|बहुपद|द्विघात|समांतर श्रेढ़ी|त्रिभुज|त्रिकोणमिति|प्रमेय/g) || []).length;

  if (chemMatches > 0 && chemMatches >= physMatches && chemMatches >= bioMatches && chemMatches >= mathMatches) {
    return { name: "CHEMISTRY", icon: "🧪", color: "#34d399", bg: "rgba(52, 211, 153, 0.2)" };
  }
  if (physMatches > 0 && physMatches >= chemMatches && physMatches >= bioMatches && physMatches >= mathMatches) {
    return { name: "PHYSICS", icon: "⚛️", color: "#38bdf8", bg: "rgba(56, 189, 248, 0.2)" };
  }
  if (bioMatches > 0 && bioMatches >= chemMatches && bioMatches >= physMatches && bioMatches >= mathMatches) {
    return { name: "BIOLOGY", icon: "🌿", color: "#4ade80", bg: "rgba(74, 222, 128, 0.2)" };
  }
  if (mathMatches > 0 && mathMatches >= chemMatches && mathMatches >= physMatches && mathMatches >= bioMatches) {
    return { name: "MATHEMATICS", icon: "📐", color: "#facc15", bg: "rgba(250, 204, 21, 0.2)" };
  }
  const cleanDef = (fallbackSub || "STUDY SESSION").toUpperCase();
  return { name: cleanDef, icon: "📖", color: "#c4f500", bg: "rgba(196, 245, 0, 0.2)" };
}
