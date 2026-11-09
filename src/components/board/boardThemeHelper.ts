/**
 * boardThemeHelper.ts
 * Theme detection and style computations for digital blackboard & ruled notebook paper.
 * Domain: Student Classroom / Board
 */
import React from "react";

export const getIsNotebook = (primaryColor?: string): boolean => {
  if (!primaryColor) return false;
  const lower = primaryColor.toLowerCase().trim();
  return lower === "#fdfbf7" || lower === "#faf7ee" || lower === "notebook";
};

export const getIsLightBg = (primaryColor?: string): boolean => {
  if (!primaryColor) return false;
  const lower = primaryColor.toLowerCase().trim();
  return (
    lower === "#ffffff" ||
    lower === "#f8fafc" ||
    lower === "#fdfbf7" ||
    lower === "#faf7ee" ||
    lower.startsWith("#f")
  );
};

export const getBoardContainerStyle = (
  primaryColor?: string,
  accentColor?: string,
  isLightBg?: boolean,
  isNotebook?: boolean
): React.CSSProperties => {
  if (isNotebook) {
    return {
      backgroundColor: "#FDFBF7",
      borderColor: "#E2D9CC",
      boxShadow: "inset 0 0 30px rgba(180, 150, 100, 0.08), 0 4px 20px rgba(15, 23, 42, 0.06)",
    };
  }

  if (isLightBg) {
    return {
      backgroundColor: "#ffffff",
      borderColor: "#EFF1F5",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.05)",
    };
  }

  // Classic Socratic Emerald Blackboard
  const emeraldAccent = accentColor || "#34d399";
  return {
    backgroundColor: primaryColor || "#0a2218",
    borderColor: `${emeraldAccent}33`,
    boxShadow: `inset 0 0 60px rgba(0, 0, 0, 0.65), 0 4px 30px rgba(0, 0, 0, 0.25), 0 0 25px ${emeraldAccent}15`,
  };
};

export const getBoardContainerClasses = (
  isFullScreen?: boolean,
  isLightBg?: boolean,
  isNotebook?: boolean
): string => {
  const heightClass = isFullScreen ? "md:h-full md:max-h-none" : "md:h-[640px] md:max-h-[640px]";
  const surfaceThemeClass = isNotebook
    ? "notebook-paper-board"
    : isLightBg
      ? "light-board-chalk"
      : "blackboard-chalk socratic-emerald-canvas";

  return `relative z-0 overflow-hidden flex flex-col w-full h-full min-h-0 ${heightClass} ${surfaceThemeClass}`;
};

export const getBoardInnerPaddingClasses = (isNotebook?: boolean): string => {
  return isNotebook
    ? "pt-11 sm:pt-14 pb-28 pl-7 pr-2.5 sm:pl-10 sm:pr-4 md:pl-12 md:pr-6"
    : "p-4 md:p-6 pb-28";
};
