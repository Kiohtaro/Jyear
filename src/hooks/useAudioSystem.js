import { useCallback, useEffect, useRef, useState } from "react";

// Default volume for music and sound effects (0 = muted, 1 = 100% max)
export const DEFAULT_VOLUME = 0.25;

const clampVolume = (value) => Math.max(0, Math.min(1, Number(value) || 0));

export function useAudioSystem() {
  const audioRef = useRef(null);
  const contextRef = useRef(null);
  const fallbackTimerRef = useRef(null);
  const [musicOn, setMusicOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [usingFallback, setUsingFallback] = useState(false);

  const setVolume = useCallback((nextValue) => {
    const clamped = clampVolume(nextValue);
    setVolumeState(clamped);
    if (audioRef.current) audioRef.current.volume = clamped;
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const getContext = useCallback(() => {
    if (!contextRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) contextRef.current = new AudioContext();
    }
    if (contextRef.current?.state === "suspended") contextRef.current.resume();
    return contextRef.current;
  }, []);

  const playTone = useCallback(
    (notes, duration = 0.22, baseVolume = 0.04) => {
      if (!soundOn || volume <= 0) return;
      const context = getContext();
      if (!context) return;
      const scaledVolume = Math.max(0.0002, baseVolume * (volume / DEFAULT_VOLUME));
      const now = context.currentTime;
      notes.forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + index * 0.06);
        gain.gain.exponentialRampToValueAtTime(scaledVolume, now + index * 0.06 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.06 + duration);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(now + index * 0.06);
        oscillator.stop(now + index * 0.06 + duration + 0.05);
      });
    },
    [getContext, soundOn, volume],
  );

  const playPage = useCallback(() => {
    playTone([220, 330, 440], 0.12, 0.025);
  }, [playTone]);

  const playSticker = useCallback(() => {
    playTone([660, 880], 0.13, 0.035);
  }, [playTone]);

  const playOpen = useCallback(() => {
    playTone([392, 523, 659, 784], 0.28, 0.045);
  }, [playTone]);

  const stopFallback = useCallback(() => {
    if (fallbackTimerRef.current) {
      window.clearInterval(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  const startFallback = useCallback(() => {
    stopFallback();
    const chime = () => playTone([261.63, 329.63, 392, 523.25], 0.7, 0.018);
    chime();
    fallbackTimerRef.current = window.setInterval(chime, 4200);
  }, [playTone, stopFallback]);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || !musicOn) return;
    audio.volume = volume;
    try {
      await audio.play();
      stopFallback();
      setUsingFallback(false);
    } catch {
      setUsingFallback(true);
      startFallback();
    }
  }, [musicOn, startFallback, stopFallback, volume]);

  const toggleMusic = useCallback(() => {
    setMusicOn((current) => {
      const next = !current;
      const audio = audioRef.current;
      if (audio && !usingFallback) {
        if (next) {
          audio.volume = volume;
          audio.play().catch(() => {
            setUsingFallback(true);
            startFallback();
          });
        } else {
          audio.pause();
        }
      } else if (usingFallback) {
        if (next) startFallback();
        else stopFallback();
      }
      return next;
    });
  }, [startFallback, stopFallback, usingFallback, volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const handleError = () => setUsingFallback(true);
    audio.addEventListener("error", handleError);
    return () => audio.removeEventListener("error", handleError);
  }, []);

  useEffect(() => () => stopFallback(), [stopFallback]);

  return {
    audioRef,
    musicOn,
    soundOn,
    volume,
    setVolume,
    usingFallback,
    startMusic,
    toggleMusic,
    toggleSound: () => setSoundOn((value) => !value),
    playPage,
    playSticker,
    playOpen,
  };
}
