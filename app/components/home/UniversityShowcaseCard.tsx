"use client";

import React, { useEffect, useRef, useState } from "react";
import type { UniversityItem } from "./types";

interface UniversityShowcaseCardProps {
  university: UniversityItem;
}

export function UniversityShowcaseCard({
  university,
}: UniversityShowcaseCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={cardRef}
      className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-300 hover:border-[var(--border-strong)] md:grid-cols-12"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      {/* Left Side: University Photo (slides in from left on scroll) */}
      <div
        className={`uni-slide-left relative min-h-[220px] overflow-hidden bg-surface-elevated md:col-span-5 md:min-h-[260px] ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <img
          src={university.image}
          alt={university.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 font-mono text-xs font-semibold text-accent backdrop-blur-sm">
          Rank #{university.rank}
        </span>
      </div>

      {/* Right Side: About the University (slides in from right on scroll) */}
      <div
        className={`uni-slide-right flex flex-col justify-between p-6 sm:p-8 md:col-span-7 ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span>{university.location}</span>
            <span aria-hidden="true">•</span>
            <span>{university.established}</span>
            <span aria-hidden="true">•</span>
            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-accent">
              {university.accreditation}
            </span>
          </div>

          <h3 className="mt-3 font-serif text-2xl font-bold text-foreground sm:text-3xl">
            {university.name}
          </h3>

          <p className="mt-3 font-mono text-xs leading-relaxed text-muted sm:text-sm">
            {university.description}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
          <div className="flex flex-wrap gap-2">
            {university.programs.map((program) => (
              <span
                key={program}
                className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 font-mono text-xs text-foreground"
              >
                {program}
              </span>
            ))}
          </div>

          <button
            type="button"
            className="rounded-full border border-accent px-4 py-1.5 font-mono text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
