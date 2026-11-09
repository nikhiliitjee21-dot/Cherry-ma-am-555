/**
 * Mind Map SVG Generation & High-Definition Download Utilities
 * Thin orchestrator re-exporting from modular sub-services in ./mindmap/
 */

export {
  getPastelTheme,
  getSubNodePastelTheme,
  getSubItems,
  formatLatexToReadable,
  wrapText,
  wrapParentText,
  renderParentCapsule,
  renderSubBranchCards,
  renderSvgDefs,
  renderCentralHub,
  generateFullDetailedMindMapSVG,
  downloadMindMap,
  exportMindMapAsSvg,
  exportMindMapAsPdf,
  exportMindMapAsPng,
} from "./mindmap";

export type {
  DownloadMindMapOptions,
  PastelTheme,
  SubNodePastelTheme,
  MindMapSubItem,
  SvgCapsuleLayoutContext,
  SvgSubCardLayoutContext,
  MindMapGeneratorParams,
} from "./mindmap";
