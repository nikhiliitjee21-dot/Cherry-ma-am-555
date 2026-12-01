import React from "react";
import { SvgLeaderAnnotation } from "./SvgLeaderAnnotation";
import { LungSilhouetteGraphic } from "./LungSilhouetteGraphic";
import { AlveoliCapillaryMeshGraphic } from "./AlveoliCapillaryMeshGraphic";

/**
 * Realistic Textbook-Grade Anatomical SVG:
 * - Organic anatomical curves (no geometric square boxes)
 * - Anatomical lung silhouette with 3 right lobes, 2 left lobes & cardiac notch
 * - 3D Ribbed C-shaped hyaline cartilage rings along the trachea
 * - Branching bronchial arborization tree
 * - 3D Grape-like alveolar clusters wrapped in capillary network
 * - 45° sharp leader lines with color-coded pin dots (◉)
 */
export const RespiratoryPathwaySVG: React.FC = () => {
  return (
    <div className="w-full bg-slate-50/90 rounded-xl p-2 border border-slate-200/90 shadow-2xs my-0.5 flex flex-col items-center select-none">
      {/* Top Status Header */}
      <div className="w-full flex items-center justify-between text-[9px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1">
        <span className="flex items-center gap-1.5 text-indigo-700">
          <span className="w-2 h-2 rounded-full bg-[#796AEF] animate-pulse" />
          Anatomical Airway & Alveolar Capillary Mesh
        </span>
        <span className="font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200 text-[8px]">
          Fick's Diffusion: Active (~0.25s)
        </span>
      </div>

      <svg
        className="w-full h-auto max-w-xl"
        viewBox="0 0 540 156"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* 3D Alveolus Sphere Gradients */}
          <radialGradient id="alveolusSphere" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#fed7aa" />
            <stop offset="50%" stopColor="#fb923c" />
            <stop offset="90%" stopColor="#c2410c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
          <radialGradient id="alveolusGlow" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffedd5" />
            <stop offset="60%" stopColor="#fdba74" />
            <stop offset="100%" stopColor="#ea580c" />
          </radialGradient>

          {/* Cartilage 3D Ribs Linear Gradient */}
          <linearGradient id="cartilageRib" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#e2e8f0" />
            <stop offset="75%" stopColor="#cbd5e1" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>

          {/* Airway Mucosa Gradient */}
          <linearGradient id="mucosaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="40%" stopColor="#ede9fe" />
            <stop offset="100%" stopColor="#ddd6fe" />
          </linearGradient>

          {/* Capillary Vessel Gradients */}
          <linearGradient id="pulmonaryArtery" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="pulmonaryVein" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#be123c" />
          </linearGradient>

          {/* 3D Drop Shadow */}
          <filter id="shadow3D" x="-10%" y="-10%" width="125%" height="125%">
            <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#0f172a" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* ================= 1. ANATOMICAL LUNG SILHOUETTES & DIAPHRAGM ================= */}
        <LungSilhouetteGraphic />

        {/* ================= 2. NASAL CONCHAE & PHARYNX PROFILE ================= */}
        <g id="nasalSection" transform="translate(10, 8)">
          <path
            d="M 10,65 Q 18,25 40,15 Q 65,10 74,35 Q 78,55 82,75 Q 85,92 88,110"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="1.2"
            strokeDasharray="2,2"
          />
          <path
            d="M 18,62 Q 26,26 48,22 Q 65,20 68,48 Q 72,70 76,92 Q 78,105 80,114 L 70,114 Q 68,92 64,72 Q 58,36 44,32 Q 30,34 22,65 Z"
            fill="url(#mucosaGrad)"
            stroke="#c4b5fd"
            strokeWidth="1.2"
          />
          {/* Nasal Conchae folds */}
          <path d="M 36,32 Q 48,37 54,35" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          <path d="M 40,44 Q 52,49 58,47" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
          <path d="M 43,56 Q 54,61 60,59" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />

          {/* Inhaled Airflow Vector Stream */}
          <path d="M 14,54 Q 38,28 58,42 Q 70,62 74,105" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="3,2" />
          <polygon points="72,105 76,112 78,105" fill="#0284c7" />

          {/* Epiglottis Cartilage Leaf */}
          <path
            d="M 72,76 Q 80,78 84,85 L 82,88 Q 78,81 70,80 Z"
            fill="#fb7185"
            stroke="#e11d48"
            strokeWidth="1.2"
          />
        </g>

        {/* ================= 3. ORGANIC TRACHEA (3D RIBBED C-RINGS) ================= */}
        <g id="tracheaSection" transform="translate(100, 20)">
          {/* Larynx (Voice Box / Thyroid Cartilage) */}
          <path
            d="M 14,2 C 18,-1 30,-1 34,2 L 36,12 C 30,15 18,15 12,12 Z"
            fill="#e2e8f0"
            stroke="#94a3b8"
            strokeWidth="1.2"
            filter="url(#shadow3D)"
          />

          {/* Organic Cylindrical Trachea Tube background with soft curvature */}
          <path
            d="M 13,12 C 14,35 14,65 11,84 L 37,84 C 34,65 34,35 35,12 Z"
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1"
          />

          {/* 3D C-Shaped Hyaline Cartilage Ribbed Rings */}
          {[14, 23, 32, 41, 50, 59, 68, 77].map((yVal, idx) => (
            <g key={idx}>
              <path
                d={`M 10,${yVal} C 12,${yVal - 2} 36,${yVal - 2} 38,${yVal} C 38,${yVal + 6} 10,${yVal + 6} 10,${yVal} Z`}
                fill="url(#cartilageRib)"
                stroke="#94a3b8"
                strokeWidth="0.8"
                filter="url(#shadow3D)"
              />
              {/* Posterior gap highlight showing C-shape */}
              <line x1="34" y1={yVal + 1} x2="37" y2={yVal + 4} stroke="#cbd5e1" strokeWidth="1" />
              <line x1="12" y1={yVal + 1.5} x2="33" y2={yVal + 1.5} stroke="#ffffff" strokeWidth="0.8" opacity="0.8" />
            </g>
          ))}

          {/* Airway streamline */}
          <line x1="24" y1="12" x2="24" y2="82" stroke="#6366f1" strokeWidth="2" strokeDasharray="3,2" />
        </g>

        {/* ================= 4. BRANCHING BRONCHIAL ARBORIZATION TREE ================= */}
        <g id="bronchiTree" transform="translate(124, 98)">
          {/* Carina Bifurcation */}
          <path
            d="M 0,6 C 15,16 35,26 55,30"
            fill="none"
            stroke="#475569"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Left Bronchus branch */}
          <path
            d="M 0,6 C 10,18 20,28 35,34"
            fill="none"
            stroke="#64748b"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          {/* Secondary & Tertiary Lobar Bronchioles */}
          <path d="M 28,22 Q 44,12 68,8" fill="none" stroke="#796aef" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 38,26 Q 56,22 78,18" fill="none" stroke="#796aef" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 50,30 Q 66,42 90,46" fill="none" stroke="#796aef" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 68,8 Q 84,4 100,6" fill="none" stroke="#a78bfa" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M 78,18 Q 94,14 112,16" fill="none" stroke="#a78bfa" strokeWidth="1.3" strokeLinecap="round" />

          {/* Smooth Muscle Sphincter Rings (Bronchial tone) */}
          <circle cx="68" cy="8" r="1.8" fill="#ef4444" />
          <circle cx="78" cy="18" r="1.8" fill="#ef4444" />
          <circle cx="90" cy="46" r="1.8" fill="#ef4444" />

          {/* Smooth Bridge Line extending to Alveolar Cluster */}
          <path
            d="M 100,6 Q 140,0 181,-30"
            fill="none"
            stroke="#fdba74"
            strokeWidth="1.6"
            strokeDasharray="3,2"
          />
        </g>

        {/* ================= 5. 3D ALVEOLAR CLUSTER & CAPILLARY MESH ================= */}
        <AlveoliCapillaryMeshGraphic />

        {/* ================= 6. 45° LEADER LINES & PIN DOTS (◉) ================= */}
        {/* 1. Nasal Conchae */}
        <SvgLeaderAnnotation
          pinX={52}
          pinY={38}
          kneeX={34}
          kneeY={20}
          shelfEndX={4}
          color="#0284C7"
          title="Nasal Conchae"
          subtitle="(Warmed to 37°C)"
          titleColor="#0369A1"
        />

        {/* 2. Epiglottis (Guards Voice Box) */}
        <SvgLeaderAnnotation
          pinX={88}
          pinY={86}
          kneeX={70}
          kneeY={104}
          shelfEndX={6}
          color="#E11D48"
          title="Epiglottis"
          subtitle="(Guards Voice Box)"
          titleColor="#BE123C"
        />

        {/* 3. Trachea (Windpipe) */}
        <SvgLeaderAnnotation
          pinX={126}
          pinY={44}
          kneeX={144}
          kneeY={26}
          shelfEndX={205}
          color="#7C3AED"
          title="Trachea (Windpipe)"
          subtitle="(C-Shaped Hyaline Rings)"
          titleColor="#6D28D9"
        />

        {/* 4. Bronchial Tree */}
        <SvgLeaderAnnotation
          pinX={184}
          pinY={112}
          kneeX={166}
          kneeY={130}
          shelfEndX={110}
          color="#4338CA"
          title="Bronchial Tree"
          subtitle="(Branching Arborization)"
          titleColor="#3730A3"
        />

        {/* 5. Alveolar Sac */}
        <SvgLeaderAnnotation
          pinX={390}
          pinY={45}
          kneeX={370}
          kneeY={25}
          shelfEndX={312}
          color="#D97706"
          title="Alveolar Sac"
          subtitle="(~80 m² Surface Area)"
          titleColor="#B45309"
        />

        {/* 6. Alveolar Capillary (0.2 µm) */}
        <SvgLeaderAnnotation
          pinX={438}
          pinY={60}
          kneeX={462}
          kneeY={36}
          shelfEndX={534}
          color="#DC2626"
          title="Alveolar Capillary"
          subtitle="(0.2 µm Diffusion Barrier)"
          titleColor="#B91C1C"
        />

        {/* ================= 7. TIMELINE TRANSIT METRICS FOOTER ================= */}
        <g id="transitTimeline" transform="translate(30, 140)">
          <line x1="0" y1="5" x2="480" y2="5" stroke="#cbd5e1" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="20" cy="5" r="3" fill="#38bdf8" />
          <text x="20" y="14" textAnchor="middle" fontSize="6.8" fontWeight="bold" fill="#0369a1">0.0s: Ambient</text>
          <circle cx="150" cy="5" r="3" fill="#8b5cf6" />
          <text x="150" y="14" textAnchor="middle" fontSize="6.8" fontWeight="bold" fill="#6d28d9">1.2s: Trachea</text>
          <circle cx="280" cy="5" r="3" fill="#796aef" />
          <text x="280" y="14" textAnchor="middle" fontSize="6.8" fontWeight="bold" fill="#4338ca">2.8s: Bronchioles</text>
          <circle cx="450" cy="5" r="4" fill="#10b981" />
          <text x="450" y="14" textAnchor="middle" fontSize="7.2" fontWeight="black" fill="#047857">4.0s: Capillaries</text>
        </g>
      </svg>
    </div>
  );
};
