import React from "react";
import { UnifiedPosterDomain } from "../../../../types/unifiedInfographicTypes";
import { SectionFormulaLineSVG } from "./SectionFormulaLineSVG";
import { PrismRefractionSVG } from "./PrismRefractionSVG";
import { ChemistryApparatusHaberSVG } from "./ChemistryApparatusHaberSVG";
import { HistoryTimelineVennSVG } from "./HistoryTimelineVennSVG";
import { CoordinateGeometrySVG } from "./CoordinateGeometrySVG";
import { HumanEyeAnatomySVG } from "./HumanEyeAnatomySVG";
import { OrganicMoleculeSkeletonsSVG } from "./OrganicMoleculeSkeletonsSVG";
import { HumanitiesMigrationFlowSVG } from "./HumanitiesMigrationFlowSVG";
import { PhysicsDiagramSVG } from "../../PhysicsDiagramSVG";
import { ChemistryDiagramSVG } from "../../ChemistryDiagramSVG";
import { MathBioDiagramSVG } from "../../MathBioDiagramSVG";
import { RespiratoryPathwaySVG } from "./RespiratoryPathwaySVG";
import { CircularMotionSVG } from "./CircularMotionSVG";

export interface SchematicDiagramDispatcherProps {
  domain: UnifiedPosterDomain;
  idx: number;
  chapterTitle?: string;
  moduleTitle?: string;
}

/**
 * Precision schematic dispatcher rendering authentic scientific & mathematical SVGs
 * strictly matched to the chapter's genuine subject matter and topic.
 */
