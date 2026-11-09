import React from "react";

interface PhysicsRampDiagramProps {
  angle: number;
}

export const PhysicsRampDiagram: React.FC<PhysicsRampDiagramProps> = ({ angle }) => {
  const rad = (angle * Math.PI) / 180;
  const startX = 30;
  const startY = 160;
  const length = 260;
  const endX = startX + length * Math.cos(rad);
  const endY = startY - length * Math.sin(rad);

  const blockDist = length * 0.55;
  const bx = startX + blockDist * Math.cos(rad);
  const by = startY - blockDist * Math.sin(rad);

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Incline line (Ramp surface) */}
        <line x1={startX} y1={startY} x2={endX} y2={endY} stroke="rgba(255,255,255,0.8)" strokeWidth="3" />
        {/* Ground line */}
        <line x1={startX} y1={startY} x2={endX} y2={startY} stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" strokeDasharray="4,4" />
        {/* Vert base support */}
        <line x1={endX} y1={startY} x2={endX} y2={endY} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        {/* Ramp theta angle arc */}
        <path d={`M ${startX + 40} ${startY} A 40 40 0 0 0 ${startX + 40 - Math.abs(10 * (1 - Math.cos(rad)))} ${startY - 20 * Math.sin(rad)}`} fill="none" stroke="#fde047" strokeWidth="1.5" />
        <text x={startX + 45} y={startY - 5} fill="#fde047" className="font-mono text-[9px]">θ = {angle}°</text>

        {/* Box on ramp rotated by -angle */}
        <g transform={`translate(${bx}, ${by}) rotate(${-angle})`}>
          {/* Sliding block mass m */}
          <rect x="-20" y="-24" width="40" height="24" fill="none" stroke="#60a5fa" strokeWidth="2.5" />
          <text x="-5" y="-10" fill="#60a5fa" className="font-mono text-[9px] font-bold">m</text>

          {/* Gravity Vector: Always pointing Downward */}
          <g transform={`rotate(${angle})`}>
            <line x1="0" y1="-12" x2="0" y2="48" stroke="#f43f5e" strokeWidth="2.5" />
            <polygon points="-4,40 0,48 4,40" fill="#f43f5e" />
            <text x="6" y="44" fill="#f43f5e" className="font-mono text-[9px] font-bold">Fg = mg</text>
          </g>

          {/* Normal force FN */}
          <line x1="0" y1="-12" x2="0" y2="-62" stroke="#34d399" strokeWidth="2.5" />
          <polygon points="-4,-54 0,-62 4,-54" fill="#34d399" />
          <text x="6" y="-54" fill="#34d399" className="font-mono text-[9px] font-bold">FN = mg•cosθ</text>

          {/* Tension / Static Friction Ff */}
          <line x1="-15" y1="-12" x2="-65" y2="-12" stroke="#fde047" strokeWidth="2" strokeDasharray="2,2" />
          <polygon points="-58,-15 -65,-12 -58,-9" fill="#fde047" />
          <text x="-65" y="-20" fill="#fde047" className="font-mono text-[9px] font-bold">Ff (friction)</text>
        </g>
      </g>
    </svg>
  );
};

interface PhysicsWaveDiagramProps {
  waveAmpli: number;
  waveFreq: number;
  waveTime: number;
}

export const PhysicsWaveDiagram: React.FC<PhysicsWaveDiagramProps> = ({
  waveAmpli,
  waveFreq,
  waveTime,
}) => {
  let d = "";
  const width = 300;
  const pointsCount = 100;
  for (let i = 0; i <= pointsCount; i++) {
    const x = 10 + (i / pointsCount) * width;
    const phase = (i / pointsCount) * Math.PI * 2 * waveFreq;
    const y = 100 - Math.sin(phase - waveTime) * waveAmpli;
    
    if (i === 0) {
      d = `M ${x} ${y}`;
    } else {
      d += ` L ${x} ${y}`;
    }
  }

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Baseline center line */}
        <line x1="10" y1="100" x2="310" y2="100" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeDasharray="4,4" />
        
        <path
          d={d}
          fill="none"
          stroke="#fde047"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Labels */}
        <text x="20" y="30" fill="rgba(255,255,255,0.7)" className="font-mono text-[9px]">
          Amp: {waveAmpli}px • Freq: {waveFreq}Hz
        </text>
        <text x="20" y="45" fill="#fde047" className="font-mono text-[9px] chalk-font">
          Wave Equation: y(x,t) = A sin(kx - ωt)
        </text>
      </g>
    </svg>
  );
};
