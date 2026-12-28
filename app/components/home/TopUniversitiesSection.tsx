"use client";

import React, { useEffect, useRef, useState } from "react";
import type { UniversityItem } from "./types";

interface TopUniversitiesSectionProps {
  title?: string;
  subtitle?: string;
  universities: UniversityItem[];
}

const CINEMATIC_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

interface CinematicUniversityCardProps {
  university: UniversityItem;
}

function CinematicUniversityCard({ university }: CinematicUniversityCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      const frame = requestAnimationFrame(() => {
        setReducedMotion(true);
        setIsVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Subtle scroll-based parallax between image and content
  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const cardCenter = rect.top + rect.height / 2;
      const viewportCenter = viewportHeight / 2;

      // Normalized distance from viewport center clamped to [-1, 1]
      const rawProgress = (viewportCenter - cardCenter) / (viewportHeight * 0.75);
      const clamped = Math.max(-1, Math.min(1, rawProgress));
      setParallaxOffset(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reducedMotion]);

  const revealStyle = (
    delayMs: number,
    durationMs = 500
  ): React.CSSProperties => {
    if (reducedMotion) {
      return { opacity: 1, transform: "none" };
    }
    return {
      opacity: isVisible ? 1 : 0,
      transform: isVisible
        ? "translate3d(0, 0, 0)"
        : "translate3d(0, 18px, 0)",
      transition: `opacity ${durationMs}ms ${CINEMATIC_EASE} ${delayMs}ms, transform ${durationMs}ms ${CINEMATIC_EASE} ${delayMs}ms`,
      willChange: "opacity, transform",
    };
  };

  const imageParallaxY = reducedMotion ? 0 : parallaxOffset * 14;
  const contentParallaxY = reducedMotion ? 0 : parallaxOffset * -5;

  const badgeStartDelay = 660;
  const badgeStepDelay = 115;
  const buttonDelay =
    badgeStartDelay + university.programs.length * badgeStepDelay + 90;

  return (
    <article
      ref={cardRef}
      className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-[var(--border-strong)] md:grid-cols-12"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      {/* Left Side: Cinematic Clip-Path Unveiling + Scale + Subtle Parallax */}
      <div
        className="relative min-h-[220px] overflow-hidden bg-surface-elevated md:col-span-5 md:min-h-[260px]"
        style={
          reducedMotion
            ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
            : {
                opacity: isVisible ? 1 : 0.15,
                clipPath: isVisible
                  ? "inset(0% 0% 0% 0%)"
                  : "inset(6% 78% 6% 0%)",
                transition: `clip-path 1150ms ${CINEMATIC_EASE}, opacity 900ms ${CINEMATIC_EASE}`,
                willChange: "clip-path, opacity",
              }
        }
      >
        {/* Bleed wrapper so parallax never exposes container edges */}
        <div
          className="absolute -inset-y-4 inset-x-0"
          style={{
            transform: `translate3d(0, ${imageParallaxY}px, 0)`,
            willChange: "transform",
          }}
        >
          <img
            src={university.image}
            alt={university.name}
            loading="lazy"
            className="h-full w-full object-cover"
            style={
              reducedMotion
                ? { transform: "scale(1)" }
                : {
                    transform: isVisible ? "scale(1)" : "scale(1.12)",
                    transition: `transform 1200ms ${CINEMATIC_EASE}`,
                    willChange: "transform",
                  }
            }
          />
        </div>

        <span
          className="absolute left-4 top-4 z-10 rounded-full bg-background/85 px-3 py-1 font-mono text-xs font-semibold text-accent backdrop-blur-sm"
          style={revealStyle(260, 450)}
        >
          Rank #{university.rank}
        </span>
      </div>

      {/* Right Side: Sequential Staggered Content Reveal + Subtle Counter-Parallax */}
      <div
        className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7"
        style={{
          transform: `translate3d(0, ${contentParallaxY}px, 0)`,
          willChange: "transform",
        }}
      >
        <div>
          <div
            className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted"
            style={revealStyle(320, 420)}
          >
            <span>{university.location}</span>
            <span aria-hidden="true">•</span>
            <span>{university.established}</span>
            <span aria-hidden="true">•</span>
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-accent">
              {university.accreditation}
            </span>
          </div>

          <h3
            className="mt-3 font-serif text-2xl font-bold text-foreground sm:text-3xl"
            style={revealStyle(440, 480)}
          >
            {university.name}
          </h3>

          <p
            className="mt-3 font-mono text-xs leading-relaxed text-muted sm:text-sm"
            style={revealStyle(560, 500)}
          >
            {university.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex flex-wrap gap-2">
            {university.programs.map((program, idx) => (
              <span
                key={program}
                className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
                style={revealStyle(
                  badgeStartDelay + idx * badgeStepDelay,
                  420
                )}
              >
                {program}
              </span>
            ))}
          </div>

          <button
            type="button"
            style={revealStyle(buttonDelay, 480)}
            className="rounded-full border border-accent px-4 py-1.5 font-mono text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}

export function TopUniversitiesSection({
  title = "Top 5 Universities",
  subtitle = "Compare leading central, state, and research universities for your UG & PG journey.",
  universities,
}: TopUniversitiesSectionProps) {
  return (
    <section className="mx-auto w-full max-w-7xl overflow-x-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-accent">
          University Directory
        </span>
        <h2 className="mt-1 font-serif text-3xl font-bold text-foreground sm:text-4xl">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl font-mono text-xs text-muted sm:text-sm">
          {subtitle}
        </p>
      </div>

      {universities.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center font-mono text-sm text-muted">
          No universities match your search.
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {universities.map((university) => (
            <CinematicUniversityCard
              key={university.id}
              university={university}
            />
          ))}
        </div>
      )}
    </section>
  );
}
