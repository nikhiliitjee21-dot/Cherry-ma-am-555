import React from "react";
import { Info, ExternalLink, ShieldCheck } from "lucide-react";

export const ApiKeyHelpGuide: React.FC = () => {
  return (
    <>
      {/* Quick Guide Step-by-Step */}
      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
        <div className="flex items-center gap-1.5 text-slate-800 font-bold text-xs">
          <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>Free API Key Kaise Paayein? (Multiple Google Accounts)</span>
        </div>
        <ol className="space-y-1.5 text-[11px] text-slate-600 list-decimal pl-4 leading-relaxed font-medium">
          <li>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 font-bold hover:underline inline-flex items-center gap-0.5"
            >
              aistudio.google.com/app/apikey <ExternalLink className="w-2.5 h-2.5" />
            </a>{" "}
            par apna Google Account login karein.
          </li>
          <li>
            <strong>"Create API Key"</strong> par click karke copy karein.
          </li>
          <li>
            <strong>Tip:</strong> Aap 2 alag-alag Gmail accounts se 2 keys generate karke yahan Primary aur Backup me add kar sakte hain taaki quota kabhi na ruke!
          </li>
        </ol>
      </div>

      {/* Privacy Guarantee */}
      <div className="flex items-center gap-2 text-[10.5px] text-slate-500 pt-1">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Saari API Keys keval aapke device/browser me encrypted rahti hain aur direct Google API proxy calls me use hoti hain.
        </span>
      </div>
    </>
  );
};
