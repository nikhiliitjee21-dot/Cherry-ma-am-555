import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import katex from "katex";
import { PlotPoint, CurrentMetrics, EquationsHtml } from "./types";

export function useGraphAnimation() {
  const [progress, setProgress] = useState(0); // 0 to 1
  const animatingRef = useRef(true);

  // Animate the scanner point back and forth or continuously along the curve
  useEffect(() => {
    let lastTime = performance.now();
    let direction = 1;
    let currentProgress = 0;

    const animate = (time: number) => {
      if (!animatingRef.current) return;
      
      const delta = (time - lastTime) / 1000; // in seconds
      lastTime = time;

      // Complete one sweep in 4 seconds
      currentProgress += direction * (delta / 4);

      if (currentProgress >= 1) {
        currentProgress = 1;
        direction = -1; // reverse directions
      } else if (currentProgress <= 0) {
        currentProgress = 0;
        direction = 1;
      }

      setProgress(currentProgress);
      requestAnimationFrame(animate);
    };

    const handle = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(handle);
    };
  }, []);

  // Generate mathematical curve points
  // f(x) = sin(x) * e^(-0.35 * x)
  const plotData = useMemo<PlotPoint[]>(() => {
    const points: PlotPoint[] = [];
    const steps = 100;
    // We plot from x = 0 to 3.5 (slightly past pi ≈ 3.14159)
    const xMax = 3.5;
    
    for (let i = 0; i <= steps; i++) {
      const xVal = (i / steps) * xMax;
      const yVal = Math.sin(xVal) * Math.exp(-0.35 * xVal);
      
      // Map to SVG coordinates (Width: 480, Height: 180)
      // Origin at (40, 150)
      const svgX = 40 + (xVal / xMax) * 400;
      const svgY = 150 - yVal * 190; // scale y-value up to fit nicely
      
      points.push({ x: xVal, y: yVal, svgX, svgY });
    }
    return points;
  }, []);

  // Curve path string for drawing
  const pathD = useMemo(() => {
    if (plotData.length === 0) return "";
    return `M ${plotData.map(p => `${p.svgX.toFixed(1)},${p.svgY.toFixed(1)}`).join(" L ")}`;
  }, [plotData]);

  // Area under curve path string (shaded integral from 0 to pi)
  const integralAreaD = useMemo(() => {
    if (plotData.length === 0) return "";
    
    // Filter points between x = 0 and x = pi (≈ 3.14159)
    const integralPoints = plotData.filter(p => p.x <= Math.PI);
    if (integralPoints.length === 0) return "";

    const firstPt = integralPoints[0];
    const lastPt = integralPoints[integralPoints.length - 1];

    const startX = firstPt.svgX.toFixed(1);
    const startY = "150.0"; // baseline Y
    const endX = lastPt.svgX.toFixed(1);
    const endY = "150.0"; // baseline Y

    const curvePointsStr = integralPoints
      .map(p => `L ${p.svgX.toFixed(1)},${p.svgY.toFixed(1)}`)
      .join(" ");

    return `M ${startX},${startY} ${curvePointsStr} L ${endX},${endY} Z`;
  }, [plotData]);

  // Current active animated state parameters
  const currentMetrics = useMemo<CurrentMetrics>(() => {
    const xMax = 3.5;
    const currentX = progress * Math.PI; // animate from 0 to pi
    const currentY = Math.sin(currentX) * Math.exp(-0.35 * currentX);
    
    // Map to SVG coordinates
    const svgX = 40 + (currentX / xMax) * 400;
    const svgY = 150 - currentY * 190;

    // Approximate the integral value from 0 to currentX (simulated integration)
    // Integral of e^(-ax) sin(x) dx is e^(-ax) * (-a sin x - cos x) / (1 + a^2)
    // We can calculate the definite integral value exactly
    const a = 0.35;
    const evaluateAntiderivative = (val: number) => {
      const num = Math.exp(-a * val) * (-a * Math.sin(val) - Math.cos(val));
      const den = 1 + a * a;
      return num / den;
    };
    const integralVal = evaluateAntiderivative(currentX) - evaluateAntiderivative(0);

    return {
      x: currentX,
      y: currentY,
      svgX,
      svgY,
      integral: integralVal,
    };
  }, [progress]);

  // Compile math equation with KaTeX
  const equationsHtml = useMemo<EquationsHtml>(() => {
    try {
      const eqMain = katex.renderToString(
        "f(x) = \\sin(x) \\cdot e^{-0.35x}",
        { displayMode: false, throwOnError: false }
      );
      const eqIntegral = katex.renderToString(
        "A(x) = \\int_{0}^{x} \\sin(t) e^{-0.35t} \\, dt",
        { displayMode: false, throwOnError: false }
      );
      const eqLimits = katex.renderToString(
        "x \\in [0, \\pi]",
        { displayMode: false, throwOnError: false }
      );
      return { eqMain, eqIntegral, eqLimits };
    } catch {
      return {
        eqMain: "f(x) = \\sin(x) \\cdot e^{-0.35x}",
        eqIntegral: "A(x) = \\int_{0}^{x} \\sin(t) e^{-0.35t} \\, dt",
        eqLimits: "x \\in [0, \\pi]",
      };
    }
  }, []);

  const togglePlayPause = useCallback(() => {
    animatingRef.current = !animatingRef.current;
    if (animatingRef.current) {
      // trigger reactivation frame loop
      const animate = () => {
        if (!animatingRef.current) return;
        setProgress(p => {
          let next = p + 0.003;
          if (next > 1) next = 0;
          return next;
        });
        requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, []);

  return {
    isAnimating: animatingRef.current,
    pathD,
    integralAreaD,
    currentMetrics,
    equationsHtml,
    togglePlayPause,
  };
}
