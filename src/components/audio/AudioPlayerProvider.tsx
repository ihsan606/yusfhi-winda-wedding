"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

type AudioPlayerContextValue = {
  isPlaying: boolean;
  isMuted: boolean;
  hasSong: boolean;
  start: () => void;
  toggleMute: () => void;
};

const noop = () => {};

const AudioPlayerContext = createContext<AudioPlayerContextValue>({
  isPlaying: false,
  isMuted: false,
  hasSong: false,
  start: noop,
  toggleMute: noop,
});

const DEFAULT_VOLUME = 0.5;

type AudioPlayerProviderProps = Readonly<{
  audioFile: string | null;
  children: ReactNode;
}>;

export function AudioPlayerProvider({ audioFile, children }: AudioPlayerProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const wantsPlayingRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isPlaying) return;

    audio.volume = DEFAULT_VOLUME;
    audio.muted = false;
    setIsMuted(false);
    setIsPlaying(true);
    wantsPlayingRef.current = true;

    const result = audio.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => {
        wantsPlayingRef.current = false;
        setIsPlaying(false);
      });
    }
  }, [isPlaying]);

  const handleUnexpectedPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !wantsPlayingRef.current || audio.ended) return;

    const result = audio.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => {});
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (!isPlaying) {
      start();
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  }, [isPlaying, start]);

  return (
    <AudioPlayerContext.Provider value={{ isPlaying, isMuted, hasSong: audioFile !== null, start, toggleMute }}>
      {children}
      {audioFile ? (
        <audio
          ref={audioRef}
          hidden
          loop
          preload="none"
          onError={() => {
            wantsPlayingRef.current = false;
            setIsPlaying(false);
          }}
          onPause={handleUnexpectedPause}
        >
          <source src={audioFile} type="audio/mpeg" />
        </audio>
      ) : null}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  return useContext(AudioPlayerContext);
}
