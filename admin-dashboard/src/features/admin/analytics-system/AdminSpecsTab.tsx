/**
 * AdminSpecsTab.tsx
 * Admin Overview, Analytics & System Specs Domain
 */
import React from "react";
import { Cpu } from "lucide-react";

export const AdminSpecsTab: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-3">
      <div className="flex items-center gap-2">
        <Cpu className="w-4 h-4 text-[#796AEF]" />
        <h3 className="text-xs font-bold text-slate-900">Engine & Infrastructure Specs</h3>
      </div>

      <div className="space-y-2 text-xs">
        {[
          { label: "AI Socratic Model", val: "Gemini 2.0 Flash Live API (WebSocket & REST)" },
          { label: "Teaching Framework", val: "5-Phase Socratic Teaching Engine (Intro -> Concept -> Example -> Doubt -> Transition)" },
          { label: "Whiteboard Engine", val: "KaTeX LaTeX Rendering + Dynamic SVG Geometry + Chalkboard Synthesizer" },
          { label: "Runtime Environment", val: "Node.js 22 LTS + Express Backend Server + Vite Frontend" },
          { label: "Container Port", val: "Port 3000 (Single-Port Reverse Proxy Ingress)" },
          { label: "Cloud Persistence", val: "Google Cloud Firestore (ai-studio-cherryaiclassroo-86064aaf-f308-4a6d-8ecd-f526c92fe78b)" },
        ].map((spec, i) => (
          <div key={i} className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span className="text-[11px] font-bold text-slate-500">{spec.label}</span>
            <span className="text-[11px] font-semibold text-slate-900 sm:text-right">{spec.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminSpecsTab;
