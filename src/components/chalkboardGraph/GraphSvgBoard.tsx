import React from "react";
import { CurrentMetrics, EquationsHtml } from "./types";

interface GraphSvgBoardProps {
  pathD: string;
  integralAreaD: string;
  currentMetrics: CurrentMetrics;
  equationsHtml: EquationsHtml;
}

export const GraphSvgBoard: React.FC<GraphSvgBoardProps> = ({
  pathD,
  integralAreaD,
  currentMetrics,
  equationsHtml,
}) => {
  return (
    <div className="border border-white/10 rounded-2xl bg-[#122320]/95 p-4 relative overflow-hidden">
      {/* Animated Grid lines back layer */}
      <div className="absolute inset-0 bg-grid-white opacity-[0.02] pointer-events-none" />

      {/* Dynamic Holographic HUD Overlay */}
      <div className="flex items-center justify-between text-[10px] font-mono font-bold text-teal-400/80 mb-3 border-b border-white/5 pb-2">
        <div className="flex items-center space-x-2">
          <span className="w-1.5 h-1.5 bg-[#c4f500] rounded-full animate-pulse" />
          <span>REAL-TIME ANALYSIS PLOT</span>
        </div>
        <div className="flex items-center space-x-4">
          <span dangerouslySetInnerHTML={{ __html: equationsHtml.eqLimits }} />
          <span>y_max ≈ 0.57</span>
        </div>
      </div>

      {/* The Math SVG Blackboard */}
      <svg 
        viewBox="0 0 480 180" 
        className="w-full h-auto text-[#c4f500] z-10 relative select-none overflow-visible"
      >
        {/* System Grids lines */}
        <line x1="40" y1="30" x2="480" y2="30" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="40" y1="70" x2="480" y2="70" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="40" y1="110" x2="480" y2="110" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="2 2" />
        
        <line x1="154.2" y1="10" x2="154.2" y2="150" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="268.5" y1="10" x2="268.5" y2="150" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="399.1" y1="10" x2="399.1" y2="150" stroke="rgba(255,255,255,0.04)" strokeWidth="1" strokeDasharray="2 2" />

        {/* Coordinate Axes */}
        {/* Horizontal X Axis */}
        <line x1="30" y1="150" x2="470" y2="150" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />
        {/* Vertical Y Axis */}
        <line x1="40" y1="10" x2="40" y2="160" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1.5" />

        {/* X-axis Ticks and Labels */}
        <line x1="40" y1="150" x2="40" y2="154" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="40" y="166" className="fill-slate-400 font-mono text-[9px] font-bold" textAnchor="middle">0</text>

        <line x1="199.2" y1="150" x2="199.2" y2="154" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="199.2" y="166" className="fill-slate-400 font-mono text-[9px] font-bold" textAnchor="middle">π/2</text>

        {/* x = pi marker axis line */}
        <line x1="399.1" y1="150" x2="399.1" y2="154" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        <text x="399.1" y="166" className="fill-slate-400 font-mono text-[9px] font-bold" textAnchor="middle">π</text>

        {/* Shaded Area showing definite integral */}
        {integralAreaD && (
          <path 
            d={integralAreaD}
            fill="rgba(196, 245, 0, 0.08)"
            stroke="rgba(196, 245, 0, 0.2)"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        )}

        {/* Actual mathematical curve line */}
        {pathD && (
          <path 
            d={pathD}
            fill="none" 
            stroke="#c4f500" 
            strokeWidth="2.5" 
            strokeLinecap="round"
            className="drop-shadow-[0_0_4px_rgba(196,245,0,0.4)]"
          />
        )}

        {/* Active Integration Shaded Sweep Line */}
        <line 
            x1={currentMetrics.svgX} 
            y1="150" 
            x2={currentMetrics.svgX} 
            y2={currentMetrics.svgY} 
            stroke="rgba(255, 112, 67, 0.5)" 
            strokeWidth="1.5"
            strokeDasharray="1 1"
        />

        {/* Animated tracking pulse point */}
        <circle 
            cx={currentMetrics.svgX} 
            cy={currentMetrics.svgY} 
            r="8" 
            fill="rgba(255, 112, 67, 0.25)" 
            className="animate-ping" 
        />
        <circle 
            cx={currentMetrics.svgX} 
            cy={currentMetrics.svgY} 
            r="4" 
            fill="#ff7043" 
            stroke="#ffffff"
            strokeWidth="1"
            className="drop-shadow-[0_0_6px_rgba(255,112,67,0.8)]"
        />
      </svg>

      {/* Dynamic coordinate value panel */}
      <div className="grid grid-cols-3 gap-2 mt-2 bg-[#101b1a] p-3 rounded-xl border border-white/5 font-mono text-[10px] font-bold text-left">
        <div className="space-y-0.5">
          <span className="text-slate-400 uppercase tracking-widest block text-[8px]">Coordinates (X)</span>
          <span className="text-[#c4f500]">x = {currentMetrics.x.toFixed(4)} rad</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-400 uppercase tracking-widest block text-[8px]">Function (Y)</span>
          <span className="text-cyan-400">f(x) = {currentMetrics.y.toFixed(4)}</span>
        </div>
        <div className="space-y-0.5">
          <span className="text-slate-400 uppercase tracking-widest block text-[8px]">Definite Area (A)</span>
          <span className="text-orange-400">Area = {currentMetrics.integral.toFixed(4)}</span>
        </div>
      </div>
    </div>
  );
};
