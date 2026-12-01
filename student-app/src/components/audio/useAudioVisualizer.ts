import { useEffect, useRef, RefObject } from "react";
import { SoundtrackType } from "./types";

export function useAudioVisualizer(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  accentColor: string,
  isPlaying: boolean,
  focusWaveActive: boolean,
  soundtrack: SoundtrackType
) {
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let phase = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.beginPath();
      ctx.strokeStyle = accentColor || "#c4f500";
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.8;

      const activeState = isPlaying && (focusWaveActive || soundtrack !== "none");
      const currentAmplitude = activeState ? (focusWaveActive ? 12 : 6) : 2;
      const frequency = focusWaveActive ? 0.08 : 0.04;
      const speed = focusWaveActive ? 0.06 : 0.02;

      phase += speed;

      for (let x = 0; x < width; x++) {
        const envelope = Math.sin((x / width) * Math.PI);
        const y = centerY + Math.sin(x * frequency - phase) * currentAmplitude * envelope;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }

      ctx.stroke();
      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isPlaying, focusWaveActive, soundtrack, accentColor, canvasRef]);
}
