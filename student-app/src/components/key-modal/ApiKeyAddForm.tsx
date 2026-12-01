import React from "react";
import {
  Key,
  X,
  ExternalLink,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export interface ApiKeyAddFormProps {
  keysCount: number;
  newKeyLabel: string;
  setNewKeyLabel: (val: string) => void;
  newKeyInput: string;
  setNewKeyInput: (val: string) => void;
  showNewKey: boolean;
  setShowNewKey: (val: boolean) => void;
  isValidating: boolean;
  validationResult: { valid?: boolean; message?: string; model?: string } | null;
  setValidationResult: (val: any) => void;
  onCloseForm: () => void;
  onSubmit: (e?: React.FormEvent) => void;
}

export const ApiKeyAddForm: React.FC<ApiKeyAddFormProps> = ({
  keysCount,
  newKeyLabel,
  setNewKeyLabel,
  newKeyInput,
  setNewKeyInput,
  showNewKey,
  setShowNewKey,
  isValidating,
  validationResult,
  setValidationResult,
  onCloseForm,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <Key className="w-3.5 h-3.5 text-indigo-600" />
          <span>{keysCount === 0 ? "Add Primary Gemini Key" : "Add Backup Gemini Key"}</span>
        </span>
        {keysCount > 0 && (
          <button
            type="button"
            onClick={onCloseForm}
            className="text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Optional Label */}
      <div className="space-y-1">
        <label className="text-[10px] font-mono uppercase font-bold text-slate-600">
          Key Nickname / Label (Optional)
        </label>
        <input
          type="text"
          value={newKeyLabel}
          onChange={(e) => setNewKeyLabel(e.target.value)}
          placeholder={keysCount === 0 ? "Primary Key" : `Backup Key ${keysCount}`}
          className="w-full bg-white border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-1.5 text-xs font-sans text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-100 transition-all placeholder:text-slate-400"
        />
      </div>

      {/* API Key Input */}
      <div className="space-y-1">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-mono uppercase font-bold text-slate-600">
            Google Gemini API Key
          </label>
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10.5px] text-indigo-600 hover:text-indigo-800 font-bold inline-flex items-center gap-1 hover:underline"
          >
            <span>Free Key Paayein</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        <div className="relative">
          <input
            type={showNewKey ? "text" : "password"}
            value={newKeyInput}
            onChange={(e) => {
              setNewKeyInput(e.target.value);
              setValidationResult(null);
            }}
            placeholder="AIzaSy..."
            className="w-full bg-white border border-slate-200 focus:border-indigo-600 rounded-xl px-3 py-2 pr-9 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-100 transition-all placeholder:text-slate-400"
          />
          <button
            type="button"
            onClick={() => setShowNewKey(!showNewKey)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            {showNewKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Validation Feedback */}
      {validationResult && (
        <div
          className={`p-2.5 rounded-xl text-xs flex items-start gap-2 border ${
            validationResult.valid
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}
        >
          {validationResult.valid ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div className="text-[11px] leading-tight">
            <span className="font-bold block">{validationResult.message}</span>
            {validationResult.model && (
              <span className="text-[9.5px] opacity-80 mt-0.5 block font-mono">
                Connected: {validationResult.model}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isValidating || !newKeyInput.trim()}
        className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-md shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer disabled:cursor-not-allowed"
      >
        {isValidating ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Verifying & Adding Key...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Verify & Add to Key Pool</span>
          </>
        )}
      </button>
    </form>
  );
};
