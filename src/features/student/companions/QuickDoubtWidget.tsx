import React from "react";
import { QuickDoubtWidgetProps } from "./types";

export type { QuickDoubtWidgetProps };

/**
 * QuickDoubtWidget has been disabled and removed per design request.
 * Returns null so no floating button or popover renders on the blackboard.
 */
export const QuickDoubtWidget: React.FC<QuickDoubtWidgetProps> = () => {
  return null;
};

export default QuickDoubtWidget;
