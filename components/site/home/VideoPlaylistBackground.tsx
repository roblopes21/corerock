"use client";

import { cn } from "@/lib/utils";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type VideoPlaylistBackgroundProps = {
  /** URLs dos vídeos na ordem de reprodução (ex.: `/videos/a.mp4`). */
  sources: readonly string[];
  className?: string;
  /** Poster opcional enquanto o primeiro frame carrega. */
  poster?: string;
  /** Duração do crossfade entre clipes (ms). */
  crossfadeMs?: number;
};

/**
 * Playlist real de vídeo em tela cheia: dois elementos `<video>` em double-buffer
 * com crossfade para reduzir flash preto ao trocar de arquivo.
 *
 * Não use múltiplos `<source>` no mesmo `<video>` como “playlist” — isso é fallback de codec.
 */
export function VideoPlaylistBackground({
  sources,
  className,
  poster,
  crossfadeMs = 720,
}: VideoPlaylistBackgroundProps) {
  const list = useMemo(
    () => sources.map((s) => s.trim()).filter(Boolean),
    [sources],
  );
  const n = list.length;

  const v0 = useRef<HTMLVideoElement | null>(null);
  const v1 = useRef<HTMLVideoElement | null>(null);
  const currentRef = useRef(0);
  const busyRef = useRef(false);
  const visibleRef = useRef<0 | 1>(0);

  /** Qual vídeo está visualmente em primeiro plano (opacidade 1). */
  const [visible, setVisible] = useState<0 | 1>(0);

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  const safePlay = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return Promise.resolve();
    return el.play().catch(() => undefined);
  }, []);

  const assignPreload = useCallback(
    (slot: 0 | 1, playlistIndex: number) => {
      const el = slot === 0 ? v0.current : v1.current;
      if (!el || n === 0) return;
      const url = list[playlistIndex % n];
      if (el.dataset.src === url) return;
      el.dataset.src = url;
      el.src = url;
      el.load();
      el.pause();
      el.currentTime = 0;
    },
    [list, n],
  );

  useEffect(() => {
    if (n === 0) return;
    currentRef.current = 0;
    busyRef.current = false;
    setVisible(0);
    visibleRef.current = 0;

    const a = v0.current;
    if (!a) return;

    if (n === 1) {
      const b = v1.current;
      if (b) {
        b.removeAttribute("src");
        b.load();
      }
      a.dataset.src = list[0];
      a.src = list[0];
      a.load();
      void safePlay(a);
      return () => {
        a.pause();
      };
    }

    const b = v1.current;
    if (!b) return;

    a.dataset.src = list[0];
    a.src = list[0];
    a.load();
    b.dataset.src = list[1];
    b.src = list[1];
    b.load();
    b.pause();
    b.currentTime = 0;

    void safePlay(a);

    return () => {
      a.pause();
      b.pause();
    };
  }, [list, n, safePlay]);

  const handleEnded = useCallback(
    (fromSlot: 0 | 1) => {
      if (n <= 1 || busyRef.current) return;
      if (fromSlot !== visibleRef.current) return;

      busyRef.current = true;
      const cur = currentRef.current;
      const nextIndex = (cur + 1) % n;
      const showSlot: 0 | 1 = (1 - fromSlot) as 0 | 1;
      const elShow = showSlot === 0 ? v0.current : v1.current;
      const elHide = fromSlot === 0 ? v0.current : v1.current;
      if (!elShow || !elHide) {
        busyRef.current = false;
        return;
      }

      const expected = list[nextIndex];
      if (elShow.dataset.src !== expected) {
        elShow.dataset.src = expected;
        elShow.src = expected;
        elShow.load();
      }
      elShow.currentTime = 0;

      const runFade = () => {
        currentRef.current = nextIndex;
        visibleRef.current = showSlot;
        setVisible(showSlot);
        elHide.pause();
        window.setTimeout(() => {
          assignPreload(fromSlot, (nextIndex + 1) % n);
          busyRef.current = false;
        }, crossfadeMs + 50);
      };

      void elShow
        .play()
        .then(() => {
          runFade();
        })
        .catch(() => {
          busyRef.current = false;
          void safePlay(elHide);
        });
    },
    [assignPreload, crossfadeMs, list, n, safePlay],
  );

  if (n === 0) {
    return <div className={className} aria-hidden />;
  }

  const single = n === 1;

  return (
    <>
      <video
        ref={v0}
        className={cn(
          className,
          "pointer-events-none transition-opacity ease-out motion-reduce:transition-none",
        )}
        style={{
          opacity: visible === 0 ? 1 : 0,
          transitionDuration: `${crossfadeMs}ms`,
          zIndex: visible === 0 ? 2 : 1,
        }}
        muted
        playsInline
        autoPlay
        loop={single}
        preload="auto"
        poster={poster}
        disablePictureInPicture
        controls={false}
        aria-hidden
        onEnded={single ? undefined : () => handleEnded(0)}
        onError={single ? undefined : () => handleEnded(0)}
      />
      {!single ? (
        <video
          ref={v1}
          className={cn(
            className,
            "pointer-events-none transition-opacity ease-out motion-reduce:transition-none",
          )}
          style={{
            opacity: visible === 1 ? 1 : 0,
            transitionDuration: `${crossfadeMs}ms`,
            zIndex: visible === 1 ? 2 : 1,
          }}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          controls={false}
          aria-hidden
          onEnded={() => {
            handleEnded(1);
          }}
          onError={() => {
            handleEnded(1);
          }}
        />
      ) : null}
    </>
  );
}
