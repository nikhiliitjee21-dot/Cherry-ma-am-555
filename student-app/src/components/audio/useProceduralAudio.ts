import { useEffect, useRef, useState, RefObject } from "react";
import { SoundtrackType, PIANO_NOTES, LOFI_PROGRESSIONS } from "./types";
import {
  playCalmPianoNote,
  playLofiChord,
  createLofiCrackle,
  createNatureBreeze,
} from "./proceduralAudioEngine";
import { useAudioVisualizer } from "./useAudioVisualizer";

export function useProceduralAudio(
  accentColor: string,
  canvasRef: RefObject<HTMLCanvasElement | null>
) {
  const [soundtrack, setSoundtrack] = useState<SoundtrackType>("none");
  const [focusWaveActive, setFocusWaveActive] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.7);
  const [waveVolume, setWaveVolume] = useState(0.6);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const waveGainRef = useRef<GainNode | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const focusOscRef = useRef<OscillatorNode | null>(null);

  const pianoTimerRef = useRef<any>(null);
  const pianoOscsRef = useRef<OscillatorNode[]>([]);

  const lofiTimerRef = useRef<any>(null);
  const lofiOscsRef = useRef<OscillatorNode[]>([]);
  const lofiCrackleSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const lofiCrackleGainRef = useRef<GainNode | null>(null);

  const natureSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const natureFilterRef = useRef<BiquadFilterNode | null>(null);
  const natureLfoRef = useRef<OscillatorNode | null>(null);

  useAudioVisualizer(canvasRef, accentColor, isPlaying, focusWaveActive, soundtrack);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.setValueAtTime(1.0, ctx.currentTime);
      master.connect(ctx.destination);
      masterGainRef.current = master;

      const wGain = ctx.createGain();
      wGain.gain.setValueAtTime(0, ctx.currentTime);
      wGain.connect(master);
      waveGainRef.current = wGain;

      const mGain = ctx.createGain();
      mGain.gain.setValueAtTime(0, ctx.currentTime);
      mGain.connect(master);
      musicGainRef.current = mGain;
    } catch (e) {
      console.error("Failed to initialize Web Audio API:", e);
    }
  };

  const resumeContext = async () => {
    initAudio();
    const ctx = audioCtxRef.current;
    if (ctx && ctx.state === "suspended") {
      await ctx.resume();
    }
  };

  const togglePlay = async () => {
    await resumeContext();
    setIsPlaying((prev) => !prev);
  };

  useEffect(() => {
    if (waveGainRef.current && audioCtxRef.current) {
      const targetGain = focusWaveActive && isPlaying ? waveVolume * 0.5 : 0;
      waveGainRef.current.gain.setTargetAtTime(targetGain, audioCtxRef.current.currentTime, 0.1);
    }
  }, [waveVolume, focusWaveActive, isPlaying]);

  useEffect(() => {
    if (musicGainRef.current && audioCtxRef.current) {
      const targetGain = soundtrack !== "none" && isPlaying ? musicVolume * 1.0 : 0;
      musicGainRef.current.gain.setTargetAtTime(targetGain, audioCtxRef.current.currentTime, 0.15);
    }
  }, [musicVolume, soundtrack, isPlaying]);

  useEffect(() => {
    if (!audioCtxRef.current || !waveGainRef.current) return;
    const ctx = audioCtxRef.current;

    if (focusWaveActive && isPlaying) {
      if (!focusOscRef.current) {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(40, ctx.currentTime);
        osc.connect(waveGainRef.current);
        osc.start();
        focusOscRef.current = osc;
      }
    } else {
      if (focusOscRef.current) {
        try {
          focusOscRef.current.stop();
          focusOscRef.current.disconnect();
        } catch (e) {}
        focusOscRef.current = null;
      }
    }
  }, [focusWaveActive, isPlaying]);

  const clearPianoNodes = () => {
    if (pianoTimerRef.current) {
      clearInterval(pianoTimerRef.current);
      pianoTimerRef.current = null;
    }
    pianoOscsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {}
    });
    pianoOscsRef.current = [];
  };

  const clearLofiNodes = () => {
    if (lofiTimerRef.current) {
      clearInterval(lofiTimerRef.current);
      lofiTimerRef.current = null;
    }
    lofiOscsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch (e) {}
    });
    lofiOscsRef.current = [];

    if (lofiCrackleSourceRef.current) {
      try {
        lofiCrackleSourceRef.current.stop();
        lofiCrackleSourceRef.current.disconnect();
      } catch (e) {}
      lofiCrackleSourceRef.current = null;
    }
    if (lofiCrackleGainRef.current) {
      lofiCrackleGainRef.current.disconnect();
      lofiCrackleGainRef.current = null;
    }
  };

  const clearNatureNodes = () => {
    if (natureSourceRef.current) {
      try {
        natureSourceRef.current.stop();
        natureSourceRef.current.disconnect();
      } catch (e) {}
      natureSourceRef.current = null;
    }
    if (natureLfoRef.current) {
      try {
        natureLfoRef.current.stop();
        natureLfoRef.current.disconnect();
      } catch (e) {}
      natureLfoRef.current = null;
    }
    if (natureFilterRef.current) {
      natureFilterRef.current.disconnect();
      natureFilterRef.current = null;
    }
  };

  useEffect(() => {
    if (!audioCtxRef.current || !isPlaying) {
      clearPianoNodes();
      clearLofiNodes();
      clearNatureNodes();
      return;
    }

    const ctx = audioCtxRef.current;

    if (soundtrack === "piano") {
      clearLofiNodes();
      clearNatureNodes();

      const triggerPianoInterval = () => {
        const noteCount = Math.random() > 0.6 ? 2 : 1;
        for (let i = 0; i < noteCount; i++) {
          const randomNote = PIANO_NOTES[Math.floor(Math.random() * PIANO_NOTES.length)];
          const delay = i * (200 + Math.random() * 300);
          setTimeout(() => {
            if (isPlaying && soundtrack === "piano" && musicGainRef.current) {
              playCalmPianoNote(
                ctx,
                musicGainRef.current,
                randomNote,
                4.0 + Math.random() * 2,
                pianoOscsRef.current
              );
            }
          }, delay);
        }
      };

      triggerPianoInterval();
      pianoTimerRef.current = setInterval(triggerPianoInterval, 4000);
    } else if (soundtrack === "lofi") {
      clearPianoNodes();
      clearNatureNodes();

      if (musicGainRef.current) {
        const crackle = createLofiCrackle(ctx, musicGainRef.current);
        if (crackle) {
          lofiCrackleSourceRef.current = crackle.source;
          lofiCrackleGainRef.current = crackle.gain;
        }
      }

      let chordIndex = 0;
      const triggerLofiProgression = () => {
        const chord = LOFI_PROGRESSIONS[chordIndex];
        if (musicGainRef.current) {
          playLofiChord(ctx, musicGainRef.current, chord, 4.5, lofiOscsRef.current);
        }
        chordIndex = (chordIndex + 1) % LOFI_PROGRESSIONS.length;
      };

      triggerLofiProgression();
      lofiTimerRef.current = setInterval(triggerLofiProgression, 5000);
    } else if (soundtrack === "nature") {
      clearPianoNodes();
      clearLofiNodes();

      if (musicGainRef.current) {
        const breeze = createNatureBreeze(ctx, musicGainRef.current);
        if (breeze) {
          natureSourceRef.current = breeze.source;
          natureFilterRef.current = breeze.filter;
          natureLfoRef.current = breeze.lfo;
        }
      }
    } else {
      clearPianoNodes();
      clearLofiNodes();
      clearNatureNodes();
    }

    return () => {
      clearPianoNodes();
      clearLofiNodes();
      clearNatureNodes();
    };
  }, [soundtrack, isPlaying]);

  useEffect(() => {
    return () => {
      clearPianoNodes();
      clearLofiNodes();
      clearNatureNodes();
      if (focusOscRef.current) {
        try {
          focusOscRef.current.stop();
        } catch (e) {}
      }
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (e) {}
      }
    };
  }, []);

  return {
    soundtrack,
    setSoundtrack,
    focusWaveActive,
    setFocusWaveActive,
    musicVolume,
    setMusicVolume,
    waveVolume,
    setWaveVolume,
    isPlaying,
    setIsPlaying,
    resumeContext,
    togglePlay,
  };
}
