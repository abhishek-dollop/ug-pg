import React from "react";

interface HeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
}

export function HeroSection({
  imageSrc = "/Img/clg_bg_two.png",
  imageAlt = "University campus",
  eyebrow = "UG & PG ADMISSIONS GUIDE",
  title,
  subtitle,
}: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden border-b border-border">
      {/* Background Image */}
      <img
        src={imageSrc}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Dark Theme Gradient Overlay */}
      {/* <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--hero-overlay-start) 0%, var(--hero-overlay-end) 100%)",
        }}
      /> */}

      {/* Text Over Image */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <span className="inline-block rounded-full border border-border bg-[var(--accent-soft)] px-4 py-1.5 font-mono text-xs font-medium tracking-widest text-accent uppercase">
          {eyebrow}
        </span>

        <h1 className="mt-6 font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {title}
        </h1>

        <p
          className="relative mx-auto mt-6 max-w-2xl overflow-hidden rounded-[2rem] border border-white/75 px-6 py-4 font-mono text-sm leading-relaxed font-medium text-zinc-900 backdrop-blur-md backdrop-saturate-150 sm:px-8 sm:text-base"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.72) 0%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0.62) 100%)",
            boxShadow:
              "0 12px 32px rgba(0, 0, 0, 0.18), inset 0 1.5px 0 rgba(255, 255, 255, 0.95), inset 0 -6px 14px rgba(255, 255, 255, 0.35)",
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-1/2 rounded-full bg-gradient-to-b from-white/55 to-transparent"
          />
          <span className="relative">{subtitle}</span>
        </p>
      </div>
    </section>
  );
}
