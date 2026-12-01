/**
 * Theme & Layout Constants for Ukel Whiteboard
 * Matches exact extracted dictionary K and mobile whiteboard geometry from Ukel Tutor
 */

import { UkelActionStyleKey, UkelTextStyle, UkelBoardLayoutMetrics } from '../types/ukelBoard';

/**
 * Exact typography dictionary K extracted from Ukel Webpack Chunk 3379
 */
export const UKEL_TYPOGRAPHY: Record<UkelActionStyleKey, UkelTextStyle> = {
  written_explanation: {
    fontSize: 22,
    color: '#1d1d1d',
    fontFamily: "'Kalam', cursive",
    padding: 20,
    fontWeight: 400,
    lineHeight: 1.5,
  },
  practice_question: {
    fontSize: 24,
    color: '#553722',
    fontFamily: "'Kalam', cursive",
    padding: 18,
    fontWeight: 700,
    lineHeight: 1.4,
  },
  explanation_title: {
    fontSize: 28,
    color: '#1c7ed6',
    fontFamily: "'Kalam', cursive",
    padding: 25,
    fontWeight: 700,
    lineHeight: 1.3,
  },
  explanation_subtitle: {
    fontSize: 22,
    color: '#008000',
    fontFamily: "'Kalam', cursive",
    padding: 12,
    fontWeight: 600,
    lineHeight: 1.4,
  },
  formula_box: {
    fontSize: 25,
    color: '#1e40af',
    fontFamily: "'Kalam', cursive",
    padding: 18,
    fontWeight: 700,
    lineHeight: 1.4,
  },
  default: {
    fontSize: 22,
    color: '#1d1d1d',
    fontFamily: "'Kalam', cursive",
    padding: 20,
    fontWeight: 400,
    lineHeight: 1.5,
  },
};

/**
 * Visual color palette for lined notebook paper
 */
export const NOTEBOOK_COLORS = {
  paperBackground: '#fdfbf6',       // Authentic cream ruled notebook paper
  gridLine: '#D8D8D8',              // Subtle horizontal notebook ruling
  marginRedLine: 'rgba(239, 68, 68, 0.25)', // Notebook margin line (optional)
  frameBackground: 'transparent',   // Transparent by default so diagrams draw directly on board
  frameBorder: 'transparent',       // No border around diagrams
  frameRadius: 0,                   // Borderless
  formulaBoxBg: 'rgba(238, 242, 255, 0.75)', // Soft indigo formula highlight card
  formulaBoxBorder: '#93c5fd',      // Soft blue formula card border
  inkNavy: '#1c7ed6',               // Explanation title ink
  inkGreen: '#008000',              // Subtitle / formula accent ink
  inkDark: '#1d1d1d',               // Main writing pen ink
  inkQuestion: '#553722',           // Practice question ink
  writingCursor: '#e11d48',         // Cherry red writing pen tip
} as const;

/**
 * Responsive layout calculation extracted directly from Ukel mobile whiteboard
 */
export function getBoardLayoutMetrics(viewportWidth: number): UkelBoardLayoutMetrics {
  const isTablet = viewportWidth >= 700;
  return {
    isTablet,
    gridSize: isTablet ? 42 : 30,
    contentX: isTablet ? 40 : 16,
    contentRightPadding: isTablet ? 56 : 14,
    contentMaxWidth: isTablet ? 760 : 600,
    textScale: isTablet ? 1.35 : 1,
    topBarHeight: isTablet ? 68 : 48,
    paperBackgroundColor: NOTEBOOK_COLORS.paperBackground,
    gridLineColor: NOTEBOOK_COLORS.gridLine,
    gridLineWidth: 1,
  };
}

/**
 * Audio sound effects
 */
export const UKEL_AUDIO = {
  stepCompletionChime: '/assets/audio/correct_step.mp3',
} as const;
