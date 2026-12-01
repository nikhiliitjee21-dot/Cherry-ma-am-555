/**
 * AppErrorBoundary.tsx
 * Catches unhandled component errors across the app tree to prevent full-tree unmounts
 * and accidental browser hard-reloads back to the Brand Splash Screen.
 */
import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class AppErrorBoundary extends Component<Props, State> {
  public props: Props;
  public state: State;
  public setState: any;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("[AppErrorBoundary] Caught uncaught error:", error, errorInfo);
  }

  private handleRetry = () => {
    if (this.props.onReset) {
      this.props.onReset();
    }
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      const isAdminMode =
        typeof window !== "undefined" &&
        (window.location.search.includes("mode=admin") || window.location.hash.includes("admin"));

      return (
        <div className="w-full h-full min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50 text-slate-900 select-none">
          <div className="w-full max-w-sm bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold text-slate-900">
                {this.props.fallbackTitle || (isAdminMode ? "Admin Portal Paused" : "Classroom Paused Briefly")}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {isAdminMode
                  ? "Koi unexpected admin data render nahi ho paya. Don't worry, aapka admin session safe hai!"
                  : "Koi unexpected data render nahi ho paya. Don't worry, aapki study session memory safe hai!"}
              </p>
              {this.state.error && (
                <div className="mt-2 p-2 bg-rose-50 border border-rose-200 rounded-lg text-left text-[11px] font-mono text-rose-700 max-h-48 overflow-y-auto">
                  <div className="font-bold">{this.state.error.name}: {this.state.error.message}</div>
                  <div className="text-[9px] text-rose-500 mt-1 whitespace-pre-wrap">{this.state.error.stack}</div>
                </div>
              )}
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={this.handleRetry}
                className="w-full py-2.5 px-4 rounded-xl bg-[#796AEF] hover:bg-[#6858e0] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-[0.98]"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{isAdminMode ? "Reload Admin Portal" : "Resume Classroom Session"}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false, error: null });
                  if (isAdminMode) {
                    window.location.href = window.location.pathname + "?mode=admin";
                  } else {
                    window.dispatchEvent(new CustomEvent("cherry_navigate_screen", { detail: "syllabus" }));
                  }
                }}
                className="w-full py-2 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>{isAdminMode ? "Return to Admin Home" : "Go to Study Desk"}</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
