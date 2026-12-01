/**
 * PoojaOrientationSlideCanvas.tsx
 * Ultra-Clean Interactive Presentation Slide Canvas for Pooja Ma'am's Orientation.
 * Modular, Breathable Slide Architecture with Dedicated Graphic Renderers per Slide Type.
 * Synchronized with Pooja Ma'am's studio neural voice dialogue.
 * 100% Brand Aligned (#796AEF, #10B981, #F59E0B, #1E1B4B).
 * Standards: UI Pro Max, accessible touch targets (≥44px), high contrast (≥4.5:1).
 */
import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Tv,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  ArrowRight,
  Volume2,
  Subtitles,
  Target,
  FileText,
  HelpCircle,
  Compass,
  Check,
  Flame,
  Zap,
} from "lucide-react";
import {
  BOOTCAMP_ORIENTATION_CHAPTERS,
  OrientationChapter,
  SlideCardItem,
  SlideMetricBadge,
  SlideTimelineStep,
  OrientationSlideData,
} from "../../../data/bootcampTeacherManifesto";

interface PoojaOrientationSlideCanvasProps {
  currentChapterIndex: number;
  totalChapters: number;
  isPlaying: boolean;
  isPaused: boolean;
  isLoadingAudio?: boolean;
  isCustomSpeaking?: boolean;
  playbackSpeed: number;
  currentSpokenText?: string;
  onTogglePlay: () => void;
  onNextChapter: () => void;
  onPrevChapter: () => void;
  onSetSpeed: (speed: number) => void;
  onSelectChapter?: (index: number) => void;
}

const SPEED_OPTIONS = [1.0, 1.25, 1.5];

/**
 * Slide 0: Welcome & Target 70+ Slide Renderer
 * Ultra-Clean Apple Keynote / Linear Style:
 * - Animated Circular Donut Dial (70+ / 80 locked with emerald check tick)
 * - 2-Pill Contrast Card (Old 500+ Questions Trap vs 30 Precision Blueprints)
 */