export const SchematicDiagramDispatcher: React.FC<SchematicDiagramDispatcherProps> = ({
  domain,
  idx,
  chapterTitle = "",
  moduleTitle = "",
}) => {
  const cleanChapter = chapterTitle.toLowerCase();
  const cleanMod = moduleTitle.toLowerCase();
  const combined = `${cleanChapter} ${cleanMod}`;

  // 1. Mathematics Domain Schematics
  if (domain === "mathematics") {
    if (combined.includes("section") || combined.includes("trisection") || combined.includes("division")) {
      if (idx === 1 || cleanMod.includes("trisection")) {
        return <SectionFormulaLineSVG mode="trisection" />;
      }
      return <SectionFormulaLineSVG mode="internal_division" />;
    }
    if (combined.includes("coordinate") || combined.includes("slope") || combined.includes("straight line") || combined.includes("intercept")) {
      return <CoordinateGeometrySVG />;
    }
    // Generic Mathematics: function curve, inflection, calculus & algebra
    if (idx <= 1) {
      return <MathBioDiagramSVG type="math" />;
    }
    return null;
  }

  // 2. Physics Domain Schematics
  if (domain === "physics") {
    // Prism & Spectrum
    if (combined.includes("prism") || combined.includes("dispersion") || combined.includes("spectrum")) {
      if (idx === 0 || cleanMod.includes("derivation") || cleanMod.includes("formula") || cleanMod.includes("ray")) {
        return <PrismRefractionSVG showCharacteristicCurve={false} />;
      }
      if (idx === 1 || cleanMod.includes("concept") || cleanMod.includes("curve") || cleanMod.includes("understanding")) {
        return <PrismRefractionSVG showCharacteristicCurve={true} />;
      }
    }
    // Current Electricity & Circuits
    if (combined.includes("circuit") || combined.includes("electric") || combined.includes("current") || combined.includes("voltage") || combined.includes("ohm") || combined.includes("resistance")) {
      if (idx <= 1) return <PhysicsDiagramSVG type="electricity" />;
    }
    // Lenses & Optics (Non-prism)
    if (combined.includes("lens") || combined.includes("mirror") || combined.includes("optics") || combined.includes("refraction") || combined.includes("reflection") || combined.includes("light") || combined.includes("ray")) {
      if (idx <= 1) return <PhysicsDiagramSVG type="optics" />;
    }
    // Circular Motion & Centripetal Dynamics
    if (combined.includes("circular") || combined.includes("centripetal") || combined.includes("centrifugal") || combined.includes("rotat") || combined.includes("angular")) {
      return <CircularMotionSVG />;
    }
    // Kinematics, Motion & Force
    if (combined.includes("motion") || combined.includes("kinemat") || combined.includes("velocity") || combined.includes("force") || combined.includes("newton") || combined.includes("momentum") || combined.includes("work") || combined.includes("energy")) {
      if (idx <= 1) return <PhysicsDiagramSVG type="kinematics" />;
    }
    // Default physics schematic for other physics chapters
    if (idx === 0) {
      return <PhysicsDiagramSVG type="kinematics" />;
    }
    return null;
  }

  // 3. Chemistry Domain Schematics
  if (domain === "chemistry") {
    // Ammonia & Gas Prep Apparatus
    if (combined.includes("ammonia") || combined.includes("haber") || combined.includes("gas prep")) {
      if (cleanMod.includes("haber") || cleanMod.includes("manufacture") || cleanMod.includes("process") || idx === 2) {
        return <ChemistryApparatusHaberSVG mode="haber_flowchart" />;
      }
      return <ChemistryApparatusHaberSVG mode="apparatus" />;
    }
    // Organic Chemistry & Carbon Skeletons
    if (combined.includes("carbon") || combined.includes("organic") || combined.includes("iupac") || combined.includes("hydrocarbon") || combined.includes("alkane") || combined.includes("isomer")) {
      return <OrganicMoleculeSkeletonsSVG />;
    }
    // Acids, Bases, Salts & Fountain Experiment
    if (combined.includes("acid") || combined.includes("base") || combined.includes("salt") || combined.includes("fountain") || combined.includes("solubility") || combined.includes("litmus")) {
      return <ChemistryDiagramSVG isAcidBaseOrFountain={true} isAmmoniaOrPyramidal={false} />;
    }
    // Molecular Geometry & Bonds
    if (combined.includes("molecule") || combined.includes("bond") || combined.includes("pyramidal") || combined.includes("hybrid")) {
      return <ChemistryDiagramSVG isAcidBaseOrFountain={false} isAmmoniaOrPyramidal={true} />;
    }
    // Default Chemistry fallback for idx <= 1 (NEVER leave blank white box!)
    if (idx <= 1) {
      return <ChemistryDiagramSVG isAcidBaseOrFountain={false} isAmmoniaOrPyramidal={true} />;
    }
    return null;
  }

  // 4. Biology Domain Schematics
  if (domain === "biology") {
    if (combined.includes("eye") || combined.includes("vision") || combined.includes("retina") || combined.includes("cornea") || combined.includes("myopia")) {
      if (idx <= 1) return <HumanEyeAnatomySVG />;
    }
    if (combined.includes("air") || combined.includes("respirat") || combined.includes("breath") || combined.includes("lung") || combined.includes("alveol") || combined.includes("journey")) {
      if (idx <= 1) return <RespiratoryPathwaySVG />;
    }
    // Cellular and biochemical pathway
    if (idx <= 1) {
      return <MathBioDiagramSVG type="bio" />;
    }
    return null;
  }

  // 5. Social Science / History Domain Schematics
  if (domain === "social_science") {
    if (combined.includes("nationalism") || combined.includes("revolution") || combined.includes("napoleon") || combined.includes("europe") || combined.includes("unification") || combined.includes("history")) {
      if (idx === 0 || cleanMod.includes("chain") || cleanMod.includes("chronology") || cleanMod.includes("idea")) {
        return <HistoryTimelineVennSVG mode="timeline" />;
      }
      if (idx === 1 || idx === 2 || cleanMod.includes("connection") || cleanMod.includes("transformation") || cleanMod.includes("forces")) {
        return <HistoryTimelineVennSVG mode="venn" />;
      }
    }
    if (combined.includes("migration") || combined.includes("population") || combined.includes("demographic") || combined.includes("geography")) {
      return <HumanitiesMigrationFlowSVG />;
    }
    if (idx === 0) {
      return <HistoryTimelineVennSVG mode="timeline" />;
    }
    return null;
  }

  return null;
};
