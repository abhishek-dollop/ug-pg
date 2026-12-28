"use client";

import React from "react";

interface HomeHeaderProps {
  projectName?: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: (e: React.FormEvent) => void;
  onSignUpClick?: () => void;
}

export function HomeHeader({
  projectName = "UG-PG",
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  onSignUpClick,
}: HomeHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-[var(--surface-glass)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Project Name */}
        <a
          href="#"
          className="shrink-0 font-serif text-xl font-bold tracking-tight text-foreground sm:text-2xl"
        >
          {projectName}
        </a>

        {/* Search Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit?.(e);
          }}
          className="flex flex-1 max-w-md items-center"
        >
          <div className="relative w-full">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
              />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search colleges, universities, courses..."
              aria-label="Search colleges and universities"
              className="w-full rounded-full border border-border bg-surface-elevated py-2 pl-10 pr-4 font-mono text-xs text-foreground placeholder:text-muted-subtle transition-colors focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>
        </form>

        {/* Sign Up Button */}
        <button
          type="button"
          onClick={onSignUpClick}
          className="shrink-0 rounded-full bg-accent px-5 py-2 font-mono text-xs font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:text-sm"
        >
          Sign Up
        </button>
      </div>
    </header>
  );
}
