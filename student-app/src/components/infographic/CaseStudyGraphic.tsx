import React from "react";
import { renderKatex } from "./katexUtils";

export interface CaseStudyGraphicProps {
  idx: number;
  cs: {
    title?: string;
    observationText?: string;
    formulaLatex?: string;
    diagramType?: string;
  };
  cleanSubject: string;
  cleanMainTitle: string;
  cleanTopicTag: string;
}

export const CaseStudyGraphic: React.FC<CaseStudyGraphicProps> = ({
  idx,
  cs,
  cleanSubject,
  cleanMainTitle,
  cleanTopicTag,
}) => {
  const subj = cleanSubject.toLowerCase();
  const topic = (cleanMainTitle || cleanTopicTag || "").toLowerCase();

  const isChem =
    subj.includes("chem") ||
    cs.diagramType === "reaction" ||
    topic.includes("acid") ||
    topic.includes("react") ||
    topic.includes("compound");
  const isMath =
    subj.includes("math") ||
    cs.diagramType === "graph" ||
    topic.includes("quadrat") ||
    topic.includes("trig") ||
    topic.includes("calculus") ||
    topic.includes("matrix");
  const isElectricity =
    topic.includes("electric") ||
    topic.includes("circuit") ||
    topic.includes("ohm") ||
    topic.includes("resistan") ||
    topic.includes("current");
  const isKinematics =
    cs.diagramType === "same_direction" ||
    cs.diagramType === "opposite_direction" ||
    cs.diagramType === "a_at_rest" ||
    cs.diagramType === "b_at_rest" ||
    topic.includes("relative") ||
    topic.includes("boat") ||
    topic.includes("motion") ||
    topic.includes("speed");

  if (isChem) {
    const csTitle = (cs.title || "").toLowerCase();
    const csObs = (cs.observationText || "").toLowerCase();
    const csForm = (cs.formulaLatex || "").toLowerCase();
    const isLabPrep =
      csTitle.includes("lab") ||
      csTitle.includes("nh4cl") ||
      csObs.includes("nh4cl") ||
      csObs.includes("flask") ||
      csForm.includes("ca(oh)");
    const isHydrolysis =
      csTitle.includes("hydroly") ||
      csTitle.includes("mg3n2") ||
      csObs.includes("nitride") ||
      csForm.includes("mg3n2") ||
      csForm.includes("aln");
    const isFountain =
      csTitle.includes("fountain") ||
      csTitle.includes("solubil") ||
      csObs.includes("fountain") ||
      csObs.includes("solub") ||
      csForm.includes("702");
    const isCatalyticOx =
      csTitle.includes("ostwald") ||
      csTitle.includes("oxidat") ||
      csTitle.includes("pt") ||
      csObs.includes("platinum") ||
      csForm.includes("no");
    const isLeChatelier =
      csTitle.includes("le chatelier") ||
      csTitle.includes("pressure") ||
      csTitle.includes("shift") ||
      csForm.includes("delta n");

    return (
      <svg className="w-full h-full" viewBox="0 0 160 40">
        {isLabPrep ||
        (idx === 0 &&
          (topic.includes("ammonia") || topic.includes("compound")) &&
          !isCatalyticOx &&
          !isFountain) ? (
          <>
            <path d="M 18 26 L 36 26 L 32 14 L 22 14 Z" fill="#fee2e2" stroke="#ef4444" strokeWidth="1" />
            <path d="M 27 14 L 27 8 L 48 8 L 48 24 L 62 24" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x="62" y="10" width="18" height="24" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1" />
            <text x="71" y="24" fontSize="6.5" textAnchor="middle" fontWeight="bold" fill="#b45309">CaO</text>
            <path d="M 80 18 L 102 18 L 102 10" fill="none" stroke="#64748b" strokeWidth="1.5" />
            <rect x="94" y="4" width="16" height="12" rx="2" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="102" y="13" fontSize="6.5" textAnchor="middle" fontWeight="bold" fill="#0284c7">NH₃</text>
            <text x="135" y="22" fontSize="7" textAnchor="middle" fontWeight="bold" fill="#dc2626">Slanted Tube</text>
          </>
        ) : isHydrolysis ? (
          <>
            <rect x="12" y="10" width="40" height="22" rx="3" fill="#f1f5f9" stroke="#475569" strokeWidth="1" />
            <text x="32" y="24" fontSize="7" textAnchor="middle" fontWeight="bold" fill="#334155">Mg₃N₂ + H₂O</text>
            <line x1="56" y1="21" x2="84" y2="21" stroke="#059669" strokeWidth="1.5" />
            <polygon points="84,19 90,21 84,23" fill="#059669" />
            <rect x="92" y="10" width="56" height="22" rx="3" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" />
            <text x="120" y="20" fontSize="6.5" textAnchor="middle" fontWeight="bold" fill="#15803d">Mg(OH)₂ +</text>
            <text x="120" y="28" fontSize="7" textAnchor="middle" fontWeight="bold" fill="#15803d">2NH₃ ↑</text>
          </>
        ) : isFountain ||
          (idx === 2 && (topic.includes("ammonia") || topic.includes("compound"))) ? (
          <>
            <circle cx="45" cy="18" r="14" fill="#f0f9ff" stroke="#0284c7" strokeWidth="1.5" />
            <path d="M 45 32 L 45 38" stroke="#64748b" strokeWidth="2" />
            <line x1="45" y1="38" x2="45" y2="20" stroke="#ef4444" strokeWidth="1.5" />
            <path d="M 43 20 Q 45 10 47 20" stroke="#2563eb" strokeWidth="2" fill="none" />
            <circle cx="45" cy="14" r="2" fill="#2563eb" />
            <text x="105" y="17" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#1d4ed8">1:702 Vol Fountain</text>
            <text x="105" y="27" fontSize="7" textAnchor="middle" fill="#dc2626">Red Litmus → Blue</text>
          </>
        ) : isCatalyticOx ||
          (idx === 3 && (topic.includes("ammonia") || topic.includes("compound"))) ? (
          <>
            <rect x="12" y="10" width="34" height="22" rx="3" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="29" y="24" fontSize="7" textAnchor="middle" fontWeight="bold" fill="#0284c7">4NH₃+5O₂</text>
            <line x1="50" y1="21" x2="72" y2="21" stroke="#f59e0b" strokeWidth="1.5" />
            <rect x="74" y="8" width="14" height="26" rx="2" fill="#fef08a" stroke="#ea580c" strokeWidth="1.5" />
            <text x="81" y="23" fontSize="6.5" textAnchor="middle" fontWeight="bold" fill="#c2410c">Pt 800°</text>
            <line x1="90" y1="21" x2="110" y2="21" stroke="#ea580c" strokeWidth="1.5" />
            <polygon points="110,19 116,21 110,23" fill="#ea580c" />
            <rect x="118" y="10" width="34" height="22" rx="3" fill="#ffedd5" stroke="#f97316" strokeWidth="1" />
            <text x="135" y="24" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#c2410c">4NO+6H₂O</text>
          </>
        ) : isLeChatelier || idx === 1 ? (
          <>
            <rect x="15" y="6" width="130" height="28" rx="4" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1.5" />
            <path d="M 26 12 L 26 28" stroke="#dc2626" strokeWidth="2" />
            <polygon points="23,20 26,28 29,20" fill="#dc2626" />
            <path d="M 134 12 L 134 28" stroke="#dc2626" strokeWidth="2" />
            <polygon points="131,20 134,28 137,20" fill="#dc2626" />
            <text x="80" y="18" fontSize="8" textAnchor="middle" fontWeight="bold" fill="#15803d">P ↑ (200 atm) Equilibrium Shift</text>
            <text x="80" y="28" fontSize="7" textAnchor="middle" fill="#64748b">4 volumes Reactant → 2 volumes NH₃</text>
          </>
        ) : (
          <>
            <rect x="15" y="10" width="36" height="22" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
            <text x="33" y="24" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#0284c7">N₂ + 3H₂</text>
            <line x1="56" y1="21" x2="88" y2="21" stroke="#059669" strokeWidth="1.5" />
            <polygon points="88,19 94,21 88,23" fill="#059669" />
            <rect x="98" y="10" width="45" height="22" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1" />
            <text x="120" y="24" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#15803d">2NH₃ (Exo)</text>
          </>
        )}
      </svg>
    );
  }

  if (isElectricity) {
    return (
      <svg className="w-full h-full" viewBox="0 0 160 40">
        {idx === 0 && (
          <>
            <rect x="20" y="14" width="30" height="14" fill="#fef3c7" stroke="#d97706" rx="2" />
            <line x1="50" y1="21" x2="70" y2="21" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="70" y="14" width="30" height="14" fill="#fef3c7" stroke="#d97706" rx="2" />
            <text x="80" y="10" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#d97706">Series: R₁ + R₂</text>
          </>
        )}
        {idx === 1 && (
          <>
            <line x1="25" y1="20" x2="45" y2="10" stroke="#0f172a" strokeWidth="1.5" />
            <line x1="25" y1="20" x2="45" y2="30" stroke="#0f172a" strokeWidth="1.5" />
            <rect x="45" y="4" width="30" height="12" fill="#e0f2fe" stroke="#0284c7" rx="2" />
            <rect x="45" y="24" width="30" height="12" fill="#e0f2fe" stroke="#0284c7" rx="2" />
            <text x="110" y="22" fontSize="7.5" fontWeight="bold" fill="#0284c7">Parallel: 1/R</text>
          </>
        )}
        {idx === 2 && (
          <>
            <path d="M 20 28 L 140 10" stroke="#dc2626" strokeWidth="2" />
            <text x="80" y="26" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#dc2626">Ohmic: V ∝ I</text>
          </>
        )}
        {idx === 3 && (
          <>
            <circle cx="80" cy="20" r="14" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
            <text x="80" y="23" fontSize="7.5" textAnchor="middle" fontWeight="bold" fill="#dc2626">P = I²R</text>
          </>
        )}
      </svg>
    );
  }

  if (isMath) {
    return (
      <svg className="w-full h-full" viewBox="0 0 160 40">
        <line x1="10" y1="25" x2="150" y2="25" stroke="#94a3b8" strokeWidth="1" />
        {idx === 0 && (
          <>
            <path d="M 30 35 Q 80 5 130 35" stroke="#059669" strokeWidth="2" fill="none" />
            <circle cx="48" cy="25" r="3" fill="#059669" />
            <circle cx="112" cy="25" r="3" fill="#059669" />
            <text x="80" y="12" fontSize="8" textAnchor="middle" fontWeight="bold" fill="#059669">D &gt; 0 (2 Roots)</text>
          </>
        )}
        {idx === 1 && (
          <>
            <path d="M 30 5 Q 80 25 130 5" stroke="#0284c7" strokeWidth="2" fill="none" />
            <circle cx="80" cy="25" r="3" fill="#0284c7" />
            <text x="80" y="36" fontSize="8" textAnchor="middle" fontWeight="bold" fill="#0284c7">D = 0 (1 Root)</text>
          </>
        )}
        {idx === 2 && (
          <>
            <path d="M 30 5 Q 80 15 130 5" stroke="#d97706" strokeWidth="2" fill="none" />
            <text x="80" y="36" fontSize="8" textAnchor="middle" fontWeight="bold" fill="#d97706">D &lt; 0 (Complex)</text>
          </>
        )}
        {idx === 3 && (
          <>
            <path d="M 20 35 Q 80 32 140 8" stroke="#7c3aed" strokeWidth="2" fill="none" />
            <line x1="20" y1="8" x2="140" y2="8" stroke="#dc2626" strokeDasharray="2,2" strokeWidth="1" />
            <text x="80" y="20" fontSize="8" textAnchor="middle" fontWeight="bold" fill="#7c3aed">Limit Asymptote</text>
          </>
        )}
      </svg>
    );
  }

  if (isKinematics) {
    return (
      <svg className="w-full h-full" viewBox="0 0 160 40">
        <line x1="10" y1="26" x2="150" y2="26" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
        <circle cx="35" cy="26" r="4" fill="#0284c7" />
        <text x="32" y="38" fontSize="9" fontWeight="bold" fill="#0f172a">A</text>
        <circle cx="125" cy="26" r="4" fill="#dc2626" />
        <text x="122" y="38" fontSize="9" fontWeight="bold" fill="#0f172a">B</text>

        {idx === 0 && (
          <>
            <line x1="35" y1="12" x2="65" y2="12" stroke="#0284c7" strokeWidth="2" />
            <polygon points="65,9 72,12 65,15" fill="#0284c7" />
            <text x="45" y="8" fontSize="8" fontWeight="bold" fill="#0284c7">v_A</text>
            <line x1="125" y1="12" x2="148" y2="12" stroke="#dc2626" strokeWidth="2" />
            <polygon points="148,9 155,12 148,15" fill="#dc2626" />
            <text x="132" y="8" fontSize="8" fontWeight="bold" fill="#dc2626">v_B</text>
          </>
        )}
        {idx === 1 && (
          <>
            <line x1="35" y1="12" x2="65" y2="12" stroke="#0284c7" strokeWidth="2" />
            <polygon points="65,9 72,12 65,15" fill="#0284c7" />
            <text x="45" y="8" fontSize="8" fontWeight="bold" fill="#0284c7">v_A</text>
            <line x1="125" y1="12" x2="98" y2="12" stroke="#dc2626" strokeWidth="2" />
            <polygon points="98,9 91,12 98,15" fill="#dc2626" />
            <text x="105" y="8" fontSize="8" fontWeight="bold" fill="#dc2626">v_B</text>
          </>
        )}
        {idx === 2 && (
          <>
            <text x="24" y="14" fontSize="8" fontWeight="bold" fill="#0284c7">v_A = 0</text>
            <line x1="125" y1="12" x2="148" y2="12" stroke="#dc2626" strokeWidth="2" />
            <polygon points="148,9 155,12 148,15" fill="#dc2626" />
            <text x="132" y="8" fontSize="8" fontWeight="bold" fill="#dc2626">v_B</text>
          </>
        )}
        {idx === 3 && (
          <>
            <line x1="35" y1="12" x2="65" y2="12" stroke="#0284c7" strokeWidth="2" />
            <polygon points="65,9 72,12 65,15" fill="#0284c7" />
            <text x="45" y="8" fontSize="8" fontWeight="bold" fill="#0284c7">v_A</text>
            <text x="114" y="14" fontSize="8" fontWeight="bold" fill="#dc2626">v_B = 0</text>
          </>
        )}
      </svg>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 px-2 text-[10px] font-mono text-slate-700">
      <span className="px-1.5 py-0.5 rounded bg-slate-100 font-bold text-slate-800">
        Case {idx + 1}
      </span>
      <span className="text-slate-400">➔</span>
      <span
        className="font-serif font-bold text-slate-900 truncate max-w-[100px]"
        dangerouslySetInnerHTML={{ __html: renderKatex(cs.formulaLatex || "", false) }}
      />
    </div>
  );
};
