/**
 * Types for Ukel Whiteboard Teaching System
 * Exact protocol extracted from Ukel JEE Tutor (DataChannel topic: "tutor.action")
 */

export type UkelActionStyleKey =
  | 'written_explanation'
  | 'explanation_title'
  | 'explanation_subtitle'
  | 'practice_question'
  | 'formula_box'
  | 'default';

export interface UkelTextStyle {
  fontSize: number;
  color: string;
  fontFamily: string;
  padding: number;
  fontWeight?: number | string;
  lineHeight?: number;
}

export type UkelActionType =
  | 'write_content'
  | 'add_visual_image'
  | 'add_visual_loading'
  | 'seq_checkpoint'
  | 'cancel_speaking'
  | 'clear_board';

export interface UkelWriteContentAction {
  type: 'write_content';
  seq?: number;
  text: string;
  style?: UkelActionStyleKey | string;
  clear_first?: boolean;
  append?: boolean;
  replace_last?: boolean;
}

export interface UkelAddVisualImageAction {
  type: 'add_visual_image';
  seq?: number;
  image_url: string;
  width?: number;
  height?: number;
  frame?: boolean;
  caption?: string;
  frame_background?: string;
  frame_border?: string;
  frame_padding?: number;
}

export interface UkelAddVisualLoadingAction {
  type: 'add_visual_loading';
  seq?: number;
  message?: string;
  aspect_ratio?: number;
  height?: number;
}

export interface UkelSeqCheckpointAction {
  type: 'seq_checkpoint';
  seq: number;
}

export interface UkelCancelSpeakingAction {
  type: 'cancel_speaking';
}

export interface UkelClearBoardAction {
  type: 'clear_board';
}

export type UkelTutorAction =
  | UkelWriteContentAction
  | UkelAddVisualImageAction
  | UkelAddVisualLoadingAction
  | UkelSeqCheckpointAction
  | UkelCancelSpeakingAction
  | UkelClearBoardAction;

// Board Render Items
export interface UkelBaseBoardItem {
  id: string;
  y: number;
  height: number;
  seq?: number;
}

export interface UkelTextBoardItem extends UkelBaseBoardItem {
  type: 'text';
  text: string;
  styleKey: UkelActionStyleKey;
  style: UkelTextStyle;
  renderedLines: string[];
  charIndex: number;
  isComplete: boolean;
}

export interface UkelImageBoardItem extends UkelBaseBoardItem {
  type: 'image';
  imageUrl: string;
  width: number;
  height: number;
  frame: boolean;
  caption?: string;
  frameBackground?: string;
  frameBorder?: string;
  framePadding?: number;
  imgElement?: HTMLImageElement;
  loaded: boolean;
}

export interface UkelLoadingBoardItem extends UkelBaseBoardItem {
  type: 'loading';
  message: string;
  progress: number;
}

export type UkelBoardItem = UkelTextBoardItem | UkelImageBoardItem | UkelLoadingBoardItem;

export interface UkelBoardLayoutMetrics {
  isTablet: boolean;
  gridSize: number;
  contentX: number;
  contentRightPadding: number;
  contentMaxWidth: number;
  textScale: number;
  topBarHeight: number;
  paperBackgroundColor: string;
  gridLineColor: string;
  gridLineWidth: number;
}
