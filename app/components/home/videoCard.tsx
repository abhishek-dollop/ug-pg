"use client";

import React, { useRef, useState } from "react";

interface VideoCardProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  highlights?: string[];
  videoSrc?: string;
  posterSrc?: string;
}

export function VideoCard({
  eyebrow = "Campus Walkthrough",
  title = "Experience Campus Life Before You Apply",
  description = "Take a closer look at lecture halls, student libraries, hostels, and vibrant campus culture across India's top UG & PG institutions.",
  highlights = [
    "Verified Campus Tours",
    "UG & PG Student Insights",
    "Labs, Hostels & Libraries",
  ],
  videoSrc = "/videos/5957469-uhd_2160_3840_24fps.mp4",
  posterSrc = "/Img/clgBG.jpg",
}: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused || video.ended) {
      void video.play();
    } else {
      video.pause();
    }
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div
        className="grid overflow-hidden rounded-3xl border border-border bg-surface md:grid-cols-12"
        style={{ boxShadow: "var(--card-shadow)" }}
      >
        {/* Left Side: Text Content */}
        <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12 md:col-span-7">
          <span className="w-fit rounded-full border border-border bg-[var(--accent-soft)] px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-widest text-accent">
            {eyebrow}
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
            {title}
          </h2>

          <p className="mt-4 font-mono text-xs leading-relaxed text-muted sm:text-sm">
            {description}
          </p>

          {highlights.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-mono text-xs text-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={togglePlayPause}
              className="rounded-full bg-accent px-6 py-2.5 font-mono text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:text-sm"
            >
              {isPlaying ? "Pause Tour" : "Watch Campus Tour"}
            </button>
          </div>
        </div>

        {/* Right Side: Video with Play/Pause Button Overlay */}
        <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-surface-elevated md:col-span-5 md:min-h-[420px]">
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            playsInline
            loop
            muted
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onClick={togglePlayPause}
            className="h-full max-h-[460px] w-full cursor-pointer object-cover"
          />

          {/* Subtle gradient overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20"
          />

          {/* Play / Pause Button Over Video */}
          <button
            type="button"
            onClick={togglePlayPause}
            aria-label={isPlaying ? "Pause video" : "Play video"}
            className="absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-background/80 text-accent backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-accent hover:text-accent-foreground"
          >
            {isPlaying ? (
              <svg
                aria-hidden="true"
                className="h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="ml-0.5 h-6 w-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7-11-7z" />
              </svg>
            )}
          </button>

          <span className="pointer-events-none absolute bottom-4 right-4 rounded-full bg-background/80 px-3 py-1 font-mono text-[11px] text-foreground backdrop-blur-sm">
            {isPlaying ? "Playing" : "Paused"}
          </span>
        </div>
      </div>
    </section>
  );
}
