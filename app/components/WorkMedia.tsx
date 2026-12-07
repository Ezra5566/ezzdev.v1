"use client";

import { useEffect, useRef, useState } from "react";
import type { WorkMedia as Media } from "../../lib/work";

/**
 * Renders a still or a looping, muted clip.
 *
 * The poster is always shown first; the video itself is only fetched once the
 * element approaches the viewport, and never on phones, under Save-Data or when
 * the reader prefers reduced motion. Desktop still gets motion; mobile keeps
 * the design without paying for the clip.
 */
export default function WorkMedia({
  media,
  className = "",
  mediaClassName = "h-full w-full object-cover",
  eager = false,
}: {
  media: Media;
  className?: string;
  mediaClassName?: string;
  eager?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    if (media.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (reduced || small || connection?.saveData) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setLoadVideo(true);
          else video.pause();
        }
      },
      { threshold: 0.15, rootMargin: "300px" }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [media.type, eager]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !loadVideo) return;
    video.load();
    void video.play().catch(() => {});
  }, [loadVideo]);

  if (media.type === "image") {
    return (
      <img
        src={media.src}
        alt={media.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : "auto"}
        className={`${mediaClassName} ${className}`}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      src={loadVideo ? media.src : undefined}
      poster={media.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={media.alt}
      className={`${mediaClassName} ${className}`}
    />
  );
}
