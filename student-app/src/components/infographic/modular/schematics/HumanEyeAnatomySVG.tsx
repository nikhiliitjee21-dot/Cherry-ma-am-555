import React, { useState } from "react";
import { SchematicTooltipBadge } from "./SchematicTooltipBadge";
import { SvgLeaderAnnotation } from "./SvgLeaderAnnotation";

export const HumanEyeAnatomySVG: React.FC = () => {
  const [hoverInfo, setHoverInfo] = useState<{ label: string; detail: string } | null>(null);

  const inspect = (label: string, detail: string) => {
    setHoverInfo({ label, detail });
  };

  const clearInspect = () => {
    setHoverInfo(null);
  };

  return (
    <div className="w-full flex flex-col items-center justify-center p-2.5 sm:p-3 bg-slate-50/70 rounded-xl border border-slate-200/90 space-y-2 select-none">
      <svg
        viewBox="0 0 380 195"
        className="w-full max-w-[400px] h-auto select-none cursor-pointer"
        xmlns="http://www.w3.org/2000/svg"
        onMouseLeave={clearInspect}
      >
        {/* Eyeball outer sphere */}
        <circle cx="170" cy="100" r="66" fill="#F8FAFC" stroke="#0F172A" strokeWidth="2" />

        {/* Retina (inner layer - warm amber/orange) */}
        <path
          d="M 132 46 A 62 62 0 1 1 132 154"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="3.5"
          onMouseEnter={() => inspect("Retina", "Light-sensitive neuro-epithelial screen containing photoreceptor rods and cones.")}
          onClick={() => inspect("Retina", "Light-sensitive neuro-epithelial screen containing photoreceptor rods and cones.")}
        />

        {/* Cornea bulge */}
        <path
          d="M 112 52 A 52 52 0 0 0 112 148"
          fill="#E0F2FE"
          stroke="#0284C7"
          strokeWidth="2.2"
          onMouseEnter={() => inspect("Cornea", "Transparent outer anterior window providing ~70% of optical convergence.")}
          onClick={() => inspect("Cornea", "Transparent outer anterior window providing ~70% of optical convergence.")}
        />

        {/* Crystalline Lens */}
        <ellipse
          cx="126"
          cy="100"
          rx="8.5"
          ry="23"
          fill="#BAE6FD"
          stroke="#0369A1"
          strokeWidth="1.8"
          onMouseEnter={() => inspect("Crystalline Lens", "Flexible biconvex protein lens that fine-tunes focal length for accommodation.")}
          onClick={() => inspect("Crystalline Lens", "Flexible biconvex protein lens that fine-tunes focal length for accommodation.")}
        />

        {/* Ciliary Muscles (top and bottom) */}
        <g
          onMouseEnter={() => inspect("Ciliary Muscles", "Contracts to relax suspensory ligaments for near vision (fatter lens).")}
          onClick={() => inspect("Ciliary Muscles", "Contracts to relax suspensory ligaments for near vision (fatter lens).")}
        >
          <rect x="122" y="72" width="8" height="6" rx="2" fill="#BE123C" />
          <rect x="122" y="122" width="8" height="6" rx="2" fill="#BE123C" />
        </g>

        {/* Iris */}
        <g
          onMouseEnter={() => inspect("Iris & Pupil", "Dark muscular diaphragm regulating aperture size and pupil entry diameter.")}
          onClick={() => inspect("Iris & Pupil", "Dark muscular diaphragm regulating aperture size and pupil entry diameter.")}
        >
          <rect x="116" y="62" width="5" height="14" rx="1" fill="#4338CA" />
          <rect x="116" y="124" width="5" height="14" rx="1" fill="#4338CA" />
        </g>

        {/* Optic Nerve exit */}
        <path
          d="M 232 90 L 265 80 L 265 120 L 232 110"
          fill="#FED7AA"
          stroke="#EA580C"
          strokeWidth="1.5"
          onMouseEnter={() => inspect("Optic Nerve", "Transmits visual electrical nerve impulses from retinal ganglia to occipital cortex.")}
          onClick={() => inspect("Optic Nerve", "Transmits visual electrical nerve impulses from retinal ganglia to occipital cortex.")}
        />

        {/* Incoming Parallel Light Rays */}
        <line x1="38" y1="90" x2="98" y2="90" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="38" y1="110" x2="98" y2="110" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" />
        <path d="M 134 90 L 230 100" stroke="#0284C7" strokeWidth="1.6" />
        <path d="M 134 110 L 230 100" stroke="#0284C7" strokeWidth="1.6" />

        {/* Focal Real Inverted Image on Retina */}
        <circle cx="230" cy="100" r="3" fill="#DC2626" />

        {/* ================= 45° PROFESSIONAL LEADER ANNOTATIONS (◉) ================= */}
        {/* 1. Cornea */}
        <SvgLeaderAnnotation
          pinX={100}
          pinY={74}
          kneeX={80}
          kneeY={54}
          shelfEndX={10}
          color="#0284C7"
          title="Cornea"
          subtitle="(70% Convergence)"
          titleColor="#0369A1"
          onClick={() => inspect("Cornea", "Transparent outer anterior window providing ~70% of optical convergence.")}
        />

        {/* 2. Ciliary Muscle */}
        <SvgLeaderAnnotation
          pinX={126}
          pinY={72}
          kneeX={142}
          kneeY={56}
          shelfEndX={205}
          color="#BE123C"
          title="Ciliary Muscle"
          subtitle="(Accommodation)"
          titleColor="#9F1239"
          onClick={() => inspect("Ciliary Muscle", "Contracts to relax suspensory ligaments for near vision.")}
        />

        {/* 3. Crystalline Lens */}
        <SvgLeaderAnnotation
          pinX={126}
          pinY={115}
          kneeX={106}
          kneeY={135}
          shelfEndX={20}
          color="#0369A1"
          title="Crystalline Lens"
          subtitle="(Flexible Biconvex)"
          titleColor="#075985"
          onClick={() => inspect("Crystalline Lens", "Flexible biconvex protein lens that fine-tunes focal length.")}
        />

        {/* 4. Retina Screen */}
        <SvgLeaderAnnotation
          pinX={215}
          pinY={58}
          kneeX={235}
          kneeY={38}
          shelfEndX={320}
          color="#F59E0B"
          title="Retina"
          subtitle="(Photoreceptor Screen)"
          titleColor="#B45309"
          onClick={() => inspect("Retina", "Light-sensitive neuro-epithelial screen containing rods and cones.")}
        />

        {/* 5. Optic Nerve */}
        <SvgLeaderAnnotation
          pinX={252}
          pinY={100}
          kneeX={272}
          kneeY={120}
          shelfEndX={360}
          color="#EA580C"
          title="Optic Nerve"
          subtitle="(Action Potentials)"
          titleColor="#C2410C"
          onClick={() => inspect("Optic Nerve", "Transmits electrical nerve impulses to the visual cortex.")}
        />

        {/* 6. Real Inverted Image */}
        <SvgLeaderAnnotation
          pinX={230}
          pinY={102}
          kneeX={246}
          kneeY={118}
          shelfEndX={340}
          color="#DC2626"
          title="Real Inverted Image"
          subtitle="(Formed on Fovea)"
          titleColor="#991B1B"
          onClick={() => inspect("Real Image", "Inverted, real image focused on the retina.")}
        />
      </svg>

      <div className="w-full">
        <SchematicTooltipBadge label={hoverInfo?.label || null} detail={hoverInfo?.detail || null} defaultHint="Tap or hover anatomical parts to inspect biological functions" />
      </div>
    </div>
  );
};
