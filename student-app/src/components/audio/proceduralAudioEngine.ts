/**
 * Procedural Web Audio API sound generator for AmbientFocusAudio.
 * Generates offline synthetic soundscapes (no audio files needed).
 */

export function playCalmPianoNote(
  ctx: AudioContext,
  dest: AudioNode,
  freq: number,
  duration: number = 3.5,
  activeOscs: OscillatorNode[]
) {
  try {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc2.type = "triangle";

    osc1.frequency.setValueAtTime(freq, ctx.currentTime);
    osc2.frequency.setValueAtTime(freq * 1.002, ctx.currentTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(250, ctx.currentTime + duration);

    noteGain.gain.setValueAtTime(0, ctx.currentTime);
    noteGain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 0.1);
    noteGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(dest);

    osc1.start();
    osc2.start();

    activeOscs.push(osc1, osc2);

    setTimeout(() => {
      try {
        osc1.stop();
        osc2.stop();
        osc1.disconnect();
        osc2.disconnect();
      } catch (e) {}
    }, duration * 1000 + 100);
  } catch (e) {}
}

export function playLofiChord(
  ctx: AudioContext,
  dest: AudioNode,
  notes: number[],
  duration: number = 4.0,
  activeOscs: OscillatorNode[]
) {
  try {
    const chordOscs: OscillatorNode[] = [];
    const chordGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(750, ctx.currentTime);

    chordGain.gain.setValueAtTime(0, ctx.currentTime);
    chordGain.gain.linearRampToValueAtTime(0.30, ctx.currentTime + 0.3);
    chordGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.connect(filter);
      osc.start();
      chordOscs.push(osc);
      activeOscs.push(osc);
    });

    filter.connect(chordGain);
    chordGain.connect(dest);

    setTimeout(() => {
      chordOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch (e) {}
      });
    }, duration * 1000 + 100);
  } catch (e) {}
}

export function createLofiCrackle(
  ctx: AudioContext,
  dest: AudioNode
): { source: AudioBufferSourceNode; gain: GainNode } | null {
  try {
    const bufferSize = ctx.sampleRate * 2.5;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      if (Math.random() < 0.0002) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
      } else {
        data[i] = (Math.random() * 2 - 1) * 0.005;
      }
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1200;
    filter.Q.value = 1.0;

    const crackleGain = ctx.createGain();
    crackleGain.gain.setValueAtTime(0.20, ctx.currentTime);

    source.connect(filter);
    filter.connect(crackleGain);
    crackleGain.connect(dest);
    source.start();

    return { source, gain: crackleGain };
  } catch (e) {
    return null;
  }
}

export function createNatureBreeze(
  ctx: AudioContext,
  dest: AudioNode
): {
  source: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  lfo: OscillatorNode;
} | null {
  try {
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 450;
    filter.Q.value = 1.0;

    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.06, ctx.currentTime);

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(220, ctx.currentTime);

    const breezeGain = ctx.createGain();
    breezeGain.gain.setValueAtTime(0.45, ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    source.connect(filter);
    filter.connect(breezeGain);
    breezeGain.connect(dest);

    lfo.start();
    source.start();

    return { source, filter, lfo };
  } catch (e) {
    return null;
  }
}
