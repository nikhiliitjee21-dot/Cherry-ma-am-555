/**
 * AdminTabErrorBoundary.tsx
 * Catches runtime crashes inside individual Admin Dashboard tabs.
 * Keeps Admin Navigation, Header, and other tabs fully functional.
 */
import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertOctagon, RotateCw, LayoutDashboard, Terminal } from "lucide-react";

interface Props {
  children: ReactNode;
  tabName?: string;
  onGoToOverview?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class AdminTabErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`[AdminTabErrorBoundary] Crash in tab [${this.props.tabName || "unknown"}]:`, error, errorInfo);
    this.setState({ errorInfo });
  }

  public handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  public render() {
    if (this.state.hasError) {
      const tabLabel = this.props.tabName ? `"${this.props.tabName}"` : "Active";

      return (
        <div className="w-full my-4 p-5 sm:p-6 bg-white border border-rose-200/90 rounded-2xl shadow-xs space-y-4 animate-in fade-in duration-200">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0 text-rose-600">
              <AlertOctagon className="w-5 h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-100 text-rose-800">
                  Tab Isolated Crash
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  Tab: {tabLabel}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                Admin Module Temporarily Paused
              </h3>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Is specific tab ke calculation ya data rendering me unexpected exception aayi hai.
                Aapka session, baki ke admin tabs aur global controls 100% active hain.
              </p>
            </div>
          </div>

          {/* Error Details */}
          {this.state.error && (
            <div className="p-3 bg-slate-900 text-slate-100 rounded-xl text-[11px] font-mono overflow-x-auto space-y-1 border border-slate-800">
              <div className="flex items-center gap-1.5 text-rose-400 font-bold">
                <Terminal className="w-3.5 h-3.5" />
                <span>{this.state.error.name}: {this.state.error.message}</span>
              </div>
              {this.state.error.stack && (
                <div className="text-[10px] text-slate-400 max-h-36 overflow-y-auto whitespace-pre-wrap leading-tight pt-1">
                  {this.state.error.stack.split("\n").slice(0, 5).join("\n")}
                </div>
              )}
            </div>
          )}

          {/* Action Recovery Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={this.handleReset}
              className="px-4 py-2 bg-[#796AEF] hover:bg-[#6858e0] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Retry / Reload This Tab</span>
            </button>

            {this.props.onGoToOverview && (
              <button
                type="button"
                onClick={() => {
                  this.handleReset();
                  this.props.onGoToOverview?.();
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Return to Overview</span>
              </button>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
