"use client";

import { useEffect, useRef } from "react";

export interface ServiceCategoryItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

const DEFAULT_SERVICES: ServiceCategoryItem[] = [
  {
    number: "01",
    title: "Engineering Colleges",
    description: "Explore top engineering colleges and universities.",
    icon: "🎓",
  },
  {
    number: "02",
    title: "Medical Colleges",
    description: "Discover leading medical institutions across India.",
    icon: "🏥",
  },
  {
    number: "03",
    title: "Management",
    description: "Find the right MBA and management programs.",
    icon: "💼",
  },
  {
    number: "04",
    title: "Law Colleges",
    description: "Explore law schools and professional courses.",
    icon: "⚖️",
  },
  {
    number: "05",
    title: "Design Colleges",
    description: "Discover creative and design-focused institutions.",
    icon: "🎨",
  },
  {
    number: "06",
    title: "Arts & Science",
    description: "Find the best arts, commerce and science colleges.",
    icon: "📚",
  },
];

interface StaggeredServiceCardsProps {
  services?: ServiceCategoryItem[];
}

export default function StaggeredServiceCards({
  services = DEFAULT_SERVICES,
}: StaggeredServiceCardsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll<HTMLElement>(".service-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-background px-5 py-24 text-foreground md:px-10 lg:px-16"
    >
      {/* Section Heading */}
      <div className="mx-auto mb-16 max-w-6xl">
        <span className="font-mono text-xs font-semibold uppercase tracking-[4px] text-accent">
          Explore Categories
        </span>

        <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-foreground md:text-6xl">
          Find Your Perfect
          <span className="block text-accent">College &amp; University</span>
        </h2>

        <p className="mt-5 max-w-xl font-mono text-sm leading-7 text-muted md:text-base">
          Explore top colleges across different fields and discover the right
          educational path for your future.
        </p>
      </div>

      {/* Alternating Left / Right Cards */}
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        {services.map((service, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={service.number}
              style={{ boxShadow: "var(--card-shadow)" }}
              className={`service-card group w-full cursor-pointer rounded-2xl border border-border bg-surface p-7 hover:border-accent/60 hover:bg-surface-elevated md:w-[68%] md:p-9 ${
                isLeft
                  ? "service-slide-left md:mr-auto"
                  : "service-slide-right md:ml-auto"
              }`}
            >
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-5">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-2xl transition-transform duration-300 group-hover:scale-110">
                    {service.icon}
                  </span>

                  <div>
                    <span className="font-mono text-xs tracking-widest text-muted-subtle">
                      {service.number}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-foreground md:text-3xl">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-md font-mono text-sm leading-6 text-muted">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 font-mono text-sm font-medium text-accent transition-all duration-300 group-hover:gap-4">
                  Explore More
                  <span>↗</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
