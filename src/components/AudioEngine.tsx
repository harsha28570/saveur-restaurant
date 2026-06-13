"use client";

import { useEffect, useRef, useState, useCallback } from "react";

export function useAudioEngine() {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const noiseSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const chordTimerRef = useRef<NodeJS.Timeout | null>(null);

  const initCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    return audioCtxRef.current;
  }, []);

  const playClick = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = initCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.05);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {}
  }, [audioEnabled, initCtx]);

  const playSwoosh = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = initCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(160, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.6);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch {}
  }, [audioEnabled, initCtx]);

  const playPop = useCallback(() => {
    if (!audioEnabled) return;
    const ctx = initCtx();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.11);
    } catch {}
  }, [audioEnabled, initCtx]);

  const startAmbient = useCallback(() => {
    const ctx = initCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    try {
      // Pink noise
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.012;
        b6 = white * 0.115926;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(650, ctx.currentTime);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 3);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();
      noiseSourceRef.current = noise;
      ambientGainRef.current = gain;

      // Play soft jazz chords
      const playChords = () => {
        if (!audioCtxRef.current) return;
        const chords = [
          [261.63, 329.63, 392.00, 493.88], // C maj7
          [220.00, 261.63, 329.63, 392.00], // A min7
          [174.61, 220.00, 261.63, 329.63], // F maj7
          [196.00, 246.94, 293.66, 349.23], // G 7
        ];
        const chosen = chords[Math.floor(Math.random() * chords.length)];
        chosen.forEach((freq, idx) => {
          if (!audioCtxRef.current) return;
          const osc = audioCtxRef.current.createOscillator();
          const chordGain = audioCtxRef.current.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime);

          const startTime = audioCtxRef.current.currentTime + idx * 0.15;
          chordGain.gain.setValueAtTime(0, startTime);
          chordGain.gain.linearRampToValueAtTime(0.02, startTime + 0.3);
          chordGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 4.5);

          osc.connect(chordGain);
          chordGain.connect(audioCtxRef.current.destination);

          osc.start(startTime);
          osc.stop(startTime + 4.6);
        });

        chordTimerRef.current = setTimeout(playChords, 7500);
      };

      playChords();
    } catch {}
  }, [initCtx]);

  const stopAmbient = useCallback(() => {
    if (ambientGainRef.current && audioCtxRef.current) {
      try {
        ambientGainRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 1);
        setTimeout(() => {
          if (noiseSourceRef.current) noiseSourceRef.current.stop();
          if (chordTimerRef.current) clearTimeout(chordTimerRef.current);
        }, 1000);
      } catch {}
    }
  }, []);

  const toggleAudio = useCallback(() => {
    const nextState = !audioEnabled;
    setAudioEnabled(nextState);
    if (nextState) {
      startAmbient();
      playClick();
    } else {
      stopAmbient();
    }
  }, [audioEnabled, playClick, startAmbient, stopAmbient]);

  useEffect(() => {
    return () => {
      stopAmbient();
    };
  }, [stopAmbient]);

  return { audioEnabled, toggleAudio, playClick, playSwoosh, playPop };
}
