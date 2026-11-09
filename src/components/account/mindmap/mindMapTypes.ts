/**
 * Mind Map SVG Export Types & Pastel Theme Palettes
 */

export interface DownloadMindMapOptions {
  format: "png" | "svg" | "pdf";
  revisionDeckData: any;
  activeRevisionSession?: any;
  subject?: string;
  grade?: any;
  mindMapStyle?: "slate" | "pastel";
}

export interface PastelTheme {
  fill: string;
  stroke: string;
  text: string;
  badgeBg: string;
  badgeText: string;
}

export interface SubNodePastelTheme {
  fill: string;
  stroke: string;
  text: string;
}

export interface MindMapSubItem {
  type: "concept" | "formula" | "tip";
  text: string;
  label: string;
}

export const getPastelTheme = (index: number): PastelTheme => {
  const themes: PastelTheme[] = [
    {
      fill: "#ffccd5",
      stroke: "#db2777",
      text: "#831843",
      badgeBg: "#fbc4b6",
      badgeText: "#450a0a",
    }, // Pink
    {
      fill: "#ffe3cc",
      stroke: "#ea580c",
      text: "#7c2d12",
      badgeBg: "#fed7aa",
      badgeText: "#431407",
    }, // Peach Orange
    {
      fill: "#f3e8ff",
      stroke: "#7c3aed",
      text: "#4c1d95",
      badgeBg: "#e9d5ff",
      badgeText: "#2e1065",
    }, // Lavender Purple
    {
      fill: "#e2faf5",
      stroke: "#0d9488",
      text: "#115e59",
      badgeBg: "#ccfbf1",
      badgeText: "#042f2e",
    }, // Mint Green
    {
      fill: "#fff9db",
      stroke: "#eab308",
      text: "#713f12",
      badgeBg: "#fef08a",
      badgeText: "#422006",
    }, // Soft Yellow
  ];
  return themes[index % themes.length];
};

export const getSubNodePastelTheme = (parentIdx: number): SubNodePastelTheme => {
  const subThemes: SubNodePastelTheme[] = [
    { fill: "#ccfbf1", stroke: "#0d9488", text: "#042f2e" }, // Mint Green
    { fill: "#f3e8ff", stroke: "#7c3aed", text: "#2e1065" }, // Lavender Purple
    { fill: "#ffe3cc", stroke: "#ea580c", text: "#431407" }, // Orange/Peach
    { fill: "#ffccd5", stroke: "#db2777", text: "#831843" }, // Coral/Pink
    { fill: "#fff9db", stroke: "#eab308", text: "#422006" }, // Soft Yellow
  ];
  return subThemes[(parentIdx + 1) % subThemes.length];
};

export const getSubItems = (node: any): MindMapSubItem[] => {
  if (!node) return [];
  const concepts = node.keyConcepts || node.coreConcepts || [];
  const takeaways = node.subNodes || node.quickTakeaways || [];
  const items: MindMapSubItem[] = [];
  if (node.keyFormula) {
    items.push({
      type: "formula",
      text: node.keyFormula,
      label: "📐 Formula",
    });
  }
  concepts.forEach((concept: string, idx: number) => {
    items.push({
      type: "concept",
      text: concept,
      label: `🧠 Concept ${idx + 1}`,
    });
  });
  takeaways.forEach((takeaway: string, idx: number) => {
    items.push({
      type: "tip",
      text: takeaway,
      label: `💡 Exam Tip ${idx + 1}`,
    });
  });
  return items;
};
