import React from "react";
import {
  Layers,
  Clock,
  Zap,
  Eye,
  EyeOff,
  ArrowRightLeft,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { StoredApiKey, maskApiKey } from "../../utils/geminiKeyStorage";

export interface ApiKeyPoolListProps {
  keys: StoredApiKey[];
  revealedKeys: Record<string, boolean>;
  testingKeyId: string | null;
  now: number;
  onClearAll: () => void;
  onToggleReveal: (id: string) => void;
  onSwitchActive: (id: string, label: string) => void;
  onTestExistingKey: (keyItem: StoredApiKey) => void;
  onRemoveKey: (id: string, label: string) => void;
}

export const ApiKeyPoolList: React.FC<ApiKeyPoolListProps> = ({
  keys,
  revealedKeys,
  testingKeyId,
  now,
  onClearAll,
  onToggleReveal,
  onSwitchActive,
  onTestExistingKey,
  onRemoveKey,
}) => {
  if (keys.length === 0) return null;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between px-0.5">
        <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          <span>Configured Keys ({keys.length})</span>
        </span>
        <button
          type="button"
          onClick={onClearAll}
          className="text-[10.5px] font-semibold text-rose-600 hover:text-rose-700 hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-2">
        {keys.map((item, idx) => {
          const isActive = item.status === "active";
          const isExhausted = item.status === "exhausted";
          const isTesting = testingKeyId === item.id;
          const isRevealed = Boolean(revealedKeys[item.id]);
          const remainingSec = item.cooldownUntil
            ? Math.max(0, Math.ceil((item.cooldownUntil - now) / 1000))
            : 0;

          return (
            <div
              key={item.id}
              className={`p-3 rounded-2xl border transition-all relative ${
                isActive
                  ? "bg-indigo-50/50 border-indigo-300/80 shadow-xs"
                  : isExhausted
                  ? "bg-amber-50/40 border-amber-200/80"
                  : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-5 h-5 rounded-lg bg-white border border-slate-200 text-slate-700 font-mono font-bold text-[10px] flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="font-extrabold text-xs text-slate-900 truncate">
                    {item.label}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-1 shrink-0">
                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 text-[9.5px] font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                      Active (In Use)
                    </span>
                  )}
                  {!isActive && !isExhausted && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700 text-[9.5px] font-bold">
                      Standby Backup
                    </span>
                  )}
                  {isExhausted && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-bold flex items-center gap-1 animate-pulse">
                      <Clock className="w-2.5 h-2.5 text-amber-700" />
                      <span>{remainingSec > 0 ? `Cooldown: ${remainingSec}s` : "Cooldown Ending..."}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Key Display & Controls */}
              <div className="flex items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-1 font-mono text-[11px] text-slate-600 font-bold bg-white/80 border border-slate-200/70 px-2.5 py-1 rounded-xl">
                  <span>{isRevealed ? item.key : maskApiKey(item.key)}</span>
                  <button
                    type="button"
                    onClick={() => onToggleReveal(item.id)}
                    className="p-0.5 text-slate-400 hover:text-slate-600 ml-1 cursor-pointer"
                    title={isRevealed ? "Hide Key" : "Show Key"}
                  >
                    {isRevealed ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                  </button>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  {!isActive && (
                    <button
                      type="button"
                      onClick={() => onSwitchActive(item.id, item.label)}
                      className="px-2.5 py-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer shadow-2xs active:scale-95"
                      title="Make this the currently active key"
                    >
                      <ArrowRightLeft className="w-3 h-3" />
                      <span>Set Active</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => onTestExistingKey(item)}
                    disabled={isTesting}
                    className="p-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors cursor-pointer"
                    title="Test API Key connection"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? "animate-spin text-indigo-600" : ""}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveKey(item.id, item.label)}
                    className="p-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 border border-slate-200 hover:border-rose-200 transition-colors cursor-pointer"
                    title="Remove Key"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Live Cooldown Auto-Recovery Progress */}
              {isExhausted && remainingSec > 0 && (
                <div className="mt-2.5 pt-2 border-t border-amber-200/70 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-amber-900 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-amber-600" />
                      <span>60s Cooldown Auto-Recovery</span>
                    </span>
                    <span className="font-mono font-bold text-amber-800">
                      Ready in {remainingSec}s
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-amber-200/60 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.min(100, Math.max(5, ((60 - remainingSec) / 60) * 100))}%`,
                      }}
                    />
                  </div>
                  <span className="text-[9.5px] text-amber-700/80">
                    Timer khatam hote hi yeh key automatic Standby Pool me shamil ho jayegi.
                  </span>
                </div>
              )}

              {/* Active Key Safe RPM Fuel Meter */}
              {isActive && (
                <div className="mt-2.5 pt-2 border-t border-indigo-200/70 flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="font-bold text-indigo-950 flex items-center gap-1">
                      <Zap className="w-3 h-3 text-indigo-600" />
                      <span>Safe RPM Fuel Gauge</span>
                    </span>
                    <span className="font-mono font-bold text-indigo-700">
                      {item.requestCountInWindow || 0} / 10 safe calls
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-indigo-200/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        (item.requestCountInWindow || 0) >= 8
                          ? "bg-amber-500"
                          : "bg-indigo-600"
                      }`}
                      style={{
                        width: `${Math.min(100, (((item.requestCountInWindow || 0) / 10) * 100))}%`,
                      }}
                    />
                  </div>
                  <span className="text-[9.5px] text-slate-500">
                    {keys.length > 1
                      ? "⚡ 10 calls ke baad agla call standby key par bina rukaawat shift hoga."
                      : "💡 Continuous zero-interruption ke liye ek backup key add karein."}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
