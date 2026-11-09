/**
 * KaTeXErrorBoundary.tsx
 * KaTeX Rendering Error Boundary (Checklist Item 7).
 * Prevents broken formulas, unclosed brackets, or syntax flaws from crashing the board or halting the voice tutor.
 * Strict < 300 LOC, 100% modular.
 */
import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallbackFormula?: string;
  isLight?: boolean;
}

interface State {
  hasError: boolean;
  rawFormula?: string;
}

export class KaTeXErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State;
  public setState: any;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      rawFormula: props.fallbackFormula,
    };
  }

  public static getDerivedStateFromError(_: Error): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn("[KaTeXErrorBoundary] Suppressed formula render failure:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      const { fallbackFormula = "", isLight = false } = this.props;
      return (
        <div
          className={`inline-block my-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all duration-200 ${
            isLight
              ? "bg-amber-50/80 border-amber-200 text-amber-900"
              : "bg-amber-950/30 border-amber-500/30 text-amber-200"
          }`}
        >
          <span className="opacity-75 mr-1 font-bold">📐 Formula:</span>
          <span>{fallbackFormula || "Mathematical Expression"}</span>
        </div>
      );
    }

    return this.props.children;
  }
}
