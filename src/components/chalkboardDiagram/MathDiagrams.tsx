import React from "react";

interface QuadraticDiagramProps {
  mathA: number;
  mathB: number;
  mathC: number;
}

export const QuadraticDiagram: React.FC<QuadraticDiagramProps> = ({ mathA, mathB, mathC }) => {
  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* x-axis */}
        <line x1="10" y1="100" x2="310" y2="100" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <polygon points="310,96 318,100 310,104" fill="rgba(255,255,255,0.4)" />
        {/* y-axis */}
        <line x1="160" y1="10" x2="160" y2="190" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
        <polygon points="156,15 160,7 164,15" fill="rgba(255,255,255,0.4)" />
        
        {/* Label strings */}
        <text x="300" y="115" fill="rgba(255,255,255,0.5)" className="font-mono text-[9px]">X</text>
        <text x="145" y="24" fill="rgba(255,255,255,0.5)" className="font-mono text-[9px]">Y</text>

        {/* Dynamic quadratic chalk curve */}
        {(() => {
          let pathD = "";
          const scaleX = 15;
          const scaleY = 10;
          for (let px = -10; px <= 10; px += 0.5) {
            const py = mathA * px * px + mathB * px + mathC;
            const svgX = 160 + px * scaleX;
            const svgY = 100 - py * scaleY;
            
            if (svgX >= 10 && svgX <= 310 && svgY >= 10 && svgY <= 190) {
              if (pathD === "") {
                pathD = `M ${svgX} ${svgY}`;
              } else {
                pathD += ` L ${svgX} ${svgY}`;
              }
            }
          }
          return (
            <path
              d={pathD}
              fill="none"
              stroke="#fde047"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })()}
        
        {/* Equation print */}
        <text x="20" y="35" fill="#fde047" className="font-mono text-[10px] chalk-font">
          y = {mathA.toFixed(1)}x² {mathB >= 0 ? `+ ${mathB.toFixed(1)}` : `- ${Math.abs(mathB).toFixed(1)}`}x {mathC >= 0 ? `+ ${mathC.toFixed(1)}` : `- ${Math.abs(mathC).toFixed(1)}`}
        </text>
      </g>
    </svg>
  );
};

interface TrigDiagramProps {
  angle: number;
}

export const TrigDiagram: React.FC<TrigDiagramProps> = ({ angle }) => {
  const startX = 60;
  const startY = 150;
  const baseLen = 180;
  const rad = (angle * Math.PI) / 180;
  const height = baseLen * Math.tan(rad);
  const endX = startX + baseLen;
  const actualHeight = Math.min(height, 120);
  const topY = startY - actualHeight;

  return (
    <svg className="w-full max-w-[320px] h-[200px]" viewBox="0 0 320 200">
      <g filter="url(#chalk-roughness)">
        {/* Base line */}
        <line x1={startX} y1={startY} x2={endX} y2={startY} stroke="rgba(255,255,255,0.8)" strokeWidth="2.5" />
        {/* Perpendicular line */}
        <line x1={endX} y1={startY} x2={endX} y2={topY} stroke="#f472b6" strokeWidth="2.5" />
        {/* Hypotenuse line */}
        <line x1={startX} y1={startY} x2={endX} y2={topY} stroke="#34d399" strokeWidth="3" />
        
        {/* Right-angle box indicator */}
        <path d={`M ${endX - 12} ${startY} L ${endX - 12} ${startY - 12} L ${endX} ${startY - 12}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
        
        {/* Theta sign arc */}
        <path d={`M ${startX + 30} ${startY} A 30 30 0 0 0 ${startX + 30 - Math.abs(15 * (1 - Math.cos(rad)))} ${startY - 15 * Math.sin(rad)}`} fill="none" stroke="#fde047" strokeWidth="2" />
        <text x={startX + 38} y={startY - 6} fill="#fde047" className="font-mono text-[10px]">θ = {angle}°</text>
        
        {/* Side notation chalk labels */}
        <text x={startX + baseLen/2 - 5} y={startY + 16} fill="rgba(255,255,255,0.6)" className="font-mono text-[9px] text-center">base (b)</text>
        <text x={endX + 8} y={startY - actualHeight/2 + 3} fill="#f472b6" className="font-mono text-[9px]">opp (h)</text>
        <text x={(startX + endX)/2 - 38} y={(startY + topY)/2 - 8} fill="#34d399" className="font-mono text-[9px]">hyp (c)</text>
        
        {/* Formula */}
        <text x="30" y="35" fill="rgba(255,255,255,0.8)" className="font-mono text-[10px] chalk-font">
          tan(θ) = opp / base = {Math.tan(rad).toFixed(3)}
        </text>
        <text x="30" y="52" fill="#34d399" className="font-mono text-[10px] chalk-font">
          c² = a² + b² = {(baseLen * baseLen + actualHeight * actualHeight).toFixed(0)} (pixels)
        </text>
      </g>
    </svg>
  );
};