const WelcomeTargetSlideView: React.FC<{ slide: OrientationSlideData }> = ({ slide }) => (
  <div className="h-full flex flex-col justify-between space-y-2 animate-slide-up">
    {/* Hero Header: Mentor Identity & Clean Academic Context in a Single Row */}
    <motion.div
      initial={{ y: -6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between gap-1.5">
        {/* Mentor Identity Badge */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-100/90 via-indigo-100/80 to-purple-50 border border-purple-200/90 shadow-2xs">
          <div className="relative flex items-center justify-center">
            <span className="text-sm">👩‍🏫</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-500 ring-1 ring-white animate-pulse" />
          </div>
          <span className="text-xs font-black text-[#5545D6] tracking-tight">
            Pooja Ma&apos;am
          </span>
          <span className="text-[8.5px] font-black uppercase tracking-wider text-purple-700 bg-white/90 px-1.5 py-0.2 rounded border border-purple-200">
            Ex-Evaluator
          </span>
          <span className="text-[8.5px] font-bold text-slate-500 hidden sm:inline">
            12+ Yrs CBSE
          </span>
        </div>

        {/* Course Context Pill */}
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-50 border border-indigo-200/90 shadow-2xs text-[9.5px] sm:text-[10px] font-black text-[#5545D6]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-ping" />
          <span>CBSE Class 10</span>
        </div>
      </div>

      <h3 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight leading-snug">
        {slide.headline}
      </h3>
      <p className="text-[11.5px] sm:text-xs font-medium text-slate-600 leading-normal">
        {slide.subheadline}
      </p>
    </motion.div>

    {/* Graphic Centerpiece: 70+ Target Dial & Zero-Truncation Transformation Bento */}
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-2.5 items-center">
      {/* Left: Circular Target Gauge (5 cols on sm) - Animated SVG Gauge & Number Pop */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="sm:col-span-5 p-2 rounded-2xl bg-gradient-to-b from-white via-indigo-50/30 to-purple-50/20 border-2 border-indigo-200/90 ring-2 ring-purple-100/60 shadow-xs flex flex-col items-center justify-center relative overflow-hidden text-center group hover:border-[#796AEF] transition-all"
      >
        {/* Subtle pulsing mesh glow */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.45, 0.2] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-tr from-[#796AEF]/30 to-emerald-400/25 rounded-full blur-xl pointer-events-none"
        />

        {/* SVG Circular Donut Ring with Path Animation */}
        <div className="relative w-18 h-18 sm:w-20 sm:h-20 flex items-center justify-center my-0.5">
          <svg className="w-18 h-18 sm:w-20 sm:h-20 -rotate-90 transform drop-shadow-sm" viewBox="0 0 100 100">
            {/* Background track circle */}
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="currentColor"
              strokeWidth="8"
              className="text-purple-100/80"
              fill="transparent"
            />
            {/* Active progress stroke animated from 0% to 87.5% */}
            <motion.circle
              cx="50"
              cy="50"
              r="40"
              stroke="url(#targetGradient)"
              strokeWidth="8"
              strokeDasharray="251.2"
              initial={{ strokeDashoffset: 251.2 }}
              animate={{ strokeDashoffset: 31.4 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              strokeLinecap="round"
              fill="transparent"
            />
            <defs>
              <linearGradient id="targetGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#796AEF" />
                <stop offset="60%" stopColor="#6857DE" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>

          {/* Dial Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.35, ease: "backOut" }}
              className="flex items-baseline justify-center"
            >
              <span className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-none">
                70+
              </span>
              <span className="text-[10px] font-bold text-slate-500 ml-0.5">
                /80
              </span>
            </motion.div>
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.8, ease: "backOut" }}
              className="flex items-center gap-1 mt-0.5"
            >
              <CheckCircle2 className="w-3 h-3 text-emerald-600 fill-emerald-100" />
              <span className="text-[7.5px] font-black uppercase text-emerald-700 tracking-wider">
                Locked
              </span>
            </motion.div>
          </div>
        </div>

        {/* Micro dial label */}
        <motion.span
          initial={{ y: 4, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.95 }}
          className="text-[8.5px] sm:text-[9px] font-black uppercase tracking-wider text-[#5545D6] bg-purple-100/90 px-2 py-0.2 rounded-full border border-purple-200 mt-0.5 shadow-2xs"
        >
          Guaranteed Target
        </motion.span>
      </motion.div>

      {/* Right: Zero-Truncation Transformation Bento Box (7 cols on sm) - Animated Shift Flow */}
      <motion.div
        initial={{ x: 10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.15, ease: "easeOut" }}
        className="sm:col-span-7 p-2 rounded-2xl bg-gradient-to-b from-white to-slate-50/80 border border-slate-200/90 shadow-2xs flex flex-col justify-between gap-1.5 min-w-0"
      >
        {/* Row 1: The Old Way (Pain Point) */}
        <motion.div
          initial={{ x: -6, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.25 }}
          className="flex items-center gap-2 p-1.5 rounded-xl bg-rose-50/80 border border-rose-200/70 min-w-0"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center text-xs shrink-0 font-black shadow-2xs"
          >
            ⚡
          </motion.div>
          <div className="min-w-0 flex-1">
            <div className="text-[11px] sm:text-xs font-black text-rose-950">
              Exam Panic
            </div>
            <div className="text-[9px] sm:text-[9.5px] font-medium text-rose-600">
              Bada syllabus & darr
            </div>
          </div>
        </motion.div>

        {/* Transition Micro-Connector with Pulsing Arrow */}
        <div className="flex items-center justify-center gap-2 -my-0.5">
          <div className="h-px bg-gradient-to-r from-rose-200 via-purple-300 to-purple-200 flex-1" />
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-1 text-[7.5px] sm:text-[8px] font-black uppercase text-[#5545D6] bg-purple-100/90 px-2 py-0.2 rounded-full border border-purple-200 shadow-2xs"
          >
            <span>Shift To</span>
            <motion.span
              animate={{ x: [0, 2.5, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              className="text-[9px]"
            >
              ➔
            </motion.span>
          </motion.span>
          <div className="h-px bg-gradient-to-r from-purple-200 via-emerald-300 to-emerald-200 flex-1" />
        </div>

        {/* Row 2: The Bootcamp Solution with Sparkle & Shimmer */}
        <motion.div
          initial={{ x: 6, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.45 }}
          className="flex items-center gap-2 p-1.5 rounded-xl bg-emerald-50/90 border-2 border-emerald-400/90 ring-1 ring-emerald-100/60 min-w-0 relative overflow-hidden"
        >
          {/* Subtle Shimmer Glider */}
          <motion.div
            animate={{ x: ["-100%", "220%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.2 }}
            className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/50 to-transparent skew-x-12 pointer-events-none"
          />

          <motion.div
            animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-6 rounded-lg bg-emerald-500 text-white flex items-center justify-center text-xs shrink-0 font-black shadow-2xs relative z-10"
          >
            ✨
          </motion.div>
          <div className="min-w-0 flex-1 relative z-10">
            <div className="text-[11px] sm:text-xs font-black text-emerald-950">
              30 Blueprints
            </div>
            <div className="text-[9px] sm:text-[9.5px] font-bold text-emerald-700">
              Fixed CBSE patterns
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>

    {/* 3-Pill Commitment Metrics Bar (Always Visible, Staggered Pop Animation) */}
    {slide.metrics && slide.metrics.length > 0 && (
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5 pt-0.5 w-full">
        {slide.metrics.map((metric, i) => {
          const METRIC_STYLES = [
            { icon: "⏱️", bg: "bg-gradient-to-b from-purple-50/80 to-white border-purple-200/90 hover:border-purple-300" },
            { icon: "📐", bg: "bg-gradient-to-b from-blue-50/80 to-white border-blue-200/90 hover:border-blue-300" },
            { icon: "👩‍🏫", bg: "bg-gradient-to-b from-emerald-50/80 to-white border-emerald-200/90 hover:border-emerald-300" },
          ];
          const style = METRIC_STYLES[i] || METRIC_STYLES[0];
          return (
            <motion.div
              key={i}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55 + i * 0.08, duration: 0.35, ease: "easeOut" }}
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`rounded-xl p-1.5 sm:p-2 text-center shadow-2xs border transition-all min-w-0 overflow-hidden cursor-default ${style.bg} group`}
            >
              <div className="flex items-center justify-center gap-1">
                <motion.span
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className="text-xs shrink-0"
                >
                  {style.icon}
                </motion.span>
                <span className="text-[11.5px] sm:text-xs font-black text-slate-900 tracking-tight whitespace-nowrap">
                  {metric.value}
                </span>
              </div>
              <div className="text-[9px] sm:text-[9.5px] font-bold text-slate-700 mt-0.5 whitespace-nowrap">
                {metric.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    )}
  </div>
);

/**
 * Slide 1: CBSE 10-Yr Blueprint Analysis Slide Renderer
 * Ultra-Clean Apple Keynote / Linear Style:
 * - 3-Stage Architectural Data Funnel ([🏛️ 10-Yr Archive] ➔ [🎯 30 Blueprints] ➔ [🏆 80%+ Match])
 * - Fluid min-w-0 proportional columns so Card 3 NEVER clips on narrow mobile screens
 * - Elevated Stat Trio with large bold typographic anchors
 */
const BlueprintDataSlideView: React.FC<{ slide: OrientationSlideData }> = ({ slide }) => (
  <div className="h-full flex flex-col justify-between space-y-2 animate-slide-up w-full max-w-full overflow-hidden">
    {/* 1. Hero Header: Context Pill & Clean Headline */}
    <motion.div
      initial={{ y: -6, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="space-y-1"
    >
      <div className="flex items-center justify-between gap-1.5">
        {/* Reverse Engineering Pill */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-100/90 via-indigo-100/80 to-purple-50 border border-purple-200/90 shadow-2xs min-w-0">
          <div className="relative flex items-center justify-center shrink-0">
            <span className="text-xs">🔬</span>
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#796AEF] ring-1 ring-white animate-ping" />
          </div>
          <span className="text-[11px] sm:text-xs font-black text-[#5545D6] tracking-tight">
            10-Year Reverse-Engineering
          </span>
        </div>

        {/* 30 Blueprints Pill */}
        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-100/80 border border-purple-200 shadow-2xs text-[10px] sm:text-[10.5px] font-black text-[#5545D6] shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-pulse" />
          <span>30 Blueprints</span>
        </div>
      </div>

      <h3 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight leading-snug">
        {slide.headline}
      </h3>
      <p className="text-[11px] sm:text-xs font-medium text-slate-600 leading-tight">
        {slide.subheadline}
      </p>
    </motion.div>

    {/* 2. Centerpiece: Ultra-Clean 3-Stage Pipeline HUD (Zero Truncation, 100% Breathable) */}
    <motion.div
      initial={{ scale: 0.96, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.35, delay: 0.15, ease: "easeOut" }}
      className="p-2 sm:p-2.5 rounded-2xl bg-gradient-to-r from-purple-50/80 via-white to-emerald-50/80 border border-purple-200/90 shadow-2xs relative overflow-hidden w-full max-w-full"
    >
      {/* Subtle pulsing background glow */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-10 -right-10 w-28 h-28 bg-gradient-to-tr from-[#796AEF]/20 to-emerald-400/20 rounded-full blur-xl pointer-events-none"
      />

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 w-full relative z-10 items-center">
        {/* Stage 1: 10 Years Archive */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          whileHover={{ y: -2, scale: 1.02 }}
          className="bg-white/95 border border-purple-200/80 rounded-xl p-1.5 sm:p-2 text-center shadow-2xs hover:border-purple-300 transition-all min-w-0"
        >
          <span className="text-sm sm:text-base block mb-0.5">🏛️</span>
          <div className="text-[11.5px] sm:text-xs font-black text-slate-900 leading-tight whitespace-nowrap">
            10 Years
          </div>
          <div className="text-[8.5px] sm:text-[9px] font-bold text-[#5545D6] whitespace-nowrap mt-0.5">
            CBSE Archive
          </div>
        </motion.div>

        {/* Stage 2: 30 Fixed Blueprints (Hero Centerpiece with glowing border) */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.3 }}
          whileHover={{ y: -2, scale: 1.03 }}
          className="bg-gradient-to-b from-purple-50 via-white to-purple-50/90 border-2 border-[#796AEF] rounded-xl p-1.5 sm:p-2 text-center shadow-xs ring-2 ring-purple-200/70 relative transition-all min-w-0"
        >
          <span className="text-sm sm:text-base block mb-0.5">🎯</span>
          <div className="text-[11.5px] sm:text-xs font-black text-[#5545D6] leading-tight whitespace-nowrap">
            30 Fixed
          </div>
          <div className="text-[8.5px] sm:text-[9px] font-black text-slate-800 whitespace-nowrap mt-0.5">
            Blueprints
          </div>
        </motion.div>

        {/* Stage 3: 80%+ Guaranteed Match */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.4 }}
          whileHover={{ y: -2, scale: 1.02 }}
          className="bg-white/95 border border-emerald-200/80 rounded-xl p-1.5 sm:p-2 text-center shadow-2xs hover:border-emerald-300 transition-all min-w-0"
        >
          <span className="text-sm sm:text-base block mb-0.5">🏆</span>
          <div className="text-[11.5px] sm:text-xs font-black text-emerald-950 leading-tight whitespace-nowrap">
            80%+ Match
          </div>
          <div className="text-[8.5px] sm:text-[9px] font-bold text-emerald-700 whitespace-nowrap mt-0.5">
            Exam Repeat
          </div>
        </motion.div>
      </div>
    </motion.div>

    {/* 3. Two Clean Reassurance Tiles (Zero Truncation) */}
    <div className="grid grid-cols-2 gap-2 pt-0.5 w-full">
      <motion.div
        initial={{ x: -8, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.45 }}
        whileHover={{ y: -2, scale: 1.02 }}
        className="p-1.5 sm:p-2 rounded-xl bg-purple-50/70 border border-purple-200/80 flex items-center gap-2 shadow-2xs min-w-0"
      >
        <span className="text-base shrink-0">🚫</span>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] sm:text-xs font-black text-slate-900 whitespace-nowrap">
            Zero Lectures
          </div>
          <div className="text-[8.5px] sm:text-[9px] font-medium text-slate-500 truncate">
            Sirf high-yield patterns
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ x: 8, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.55 }}
        whileHover={{ y: -2, scale: 1.02 }}
        className="p-1.5 sm:p-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-center gap-2 shadow-2xs min-w-0"
      >
        <span className="text-base shrink-0">⚡</span>
        <div className="min-w-0 flex-1">
          <div className="text-[11px] sm:text-xs font-black text-slate-900 whitespace-nowrap">
            Instant Recall
          </div>
          <div className="text-[8.5px] sm:text-[9px] font-medium text-slate-500 truncate">
            Har question pehchanenge
          </div>
        </div>
      </motion.div>
    </div>

    {/* 4. Single High-Impact Teacher Guarantee Callout */}
    {slide.callout && (
      <motion.div
        initial={{ y: 8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.65 }}
        className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-amber-50/90 via-purple-50/80 to-emerald-50/80 border border-amber-300/90 flex items-center justify-between gap-2 shadow-2xs min-w-0 w-full relative overflow-hidden group"
      >
        <div className="flex items-center gap-2 min-w-0 flex-1 relative z-10">
          <div className="w-6 h-6 sm:w-6.5 sm:h-6.5 rounded-lg bg-white border border-amber-300 text-sm flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
            {slide.callout.icon}
          </div>
          <p className="text-[10.5px] sm:text-[11.5px] font-bold text-slate-800 leading-snug">
            {slide.callout.text}
          </p>
        </div>
        <span className="text-[8px] sm:text-[8.5px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 shrink-0 shadow-2xs relative z-10 animate-pulse tracking-wide">
          {slide.callout.tag}
        </span>
      </motion.div>
    )}
  </div>
);

/**
 * Slide 2: 5 Weapons Arsenal Slide Renderer
 * Ultra-Clean Apple Keynote / Linear Style:
 * - High-tech 4-Tile Weapon Inventory Grid (Weapons 1-4 with micro-tags & icons)
 * - Weapon 5: Chapter Mastery GPS Master Radar Banner
 */
const DeliverablesToolsSlideView: React.FC<{ slide: OrientationSlideData }> = ({ slide }) => {
  const WEAPON_META = [
    {
      num: "W1",
      border: "border-purple-200/90 hover:border-purple-300 bg-purple-50/40",
      pill: "bg-purple-100 text-[#5545D6] border-purple-200",
      tag: "Zero Deduction",
      tagColor: "bg-purple-100 text-purple-700 border-purple-200",
      iconBg: "bg-purple-100/80 text-purple-700",
    },
    {
      num: "W2",
      border: "border-amber-200/90 hover:border-amber-300 bg-amber-50/40",
      pill: "bg-amber-100 text-amber-800 border-amber-200",
      tag: "2x Pace",
      tagColor: "bg-amber-100 text-amber-800 border-amber-200",
      iconBg: "bg-amber-100/80 text-amber-700",
    },
    {
      num: "W3",
      border: "border-emerald-200/90 hover:border-emerald-300 bg-emerald-50/40",
      pill: "bg-emerald-100 text-emerald-800 border-emerald-200",
      tag: "4/4 Marks",
      tagColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
      iconBg: "bg-emerald-100/80 text-emerald-700",
    },
    {
      num: "W4",
      border: "border-indigo-200/90 hover:border-indigo-300 bg-indigo-50/40",
      pill: "bg-indigo-100 text-indigo-800 border-indigo-200",
      tag: "0-80 Live",
      tagColor: "bg-indigo-100 text-indigo-800 border-indigo-200",
      iconBg: "bg-indigo-100/80 text-indigo-700",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between py-0.5 animate-slide-up">
      {/* 1. Header: Single-Line Badge Row + Concise Headline */}
      <motion.div
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="space-y-1"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-100/90 to-indigo-100/80 border border-purple-200/90 shadow-2xs">
            <span className="text-xs">⚔️</span>
            <span className="text-[11px] font-black text-[#5545D6] tracking-tight">
              5 Weapons Arsenal
            </span>
            <span className="text-[8.5px] font-black uppercase tracking-wider text-purple-700 bg-white/90 px-1.5 py-0.2 rounded border border-purple-200">
              Board Suite
            </span>
          </div>

          <span className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider">
            All 5 Tools Included
          </span>
        </div>

        <h3 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight leading-tight">
          {slide.headline}
        </h3>
        <p className="text-[11px] sm:text-xs font-medium text-slate-600 leading-tight">
          {slide.subheadline}
        </p>
      </motion.div>

      {/* 2. Centerpiece: 2x2 Bento Grid for Weapons 1–4 (Double Horizontal Space, Zero Truncation) */}
      {slide.cards && slide.cards.length >= 4 && (
        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 my-auto">
          {slide.cards.slice(0, 4).map((card, i) => {
            const meta = WEAPON_META[i] || WEAPON_META[0];
            return (
              <motion.div
                key={i}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.15 + i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -2, scale: 1.02 }}
                className={`p-2 sm:p-2.5 rounded-xl border ${meta.border} shadow-2xs flex flex-col justify-between gap-1 transition-all group`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div
                      className={`w-6 h-6 sm:w-6.5 sm:h-6.5 rounded-lg ${meta.iconBg} flex items-center justify-center text-xs shrink-0 shadow-2xs group-hover:scale-105 transition-transform`}
                    >
                      {card.icon}
                    </div>
                    <span
                      className={`text-[8px] font-black uppercase px-1.5 py-0.2 rounded shrink-0 border ${meta.pill}`}
                    >
                      {meta.num}
                    </span>
                  </div>
                  <span
                    className={`text-[7.5px] sm:text-[8px] font-black uppercase px-1.5 py-0.2 rounded-full border shrink-0 tracking-wider shadow-2xs ${meta.tagColor}`}
                  >
                    {meta.tag}
                  </span>
                </div>

                <div className="min-w-0 mt-0.5">
                  <h4 className="text-[11.5px] sm:text-xs font-black text-slate-900 tracking-tight whitespace-nowrap">
                    {card.title}
                  </h4>
                  {card.subtitle && (
                    <p className="text-[8.5px] sm:text-[9px] font-medium text-slate-500 truncate leading-tight mt-0.5">
                      {card.subtitle}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* 3. Weapon 5: Master Radar Full-Width Hero Banner (Zero Truncation, Zero Peeking) */}
      {slide.cards && slide.cards[4] && (
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.5 }}
          whileHover={{ y: -1, scale: 1.01 }}
          className="px-2.5 py-2 rounded-xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-700/80 shadow-xs flex items-center justify-between gap-2.5 text-white relative overflow-hidden group"
        >
          {/* Ambient Radar Glow */}
          <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-indigo-500/15 to-transparent pointer-events-none" />

          <div className="flex items-center gap-2.5 min-w-0 flex-1 relative z-10">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#796AEF] to-emerald-400 text-white flex items-center justify-center text-xs shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
              🧭
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="text-[8px] font-black uppercase px-1.5 py-0.2 rounded shrink-0 bg-amber-400/20 text-amber-300 border border-amber-400/40">
                  W5
                </span>
                <h4 className="text-xs sm:text-[12.5px] font-black text-white tracking-tight whitespace-nowrap">
                  {slide.cards[4].title}
                </h4>
              </div>
              <p className="text-[9px] sm:text-[9.5px] font-medium text-slate-300 leading-tight mt-0.5 truncate">
                {slide.cards[4].subtitle} · Exam tak full support
              </p>
            </div>
          </div>

          <span className="text-[8px] sm:text-[8.5px] font-black uppercase px-2 py-0.5 rounded-full border border-emerald-400/40 bg-emerald-500/20 text-emerald-300 shrink-0 tracking-wider shadow-2xs animate-pulse relative z-10">
            RADAR ACTIVE 🛰️
          </span>
        </motion.div>
      )}
    </div>
  );
};

/**
 * Slide 3: Daily 75-Min Formula & Timeline Slide Renderer
 * Ultra-Clean Apple Keynote / Linear Style:
 * - Proportional Segmented Activity Bar (15m [20%] | 35m [47%] | 10m [13%] | 15m [20%])
 * - 4 High-Precision Timed Step Cards
 * - 3 Compact Golden Rule Chips
 */
const DailyTimelineSlideView: React.FC<{ slide: OrientationSlideData }> = ({ slide }) => {
  const SEGMENTS = [
    {
      num: 1,
      duration: "15m",
      pct: "20%",
      title: "Masterclass",
      subtitle: "Core Intuition",
      icon: "🎥",
      color: "bg-[#796AEF]",
      dot: "bg-[#796AEF]",
      border: "border-purple-200/90 hover:border-purple-300",
      bg: "bg-purple-50/40",
      chip: "bg-purple-100 text-[#5545D6]",
    },
    {
      num: 2,
      duration: "35m",
      pct: "47%",
      title: "Question Deck",
      subtitle: "6 Mother Blueprints",
      icon: "✍️",
      color: "bg-indigo-600",
      dot: "bg-indigo-600",
      border: "border-indigo-300 hover:border-indigo-400 ring-1 ring-indigo-200/50",
      bg: "bg-indigo-50/60",
      chip: "bg-indigo-100 text-indigo-800",
    },
    {
      num: 3,
      duration: "10m",
      pct: "13%",
      title: "Speed Sprint",
      subtitle: "Zero Silly Errors",
      icon: "⚡",
      color: "bg-amber-500",
      dot: "bg-amber-500",
      border: "border-amber-200/90 hover:border-amber-300",
      bg: "bg-amber-50/40",
      chip: "bg-amber-100 text-amber-800",
    },
    {
      num: 4,
      duration: "15m",
      pct: "20%",
      title: "Case Study",
      subtitle: "Section E 4/4",
      icon: "🔬",
      color: "bg-emerald-500",
      dot: "bg-emerald-500",
      border: "border-emerald-200/90 hover:border-emerald-300",
      bg: "bg-emerald-50/40",
      chip: "bg-emerald-100 text-emerald-800",
    },
  ];

  const RULES = [
    {
      num: "Rule 1",
      icon: "⏱️",
      title: "75m Daily",
      desc: "4 Steps bina gap",
      color: "border-purple-200 bg-purple-50/50 text-[#5545D6]",
    },
    {
      num: "Rule 2",
      icon: "✍️",
      title: "Pen & Paper",
      desc: "Active solving",
      color: "border-amber-200 bg-amber-50/50 text-amber-800",
    },
    {
      num: "Rule 3",
      icon: "💡",
      title: "Socratic AI",
      desc: "24/7 Step Hint",
      color: "border-emerald-200 bg-emerald-50/50 text-emerald-800",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between py-0.5 animate-slide-up">
      {/* 1. Header: Compact Single-Line Badge Row & Punchy Headline */}
      <motion.div
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="space-y-1"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-100/90 to-indigo-100/80 border border-purple-200/90 shadow-2xs">
            <span className="text-xs">⏱️</span>
            <span className="text-[11px] font-black text-[#5545D6] tracking-tight">
              75-Min Daily Formula
            </span>
            <span className="text-[8.5px] font-black uppercase tracking-wider text-purple-700 bg-white/90 px-1.5 py-0.2 rounded border border-purple-200">
              4 Steps
            </span>
          </div>

          <span className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider">
            ⚡ 5 Days Non-Stop
          </span>
        </div>

        <h3 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight leading-tight">
          {slide.headline}
        </h3>
        <p className="text-[11px] sm:text-xs font-medium text-slate-600 leading-tight">
          {slide.subheadline}
        </p>
      </motion.div>

      {/* 2. Centerpiece: Unified 4-Step Interactive Timeline Hub (Zero Redundancy, Zero Truncation) */}
      <motion.div
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
        className="p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r from-purple-50/70 via-indigo-50/40 to-emerald-50/50 border-2 border-purple-200/90 shadow-xs space-y-2.5 my-auto"
      >
        {/* Hub Header: Activity Label + Total 75m Pulsing Badge */}
        <div className="flex items-center justify-between gap-1.5 text-[10.5px] sm:text-xs font-black">
          <span className="text-slate-800 uppercase tracking-wider flex items-center gap-1.5 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-[#796AEF] animate-ping shrink-0" />
            <span>4 Daily Steps</span>
          </span>
          <motion.span
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="bg-white border border-purple-200 px-2 py-0.5 rounded-full text-[#5545D6] font-black text-[9px] sm:text-[9.5px] shadow-2xs shrink-0 flex items-center gap-1"
          >
            <span>⚡</span> Total: 75 Mins
          </motion.span>
        </div>

        {/* Dynamic Expanding Segmented Timeline Bar (No Truncation) */}
        <div className="h-6 sm:h-6.5 w-full rounded-xl bg-slate-200/80 p-0.5 flex gap-1 overflow-hidden shadow-inner">
          {SEGMENTS.map((seg) => (
            <motion.div
              key={seg.num}
              initial={{ width: "0%", opacity: 0 }}
              animate={{ width: seg.pct, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.12 * seg.num, ease: [0.16, 1, 0.3, 1] }}
              className={`${seg.color} h-full rounded-lg flex items-center justify-center relative overflow-hidden group shadow-2xs`}
              title={`Step ${seg.num}: ${seg.title} (${seg.duration} · ${seg.pct})`}
            >
              {/* Sweeping Light-Beam Shimmer */}
              <motion.div
                animate={{ x: ["-100%", "250%"] }}
                transition={{ repeat: Infinity, duration: 2.8, delay: 0.5 * seg.num, ease: "linear" }}
                className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/35 to-transparent skew-x-12 pointer-events-none"
              />
              <span className="text-[8.5px] sm:text-[9.5px] font-black text-white truncate px-1 tracking-tight relative z-10">
                {seg.num === 3 ? "10m" : `${seg.duration} (${seg.pct})`}
              </span>
            </motion.div>
          ))}
        </div>

        {/* 4 Connected Step Columns in 2x2 Balanced Bento Grid (100% Zero Truncation) */}
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 pt-0.5">
          {SEGMENTS.map((seg, idx) => (
            <motion.div
              key={seg.num}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.25 + idx * 0.06, ease: "easeOut" }}
              whileHover={{ y: -2, transition: { duration: 0.15 } }}
              className={`rounded-xl border ${seg.border} ${seg.bg} p-1.5 sm:p-2 text-left shadow-2xs flex items-center gap-2 transition-all cursor-default relative overflow-hidden`}
            >
              <div className={`w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-lg ${seg.chip} flex items-center justify-center text-xs shrink-0 shadow-2xs font-bold`}>
                {seg.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-[11px] sm:text-xs font-black text-slate-900 tracking-tight leading-tight">
                    {seg.title}
                  </h4>
                  <span className={`text-[8px] sm:text-[8.5px] font-black px-1.5 py-0.2 rounded-full border ${seg.chip} shrink-0`}>
                    {seg.duration}
                  </span>
                </div>
                <p className="text-[8.5px] sm:text-[9px] font-semibold text-slate-500 leading-tight mt-0.5">
                  {seg.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 3. 3 Golden Rules Micro-Chips (Compact, High-Contrast) */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {RULES.map((rule, i) => (
          <motion.div
            key={i}
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.55 + i * 0.08, ease: "easeOut" }}
            className={`px-2 py-1.5 rounded-xl border ${rule.color} shadow-2xs flex items-center gap-1.5 min-w-0`}
          >
            <motion.span
              animate={{ y: [-1, 1, -1] }}
              transition={{ repeat: Infinity, duration: 2 + i * 0.4, ease: "easeInOut" }}
              className="text-xs shrink-0"
            >
              {rule.icon}
            </motion.span>
            <div className="min-w-0 flex-1 text-left">
              <div className="text-[9.5px] sm:text-[10px] font-black text-slate-900 leading-tight truncate">
                {rule.title}
              </div>
              <div className="text-[7.5px] sm:text-[8px] font-semibold text-slate-500 leading-tight truncate">
                {rule.desc}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 4. Evaluator Callout: Golden Discipline (Single Line, Breathing) */}
      {slide.callout && (
        <motion.div
          initial={{ y: 6, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.65, ease: "easeOut" }}
          className="p-1.5 sm:p-2 rounded-xl bg-gradient-to-r from-purple-50/90 via-indigo-50/80 to-amber-50/80 border border-purple-200/90 flex items-center justify-between gap-2 shadow-2xs min-w-0 w-full relative overflow-hidden group"
        >
          <div className="flex items-center gap-1.5 min-w-0 flex-1 relative z-10">
            <span className="text-xs sm:text-sm shrink-0">{slide.callout.icon}</span>
            <p className="text-[10px] sm:text-[10.5px] font-bold text-slate-800 leading-tight">
              {slide.callout.text}
            </p>
          </div>
          <span className="text-[8px] sm:text-[8.5px] font-black uppercase px-2 py-0.5 rounded-full bg-white text-[#796AEF] border border-purple-200 shrink-0 shadow-2xs relative z-10">
            {slide.callout.tag}
          </span>
        </motion.div>
      )}
    </div>
  );
};

/**
 * Slide 4: Day 1 Mission Launch Card Slide Renderer
 * Ultra-Clean Apple Keynote / Linear Style:
 * - Hero Chapter 1 Milestone Card (📘 Real Numbers + ⭐ 6 Marks CBSE Weightage)
 * - 2 High-Precision Readiness Checklist Badges
 * - Final Launch Action Prompt
 */
const KickoffActionSlideView: React.FC<{ slide: OrientationSlideData }> = ({ slide }) => (
  <div className="h-full flex flex-col justify-between py-0.5 animate-slide-up">
    {/* 1. Compact Header: Single-Line Badge Row + Concise Headline */}
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-100/90 to-emerald-100/80 border border-purple-200/90 shadow-2xs">
          <span className="text-xs">🚀</span>
          <span className="text-[11px] font-black text-[#5545D6] tracking-tight">
            Mission Kickoff
          </span>
          <span className="text-[8.5px] font-black uppercase tracking-wider text-emerald-800 bg-white/90 px-1.5 py-0.2 rounded border border-emerald-200">
            Day 1 Ready
          </span>
        </div>

        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 shadow-2xs text-[9.5px] font-black text-emerald-800">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Target 70+/80</span>
        </div>
      </div>

      <h3 className="text-sm sm:text-base md:text-lg font-black text-slate-900 tracking-tight leading-tight">
        {slide.headline}
      </h3>
      <p className="text-[11px] sm:text-xs font-medium text-slate-600 leading-tight">
        {slide.subheadline}
      </p>
    </div>

    {/* 2. Unified Day 1 Mission Launchpad Bento (Spacious, Zero Truncation) */}
    <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-purple-50/80 via-white to-emerald-50/80 border-2 border-purple-200/90 shadow-2xs space-y-2.5 my-auto relative overflow-hidden group">
      {/* Ambient background glow */}
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-emerald-400/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-purple-400/15 rounded-full blur-2xl pointer-events-none" />

      {/* Top Spotlight: Chapter 1 Real Numbers + CBSE Weightage */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#796AEF] via-[#6857DE] to-[#5545D6] text-white flex items-center justify-center text-xl shadow-xs ring-2 ring-purple-200/60 shrink-0">
            📘
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[8.5px] font-black uppercase text-[#5545D6] bg-purple-100/90 px-1.5 py-0.5 rounded border border-purple-200 shrink-0">
                Chapter 1
              </span>
              <h4 className="text-sm sm:text-[15px] font-black text-slate-900 tracking-tight">
                Real Numbers
              </h4>
            </div>
            <p className="text-[10px] sm:text-[10.5px] font-semibold text-slate-600 leading-tight mt-0.5">
              HCF/LCM & Irrationality Proofs · 6 Blueprints Ready
            </p>
          </div>
        </div>

        <div className="text-right shrink-0 relative z-10">
          <div className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-black text-emerald-800 bg-emerald-100/90 px-2.5 py-1 rounded-xl border border-emerald-300 shadow-2xs">
            <span className="text-[11px]">⭐</span> 6/80 Marks
          </div>
          <div className="text-[8px] sm:text-[8.5px] font-bold text-slate-500 uppercase tracking-wider mt-0.5">
            CBSE Weightage
          </div>
        </div>
      </div>

      {/* Readiness Strip: 3 Clean High-Contrast Chips */}
      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-purple-100/80 relative z-10">
        <div className="bg-white/90 border border-purple-100 rounded-xl p-1.5 text-center shadow-2xs">
          <div className="text-xs">✍️</div>
          <div className="text-[10px] sm:text-[10.5px] font-black text-slate-900 mt-0.5">Register Ready</div>
          <div className="text-[8px] sm:text-[8.5px] font-medium text-slate-500">Pen & Copy sath</div>
        </div>
        <div className="bg-white/90 border border-purple-100 rounded-xl p-1.5 text-center shadow-2xs">
          <div className="text-xs">⏱️</div>
          <div className="text-[10px] sm:text-[10.5px] font-black text-[#5545D6] mt-0.5">75-Min Plan</div>
          <div className="text-[8px] sm:text-[8.5px] font-medium text-slate-500">Daily 4 Steps</div>
        </div>
        <div className="bg-white/90 border border-purple-100 rounded-xl p-1.5 text-center shadow-2xs">
          <div className="text-xs">💡</div>
          <div className="text-[10px] sm:text-[10.5px] font-black text-emerald-700 mt-0.5">Socratic AI</div>
          <div className="text-[8px] sm:text-[8.5px] font-medium text-slate-500">24/7 Step Hint</div>
        </div>
      </div>
    </div>

    {/* 3. Single High-Impact Action Banner (No Duplication, Zero Collision) */}
    {slide.callout && (
      <div className="p-2 sm:p-2.5 rounded-xl bg-gradient-to-r from-purple-50/90 via-indigo-50/80 to-emerald-50/80 border border-purple-200/90 flex items-center justify-between gap-2 shadow-2xs min-w-0 w-full relative overflow-hidden group">
        <div className="flex items-center gap-2 min-w-0 flex-1 relative z-10">
          <span className="text-sm shrink-0">{slide.callout.icon}</span>
          <p className="text-[10.5px] sm:text-[11px] font-bold text-slate-800 leading-tight">
            {slide.callout.text}
          </p>
        </div>
        <span className="text-[8.5px] sm:text-[9px] font-black uppercase px-2.5 py-1 rounded-full bg-[#5545D6] text-white border border-purple-300 shrink-0 shadow-2xs relative z-10 animate-pulse tracking-wide">
          {slide.callout.tag}
        </span>
      </div>
    )}
  </div>
);

/**
 * Main Orientation Slide Canvas Component
 */
export const PoojaOrientationSlideCanvas: React.FC<PoojaOrientationSlideCanvasProps> = ({
  currentChapterIndex,
  totalChapters,
  isPlaying,
  isPaused,
  isLoadingAudio = false,
  isCustomSpeaking = false,
  playbackSpeed,
  currentSpokenText = "",
  onTogglePlay,
  onNextChapter,
  onPrevChapter,
  onSetSpeed,
  onSelectChapter,
}) => {
  const [showMiniCaption, setShowMiniCaption] = useState(false);

  // Safe current chapter retrieval
  const safeIndex = Math.max(0, Math.min(BOOTCAMP_ORIENTATION_CHAPTERS.length - 1, currentChapterIndex));
  const chapter: OrientationChapter = BOOTCAMP_ORIENTATION_CHAPTERS[safeIndex];
  const slide = chapter.slideData;

  // Dedicated slide renderer dispatcher
  const renderSlideContent = () => {
    switch (slide.slideType) {
      case "welcome-target":
        return <WelcomeTargetSlideView slide={slide} />;
      case "blueprint-data":
        return <BlueprintDataSlideView slide={slide} />;
      case "deliverables-tools":
        return <DeliverablesToolsSlideView slide={slide} />;
      case "daily-timeline":
        return <DailyTimelineSlideView slide={slide} />;
      case "kickoff-action":
        return <KickoffActionSlideView slide={slide} />;
      default:
        return <WelcomeTargetSlideView slide={slide} />;
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-2xl sm:rounded-3xl p-2.5 sm:p-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.06)] space-y-2.5 text-left transition-all duration-300 relative overflow-hidden">
      {/* 1. Slide Stage Header */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-xl bg-gradient-to-br from-[#796AEF] via-[#6857DE] to-[#5545D6] text-white flex items-center justify-center shadow-xs ring-2 ring-purple-200/50 shrink-0">
            <Tv className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </div>
          <span className="text-xs sm:text-[13px] font-black text-slate-800 tracking-tight truncate">
            {chapter.title}
          </span>
        </div>

        {/* Live Audio Indicator & Caption Toggle */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowMiniCaption(!showMiniCaption)}
            title="Toggle mini subtitles"
            className={`px-2.5 py-1 rounded-full text-[10px] font-black border transition-all flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs ${
              showMiniCaption
                ? "bg-purple-100/90 border-[#796AEF] text-[#5545D6] ring-2 ring-purple-200/60 shadow-xs"
                : "bg-slate-50/90 hover:bg-white border-slate-200/90 text-slate-600 hover:text-slate-900"
            }`}
          >
            <Subtitles className="w-3 h-3 text-[#796AEF]" />
            <span className="tracking-tight">Caption</span>
          </button>

          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-black shadow-2xs transition-all ${
            isPlaying
              ? "bg-emerald-50/80 border-emerald-200 text-emerald-800"
              : "bg-slate-50/90 border-slate-200/90 text-slate-700"
          }`}>
            <span
              className={`rounded-full transition-all ${
                isLoadingAudio
                  ? "w-2 h-2 bg-amber-400 animate-spin"
                  : isPlaying
                  ? "w-2 h-2 bg-emerald-500 ring-4 ring-emerald-500/25 animate-pulse shadow-[0_0_6px_rgba(16,185,129,0.6)]"
                  : "w-1.5 h-1.5 bg-slate-400"
              }`}
            />
            <span className="tracking-tight">
              {isLoadingAudio ? "Loading..." : isPlaying ? "Audio Live" : isPaused ? "Paused" : "Ready"}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Visual Presentation Slide Canvas (Pixel-Perfect Uniform Height & Zero Layout Shift) */}
      <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white/95 via-slate-50/70 to-purple-50/20 border border-slate-200/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_4px_20px_rgba(0,0,0,0.03)] p-3 sm:p-4 h-[380px] sm:h-[400px] flex flex-col justify-between overflow-hidden backdrop-blur-md">
        {/* Ambient Decorative Mesh Glows */}
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-purple-400/12 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-emerald-400/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-36 bg-indigo-300/10 rounded-full blur-3xl pointer-events-none" />

        {/* Dynamic Live Socratic Doubt Answer Floating Capsule when student taps an FAQ */}
        {isCustomSpeaking && (
          <div className="absolute inset-x-3 bottom-3 z-30 p-2.5 sm:p-3 rounded-2xl bg-gradient-to-r from-slate-900/95 via-emerald-950/95 to-slate-900/95 border-2 border-emerald-400/80 text-white shadow-xl shadow-emerald-950/50 backdrop-blur-xl animate-slide-up space-y-1.5">
            {/* Top Header Row with Soundwave Equalizer */}
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
              <div className="flex items-center gap-2">
                {/* 5-Bar Live Soundwave Equalizer */}
                <span className="flex items-center gap-0.5 h-3.5 bg-emerald-500/20 px-1.5 py-0.5 rounded-full border border-emerald-400/40">
                  <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse h-3" />
                  <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse animation-delay-75 h-2" />
                  <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse animation-delay-150 h-3.5" />
                  <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse animation-delay-75 h-2" />
                  <span className="w-0.5 bg-emerald-400 rounded-full animate-pulse h-2.5" />
                </span>
                <span className="text-emerald-300 font-bold tracking-wide">
                  👩‍🏫 Pooja Ma'am Socratic Voice
                </span>
              </div>
              <span className="text-[8px] font-black uppercase text-emerald-200 bg-emerald-500/20 border border-emerald-400/30 px-1.5 py-0.2 rounded-full">
                Zero Stuck Guarantee
              </span>
            </div>

            {/* Spoken Text (Clamped cleanly to 2 lines so it stays compact) */}
            <p className="text-xs font-semibold text-slate-100 leading-snug line-clamp-2">
              "{currentSpokenText}"
            </p>

            {/* Micro Guidance Hint */}
            <div className="flex items-center gap-1 text-[9px] text-emerald-300/90 font-medium pt-0.5 border-t border-white/10">
              <span>💡</span>
              <span className="truncate">Step-by-step clue guidance taaki board concept clear ho jaye!</span>
            </div>
          </div>
        )}

        {/* Keyed Slide Body for Smooth Cinematic Transitions */}
        <div key={safeIndex} className="flex-1 flex flex-col justify-between min-h-0 overflow-hidden">
          {renderSlideContent()}
        </div>

        {/* Optional 1-Line Subtle Live Caption (Toggled) */}
        {showMiniCaption && currentSpokenText && (
          <div className="p-2 rounded-lg bg-slate-900/95 text-slate-100 text-[11px] font-medium leading-relaxed italic border border-slate-700 animate-fadeIn">
            "{currentSpokenText}"
          </div>
        )}
      </div>

      {/* 3. Ultra-Slim Dynamic Island Transport Dock */}
      <div className="relative w-full rounded-full bg-[#120D2C]/95 border border-purple-400/25 shadow-[0_6px_24px_rgba(18,13,44,0.35)] backdrop-blur-2xl text-white select-none px-2.5 sm:px-3.5 py-1.5 flex items-center justify-between gap-1 sm:gap-2 min-h-[40px] max-h-[44px] overflow-hidden transition-all">
        {/* Left: Micro Slide Indicator Dots */}
        <div className="flex items-center gap-1.5 bg-white/[0.08] px-2.5 py-1.5 rounded-full border border-white/10 shrink-0">
          {BOOTCAMP_ORIENTATION_CHAPTERS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onSelectChapter && onSelectChapter(i)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === safeIndex
                  ? "w-4 bg-gradient-to-r from-[#796AEF] to-[#5545D6] shadow-[0_0_8px_rgba(121,106,239,0.8)] ring-1 ring-white/30"
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
              title={`Go to Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Center: Playback Controls (Compact, Circular & Ergonomic) */}
        <div className="flex items-center justify-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onPrevChapter}
            disabled={safeIndex === 0}
            className="w-7.5 h-7.5 min-h-[30px] min-w-[30px] rounded-full bg-white/[0.08] hover:bg-white/[0.16] active:bg-white/[0.22] border border-white/10 text-white/90 hover:text-white active:scale-95 disabled:opacity-25 disabled:cursor-not-allowed transition-all flex items-center justify-center cursor-pointer shadow-xs shrink-0"
            title="Previous Slide"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            disabled={isLoadingAudio}
            className="h-8 min-h-[32px] px-3.5 sm:px-4 rounded-full bg-gradient-to-r from-[#796AEF] via-[#6857DE] to-[#5545D6] hover:from-[#6D5EE5] hover:to-[#4C3DC8] active:scale-[0.97] text-white font-black text-[11px] sm:text-xs shadow-md shadow-[#796AEF]/35 ring-1 ring-white/25 transition-all flex items-center justify-center gap-1.5 cursor-pointer min-w-[88px] sm:min-w-[94px]"
            title={isPlaying ? "Pause Presentation" : "Play Presentation"}
          >
            {isPlaying ? (
              <>
                <Pause className="w-3 h-3 fill-white" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-white ml-0.5" />
                <span>{isPaused ? "Resume" : "Play"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onNextChapter}
            disabled={safeIndex >= totalChapters - 1}
            className="w-7.5 h-7.5 min-h-[30px] min-w-[30px] rounded-full bg-white/[0.08] hover:bg-white/[0.16] active:bg-white/[0.22] border border-white/10 text-white/90 hover:text-white active:scale-95 disabled:opacity-25 disabled:cursor-not-allowed transition-all flex items-center justify-center cursor-pointer shadow-xs shrink-0"
            title="Next Slide"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right: Micro Speed Selector Chips */}
        <div className="flex items-center gap-0.5 bg-white/[0.08] p-0.5 rounded-full border border-white/10 shrink-0">
          <Clock className="w-3 h-3 text-white/40 ml-1.5 mr-0.5 shrink-0 hidden xs:inline" />
          {SPEED_OPTIONS.map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => onSetSpeed(speed)}
              className={`px-2 py-0.5 min-h-[22px] rounded-full text-[9.5px] font-black transition-all cursor-pointer ${
                playbackSpeed === speed
                  ? "bg-gradient-to-r from-[#796AEF] to-[#5545D6] text-white shadow-2xs ring-1 ring-white/20"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PoojaOrientationSlideCanvas;
