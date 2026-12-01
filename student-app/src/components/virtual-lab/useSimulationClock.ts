import { useState, useEffect, useRef } from "react";

export function useSimulationClock(isLive: boolean) {
  const [simTime, setSimTime] = useState(0);
  const [realFps, setRealFps] = useState(60);
  const animFrameRef = useRef<number | null>(null);
  const fpsFrameCount = useRef(0);
  const fpsLastTime = useRef(performance.now());
  const lastTickTime = useRef(performance.now());

  const handleStepForward = () => {
    setSimTime((prev) => prev + 0.05);
  };

  useEffect(() => {
    const loop = (now: number) => {
      if (isLive) {
        const dt = Math.min((now - lastTickTime.current) / 1000, 0.1);
        lastTickTime.current = now;
        setSimTime((prev) => prev + dt);
      } else {
        lastTickTime.current = now;
      }

      fpsFrameCount.current += 1;
      if (now - fpsLastTime.current >= 500) {
        const measured = Math.round(
          (fpsFrameCount.current * 1000) / (now - fpsLastTime.current)
        );
        setRealFps(Math.min(60, Math.max(30, measured)));
        fpsFrameCount.current = 0;
        fpsLastTime.current = now;
      }

      animFrameRef.current = requestAnimationFrame(loop);
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isLive]);

  return { simTime, realFps, handleStepForward };
}

export default useSimulationClock;
