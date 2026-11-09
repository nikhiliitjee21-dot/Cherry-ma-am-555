import React from "react";
import { renderTextWithKatex } from "./katexUtils";
import { ChemistryDiagramSVG } from "./ChemistryDiagramSVG";
import { PhysicsDiagramSVG } from "./PhysicsDiagramSVG";
import { MathBioDiagramSVG } from "./MathBioDiagramSVG";

export interface CenterVisualDiagramProps {
  centerVisual?: {
    visualType?: string;
    labelA?: string;
    labelB?: string;
    description?: string;
  } | null;
  cleanSubject?: string;
  cleanMainTitle?: string;
  cleanTopicTag?: string;
}

export const CenterVisualDiagram: React.FC<CenterVisualDiagramProps> = (props) => {
  const centerVisual = props?.centerVisual;
  const cleanSubject = props?.cleanSubject || "";
  const cleanMainTitle = props?.cleanMainTitle || "";
  const cleanTopicTag = props?.cleanTopicTag || "";

  const safeVisual =
    typeof centerVisual === "object" && centerVisual !== null
      ? centerVisual
      : typeof centerVisual === "string"
      ? { visualType: centerVisual }
      : {};
  const vType = (safeVisual.visualType || "").toLowerCase();
  const subj = cleanSubject.toLowerCase();
  const topic = (cleanMainTitle || cleanTopicTag || "").toLowerCase();

  const isMath =
    vType === "graph" ||
    vType === "geometric" ||
    subj.includes("math") ||
    subj.includes("calc") ||
    subj.includes("algebra") ||
    topic.includes("quadrat") ||
    topic.includes("trig") ||
    topic.includes("matrix") ||
    topic.includes("calculus") ||
    topic.includes("integr");
  const isChem =
    vType === "chemical" ||
    vType === "reaction" ||
    subj.includes("chem") ||
    topic.includes("reaction") ||
    topic.includes("acid") ||
    topic.includes("periodic") ||
    topic.includes("carbon") ||
    topic.includes("bond") ||
    topic.includes("haber") ||
    topic.includes("ammonia") ||
    topic.includes("compound");
  const isBio =
    vType === "biological" ||
    vType === "cell" ||
    subj.includes("bio") ||
    subj.includes("botany") ||
    subj.includes("zoology") ||
    topic.includes("cell") ||
    topic.includes("dna") ||
    topic.includes("plant") ||
    topic.includes("eye") ||
    topic.includes("life") ||
    topic.includes("heredity");
  const isCS =
    vType === "flowchart" ||
    vType === "circuit" ||
    subj.includes("comp") ||
    subj.includes("code") ||
    subj.includes("cs");
  const isElectricity =
    topic.includes("electric") ||
    topic.includes("circuit") ||
    topic.includes("current") ||
    topic.includes("ohm") ||
    topic.includes("resistan") ||
    topic.includes("magnet");
  const isOptics =
    topic.includes("light") ||
    topic.includes("optics") ||
    topic.includes("lens") ||
    topic.includes("mirror") ||
    topic.includes("reflect") ||
    topic.includes("refract");
  const isKinematics =
    topic.includes("relative") ||
    topic.includes("boat") ||
    topic.includes("motion") ||
    topic.includes("velocity") ||
    topic.includes("speed") ||
    topic.includes("kinemat");

  const isAmmoniaOrPyramidal =
    topic.includes("ammonia") ||
    topic.includes("nh3") ||
    topic.includes("pyramid") ||
    topic.includes("lone pair");
  const isAcidBaseOrFountain =
    topic.includes("fountain") ||
    topic.includes("solubility") ||
    topic.includes("hcl") ||
    topic.includes("indicator") ||
    topic.includes("phenolphthalein") ||
    topic.includes("litmus");

  const renderSvg = () => {
    if (isAcidBaseOrFountain || isAmmoniaOrPyramidal || isChem) {
      return (
        <ChemistryDiagramSVG
          isAcidBaseOrFountain={isAcidBaseOrFountain}
          isAmmoniaOrPyramidal={isAmmoniaOrPyramidal}
        />
      );
    }

    if (isOptics) return <PhysicsDiagramSVG type="optics" />;
    if (isElectricity) return <PhysicsDiagramSVG type="electricity" />;
    if (isKinematics) return <PhysicsDiagramSVG type="kinematics" />;
    if (isMath) return <MathBioDiagramSVG type="math" />;
    if (isBio) return <MathBioDiagramSVG type="bio" />;
    if (isCS) return <MathBioDiagramSVG type="cs" />;

    return <MathBioDiagramSVG type="generic" />;
  };

  return (
    <div className="col-span-6 rounded-2xl border border-slate-100 bg-gradient-to-b from-sky-50/40 via-white to-sky-50/60 p-3.5 flex flex-col items-center justify-between relative overflow-hidden shadow-inner min-h-[190px]">
      <div className="w-full flex items-center justify-between px-6 mb-1 text-[11px] font-bold">
        <span className="text-sky-800 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-sky-600"></span>
          <span
            dangerouslySetInnerHTML={{
              __html: renderTextWithKatex(
                safeVisual.labelA ||
                  (cleanSubject.includes("CHEM")
                    ? "Reactant State"
                    : cleanSubject.includes("MATH")
                    ? "Function f(x)"
                    : "Entity A")
              ),
            }}
          />
        </span>
        <span className="text-rose-800 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-rose-600"></span>
          <span
            dangerouslySetInnerHTML={{
              __html: renderTextWithKatex(
                safeVisual.labelB ||
                  (cleanSubject.includes("CHEM")
                    ? "Product Equilibrium"
                    : cleanSubject.includes("MATH")
                    ? "Transformation"
                    : "Entity B")
              ),
            }}
          />
        </span>
      </div>

      {renderSvg()}

      <div
        className="text-[10px] text-slate-500 font-medium italic mt-1 text-center"
        dangerouslySetInnerHTML={{
          __html: renderTextWithKatex(
            safeVisual.description ||
              "Visual representation of interacting variables and reference conditions"
          ),
        }}
      />
    </div>
  );
};
