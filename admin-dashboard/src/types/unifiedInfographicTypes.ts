export type UnifiedPosterDomain =
  | "physics"
  | "chemistry"
  | "biology"
  | "mathematics"
  | "social_science"
  | "general";

export interface UnifiedHeroHeader {
  title: string;
  subtitle: string;
  badgeIcon: "lightbulb" | "molecule" | "eye" | "geometry" | "globe" | "atom";
  stickyNote: string;
  domain: UnifiedPosterDomain;
}

export type UnifiedModuleLayoutType =
  | "contrast_grid"
  | "formula_matrix"
  | "classified_cards"
  | "anatomy_or_schematic"
  | "systematic_table"
  | "strategic_roadmap"
  | "metrics_strip"
  | "insight_callout"
  | "hybrid_flow"
  | "derivation_cascade"
  | "favourable_conditions"
  | "positive_negative_contrast"
  | "factors_affecting_strip"
  | "numerical_cases_table"
  | "reasoning_questions"
  | "occurrence_forms";

export interface UnifiedPosterModule {
  id: string;
  number: number | string;
  title: string;
  subtitle?: string;
  badgeText?: string;
  colorTheme: "navy" | "emerald" | "purple" | "cyan" | "rose" | "amber";
  layoutType: UnifiedModuleLayoutType;
  data: Record<string, any>;
}

export interface UnifiedBottomBar {
  memoryChain: Array<{ label: string; formulaOrRule?: string; color?: string }>;
  highValueInsights: string[];
  footerSlogan: string;
  takeawayCards?: Array<{ title: string; bullets: string[] }>;
}

export interface UnifiedPosterData {
  domain: UnifiedPosterDomain;
  heroHeader: UnifiedHeroHeader;
  modules: UnifiedPosterModule[];
  bottomBar: UnifiedBottomBar;
}
