import React from "react";
import type { CollegeItem } from "./types";

interface CollegeCardProps {
  college: CollegeItem;
}

export function CollegeCard({ college }: CollegeCardProps) {
  return (
    <article
      className="group flex w-[280px] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] sm:w-[310px]"
      style={{ boxShadow: "var(--card-shadow)" }}
    >
      <div className="relative h-40 w-full overflow-hidden bg-surface-elevated">
        <img
          src={college.image}
          alt={college.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/85 px-3 py-1 font-mono text-xs font-semibold text-accent backdrop-blur-sm">
          #{college.rank} Top College
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-background/85 px-2.5 py-1 font-mono text-xs font-medium text-foreground backdrop-blur-sm">
          ★ {college.rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-serif text-lg font-semibold leading-snug text-foreground">
            {college.name}
          </h3>
          <p className="mt-1 font-mono text-xs text-muted">{college.location}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border pt-3 font-mono text-xs">
          <span className="text-muted">{college.popularCourse}</span>
          <span className="font-semibold text-accent">{college.fees}</span>
        </div>
      </div>
    </article>
  );
}
