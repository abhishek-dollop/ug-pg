import React from "react";
import { CollegeCard } from "./CollegeCard";
import type { CollegeItem } from "./types";

interface TopCollegesMarqueeProps {
  title?: string;
  subtitle?: string;
  colleges: CollegeItem[];
}

export function TopCollegesMarquee({
  title = "Top 5 Colleges",
  subtitle = "Explore India's highest-ranked colleges for undergraduate and postgraduate studies.",
  colleges,
}: TopCollegesMarqueeProps) {
  if (colleges.length === 0) {
    return null;
  }

  // Duplicate list for seamless infinite scrolling animation
  const scrollingItems = [...colleges, ...colleges];

  return (
    <section className="w-full border-b border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              Featured Institutions
            </span>
            <h2 className="mt-1 font-serif text-3xl font-bold text-foreground sm:text-4xl">
              {title}
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs text-muted sm:text-right sm:text-sm">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Scrolling Marquee Container */}
      <div className="relative mt-10 overflow-hidden">
        {/* Left & Right Fade Edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-24"
        />

        <div className="animate-marquee gap-6 px-4">
          {scrollingItems.map((college, index) => (
            <CollegeCard
              key={`${college.id}-${index}`}
              college={college}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
