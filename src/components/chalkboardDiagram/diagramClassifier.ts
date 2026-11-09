import { DiagramType, BioSubTopic, LewisMolecule, AtomDetail } from "./types";

export interface SpeechClassification {
  diagramType?: DiagramType;
  lewisMolecule?: LewisMolecule;
  bioSubTopic?: BioSubTopic;
}

export function classifySpeechText(speechText: string): SpeechClassification | null {
  if (!speechText) return null;
  const norm = speechText.toLowerCase();

  if (norm.match(/quad|quadratic|parabola|x\^2|curve|vertex/)) {
    return { diagramType: "math_quad" };
  } else if (norm.match(/triangle|trigonometr|angle|theta|sine|cosine|pythagor/)) {
    return { diagramType: "math_trig" };
  } else if (norm.match(/incline|ramp|force|gravity|friction|mass|newton|weight/)) {
    return { diagramType: "physics_ramp" };
  } else if (norm.match(/wave|frequency|amplitude|cycle|sine|transverse/)) {
    return { diagramType: "physics_wave" };
  } else if (norm.match(/bohr|shell|electron|atom|nucleus|proton|neutron|orbit|atomic/)) {
    return { diagramType: "chemistry_bohr" };
  } else if (norm.match(/bond|structure|covalent|lewis|skeletal|h2o|co2|ch4|h_2o/)) {
    let lewisMolecule: LewisMolecule = "h2o";
    if (norm.match(/co2|carbon dioxide/)) {
      lewisMolecule = "co2";
    } else if (norm.match(/ch4|methane/)) {
      lewisMolecule = "ch4";
    }
    return { diagramType: "chemistry_lewis", lewisMolecule };
  } else if (norm.match(/cell|plant|animal|nucleus|organelle|vacuole|mitochondria|chloroplast|membrane|photosynthesis|calvin|light reaction|chlorophyll|dna|helix|nucleotide|neuron|nerve|axon|soma|dendrite|biology|botany|zoology/)) {
    let bioSubTopic: BioSubTopic = "plant_cell";
    if (norm.match(/photosynthesis|calvin|light reaction|chlorophyll/)) {
      bioSubTopic = "photosynthesis";
    } else if (norm.match(/dna|helix|nucleotide|genetics/)) {
      bioSubTopic = "dna";
    } else if (norm.match(/neuron|nerve|axon|soma|dendrite/)) {
      bioSubTopic = "neuron";
    } else if (norm.match(/animal/)) {
      bioSubTopic = "animal_cell";
    }
    return { diagramType: "bio_cell", bioSubTopic };
  } else if (norm.match(/gate|logic|circuit|binary|and gate|or gate|xor|nand|boolean/)) {
    return { diagramType: "cs_logic" };
  } else if (norm.match(/supply|demand|equilibrium|price|quantity|buyer|seller|market/)) {
    return { diagramType: "econ_supply" };
  }

  return null;
}

export function getAtomDetails(num: number): AtomDetail {
  const list: Record<number, AtomDetail> = {
    1: { sym: "H", name: "Hydrogen", shells: [1], color: "#ffffff" },
    2: { sym: "He", name: "Helium", shells: [2], color: "#fde047" },
    3: { sym: "Li", name: "Lithium", shells: [2, 1], color: "#34d399" },
    4: { sym: "Be", name: "Beryllium", shells: [2, 2], color: "#34d399" },
    5: { sym: "B", name: "Boron", shells: [2, 3], color: "#f472b6" },
    6: { sym: "C", name: "Carbon", shells: [2, 4], color: "#ea580c" },
    7: { sym: "N", name: "Nitrogen", shells: [2, 5], color: "#60a5fa" },
    8: { sym: "O", name: "Oxygen", shells: [2, 6], color: "#f43f5e" },
    9: { sym: "F", name: "Fluorine", shells: [2, 7], color: "#a78bfa" },
    10: { sym: "Ne", name: "Neon", shells: [2, 8], color: "#fb7185" },
  };
  return list[num] || { sym: "C", name: "Carbon", shells: [2, 4], color: "#ea580c" };
}
