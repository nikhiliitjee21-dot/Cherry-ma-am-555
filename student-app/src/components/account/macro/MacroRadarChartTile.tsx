/**
 * MacroRadarChartTile.tsx
 * 5-Axis Micro-Cognitive Dimensions SVG Radar Chart and Interactive Educator Insights box.
 */
import React from "react";
import { Target, Sparkles } from "lucide-react";
import { DIMENSION_DETAILS } from "../accountTypes";

export interface MacroRadarChartTileProps {
  dashboardStats: any;
  activeDimensionIndex: number;
  setActiveDimensionIndex: (index: number) => void;
  isEnglish: boolean;
}

export const MacroRadarChartTile: React.FC<MacroRadarChartTileProps> = ({
  dashboardStats,
  activeDimensionIndex,
  setActiveDimensionIndex,
  isEnglish,
}) => {
  // Calculate Radar points
  const width = 300;
  const height = 300;
  const cx = width / 2;
  const cy = height / 2;
  const rMax = 80;

  // 5 Dimensions matching the discussed points
  const keys = [
    {
      label: isEnglish ? "Concept" : "कॉन्सेप्ट",
      fullLabel: isEnglish ? "Concept Clarity" : "कॉन्सेप्ट स्पष्टता",
      val: dashboardStats.conceptClarity,
      icon: "🎯",
    },
    {
      label: isEnglish ? "Theory" : "थ्योरी",
      fullLabel: isEnglish ? "Theoretical Core" : "सैद्धांतिक आधार",
      val: dashboardStats.theoreticalCore,
      icon: "📖",
    },
    {
      label: isEnglish ? "Math" : "कैलकुलेशन",
      fullLabel: isEnglish ? "Calculations" : "कैलकुलेशन सटीकता",
      val: dashboardStats.calculationPrecision,
      icon: "🧮",
    },
    {
      label: isEnglish ? "Formulas" : "फॉर्मूला",
      fullLabel: isEnglish ? "Formula Recall" : "फॉर्मूला स्मरण",
      val: dashboardStats.formulaRecall,
      icon: "⚡",
    },
    {
      label: isEnglish ? "Stamina" : "स्टैमिना",
      fullLabel: isEnglish ? "Socratic Stamina" : "सीखने का स्टैमिना",
      val: dashboardStats.socraticStamina,
      icon: "🔥",
    },
  ];

  const points = keys.map((key, i) => {
    const angle = ((-90 + i * 72) * Math.PI) / 180;
    const length = rMax * (key.val / 100);
    const x = cx + Math.cos(angle) * length;
    const y = cy + Math.sin(angle) * length;
    return {
      x,
      y,
      label: key.label,
      score: key.val,
      angle,
    };
  });

  const pointsStr = points.map((p) => `${p.x},${p.y}`).join(" ");

  // Grid Polygons
  const gridLevels = [0.25, 0.5, 0.75, 1.0];

  const dim = DIMENSION_DETAILS[activeDimensionIndex];
  const dimensionScore = keys[activeDimensionIndex]?.val ?? 80;

  return (
    <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-5 shadow-xs flex flex-col justify-between text-left space-y-3.5">
      {/* 1. Card Header - Ultra-Clean */}
      <div className="flex items-center justify-between w-full pb-2.5 border-b border-slate-100">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[#796AEF]/10 border border-[#796AEF]/20 text-[#796AEF] flex items-center justify-center shrink-0">
            <Target className="w-4 h-4 text-[#796AEF]" />
          </div>
          <div className="min-w-0">
            <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight font-sans truncate">
              {isEnglish ? "Cognitive Radar" : "संज्ञानात्मक रडार"}
            </h4>
            <p className="text-[10.5px] sm:text-[11px] text-slate-400 font-medium truncate">
              {isEnglish ? "5-Axis Mastery Balance" : "5-आयामी दक्षता संतुलन"}
            </p>
          </div>
        </div>
        <span className="text-[10.5px] font-bold bg-[#796AEF]/10 text-[#796AEF] border border-[#796AEF]/20 px-2.5 py-0.5 rounded-full shrink-0 shadow-2xs">
          5 Pillars
        </span>
      </div>

      {/* 2. Middle Section: Responsive Radar SVG + Compact Insights Box */}
      <div className="flex flex-col md:flex-row items-center md:items-stretch gap-3.5 justify-between flex-1">
        {/* SVG Radar Chart container */}
        <div className="flex-1 flex flex-col items-center justify-center w-full py-1">
          <div className="w-[240px] h-[240px] sm:w-[260px] sm:h-[260px] relative flex items-center justify-center">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-full overflow-visible select-none"
            >
              {/* Background Concentric Polygons */}
              {gridLevels.map((lvl, idx) => {
                const gridPoints = Array.from({ length: 5 }, (_, i) => {
                  const angle = ((-90 + i * 72) * Math.PI) / 180;
                  const x = cx + Math.cos(angle) * rMax * lvl;
                  const y = cy + Math.sin(angle) * rMax * lvl;
                  return `${x},${y}`;
                }).join(" ");

                return (
                  <polygon
                    key={idx}
                    points={gridPoints}
                    className="fill-none stroke-slate-200/80"
                    strokeWidth="1"
                    strokeDasharray={idx < 3 ? "2,3" : "none"}
                  />
                );
              })}

              {/* Spoke lines */}
              {Array.from({ length: 5 }, (_, i) => {
                const angle = ((-90 + i * 72) * Math.PI) / 180;
                const x = cx + Math.cos(angle) * rMax;
                const y = cy + Math.sin(angle) * rMax;
                return (
                  <line
                    key={i}
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    className="stroke-slate-200/80"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Performance Polygon Area with Clean Brand Violet Fill */}
              <polygon
                points={pointsStr}
                className="fill-[#796AEF]/15 stroke-[#796AEF]"
                strokeWidth="2"
                strokeLinejoin="round"
              />

              {/* Vertex interactive markers */}
              {points.map((p, i) => {
                const labelAngle = p.angle;
                const labelDist = rMax + 20;
                const lx = cx + Math.cos(labelAngle) * labelDist;
                const ly = cy + Math.sin(labelAngle) * labelDist;
                const isSelected = activeDimensionIndex === i;

                return (
                  <g
                    key={i}
                    className="cursor-pointer"
                    onClick={() => setActiveDimensionIndex(i)}
                  >
                    {/* Invisible large hit-target */}
                    <circle cx={p.x} cy={p.y} r="18" fill="transparent" />
                    {/* Glowing active point */}
                    {isSelected && (
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r="8"
                        className="fill-[#796AEF]/25 animate-ping"
                      />
                    )}
                    {/* Score vertex circle */}
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={isSelected ? "5.5" : "4"}
                      className={
                        isSelected
                          ? "fill-[#796AEF] stroke-white"
                          : "fill-white stroke-[#796AEF]"
                      }
                      strokeWidth="2"
                    />
                    {/* Vertex text label */}
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      alignmentBaseline="middle"
                      className={`text-[10px] font-sans font-semibold transition-all ${
                        isSelected
                          ? "fill-[#796AEF] font-bold"
                          : "fill-slate-600"
                      }`}
                    >
                      {keys[i].icon} {p.label} {p.score}%
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Quick Dimension Touch Bar for Thumb Ergonomics */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2 max-w-sm">
            {keys.map((k, idx) => {
              const isSelected = activeDimensionIndex === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveDimensionIndex(idx)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-xl text-xs font-sans transition-all flex items-center gap-1 cursor-pointer active:scale-95 ${
                    isSelected
                      ? "bg-[#796AEF] text-white border border-[#796AEF] font-bold shadow-xs"
                      : "bg-slate-50 hover:bg-[#796AEF]/10 text-slate-700 hover:text-[#796AEF] border border-slate-200/70 font-medium"
                  }`}
                >
                  <span className="text-xs">{k.icon}</span>
                  <span>{k.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Dimension Insights Card (Less Text, High Value) */}
        <div className="w-full md:w-72 lg:w-80 bg-slate-50/80 border border-slate-200/80 p-3.5 sm:p-4 rounded-2xl flex flex-col justify-between space-y-2.5 shadow-2xs">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/60">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wide flex items-center gap-1">
                <span>{dim.icon}</span>
                <span>{isEnglish ? "Active Pillar" : "सक्रिय स्तंभ"}</span>
              </span>
              <span className="text-sm font-black text-slate-900 font-sans">
                {dimensionScore}%
              </span>
            </div>
            <h5 className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
              {dim.name}
            </h5>
          </div>

          {/* Tactical Advice Chip */}
          <div className="bg-white p-3 rounded-xl border border-slate-200/80 space-y-1 shadow-2xs">
            <span className="text-[10px] font-bold text-[#796AEF] flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-[#796AEF] shrink-0" />
              <span>{isEnglish ? "Key Recommendation" : "महत्वपूर्ण सुझाव"}</span>
            </span>
            <p className="text-xs text-slate-700 font-medium leading-relaxed">
              "{dim.recommendation.replace("{score}", dimensionScore.toString())}"
            </p>
          </div>

          {/* Benefit summary */}
          <div className="text-[10.5px] text-slate-500 font-medium leading-tight flex items-start gap-1 pt-0.5">
            <span className="text-emerald-600 font-bold shrink-0">✓</span>
            <span className="line-clamp-2">{dim.benefit}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
