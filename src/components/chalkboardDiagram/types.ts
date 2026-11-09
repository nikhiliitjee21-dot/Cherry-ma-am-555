export interface ChalkboardDiagramProps {
  speechText: string;
}

export type DiagramType =
  | "math_quad"
  | "math_trig"
  | "physics_ramp"
  | "physics_wave"
  | "chemistry_bohr"
  | "chemistry_lewis"
  | "bio_cell"
  | "cs_logic"
  | "econ_supply";

export type BioSubTopic = "plant_cell" | "animal_cell" | "photosynthesis" | "dna" | "neuron";

export type BioFocus = "all" | "nucleus" | "vacuole" | "mitochondria" | "chloroplast";

export type LewisMolecule = "h2o" | "co2" | "ch4";

export type CsGateType = "AND" | "OR" | "XOR" | "NAND";

export interface AtomDetail {
  sym: string;
  name: string;
  shells: number[];
  color: string;
}
