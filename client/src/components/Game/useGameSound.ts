"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type SoundName = "good" | "golden" | "bad" | "tick" | "end";

const storageKey = "pizzeria-fejza-game-muted";

// [frequency in Hz, start in seconds, length in seconds]
const sounds: Record<SoundName, [number, number, number][]> = {
  good: [[660, 0, 0.09]],
  golden: [
    [660, 0, 0.08],
    [880, 0.07, 0.08],
    [1175, 0.14, 0.14],
  ],
  bad: [
    [180, 0, 0.12],
    [130, 0.1, 0.16],
  ],
  tick: [[440, 0, 0.08]],
  end: [
    [523, 0, 0.12],
    [659, 0.12, 0.12],
    [784, 0.24, 0.25],
  ],
};

export const useGameSound = () => {
  const [isMuted, setIsMuted] = useState(false);
  const mutedRef = useRef(false);
  const contextRef = useRef<AudioContext | null>(null);

  const applyMuted = (muted: boolean) => {
    mutedRef.current = muted;
    setIsMuted(muted);
  };

  useEffect(() => {
    try {
      applyMuted(window.localStorage.getItem(storageKey) === "1");
    } catch {
      // Storage can be blocked in private mode. Sound just stays on.
    }

    return () => {
      contextRef.current?.close().catch(() => undefined);
      contextRef.current = null;
    };
  }, []);

  // Browsers only allow audio that was unlocked by a tap.
  const unlock = useCallback(() => {
    try {
      contextRef.current ??= new AudioContext();
      contextRef.current.resume().catch(() => undefined);
    } catch {
      contextRef.current = null;
    }
  }, []);

  const play = useCallback((name: SoundName) => {
    const context = contextRef.current;

    if (mutedRef.current || !context || context.state !== "running") {
      return;
    }

    for (const [frequency, start, length] of sounds[name]) {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const startsAt = context.currentTime + start;

      oscillator.type = name === "bad" ? "sawtooth" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.12, startsAt);
      gain.gain.exponentialRampToValueAtTime(0.001, startsAt + length);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(startsAt);
      oscillator.stop(startsAt + length);
    }
  }, []);

  const toggleMuted = () => {
    const muted = !mutedRef.current;
    applyMuted(muted);

    try {
      window.localStorage.setItem(storageKey, muted ? "1" : "0");
    } catch {
      // Ignore blocked storage.
    }
  };

  return { isMuted, toggleMuted, unlock, play };
};
