"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ProjectShowcase.css";

gsap.registerPlugin(ScrollTrigger);

export interface ShowcaseProjectItem {
  title: string;
  category: string;
  image: string;
  link: string;
}

const DEFAULT_PROJECTS: ShowcaseProjectItem[] = [
  {
    title: "College Discovery Platform",
    category: "EDUCATION / WEB DESIGN",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1000",
    link: "#",
  },
  {
    title: "Campus Tour Experience",
    category: "VIRTUAL / UI UX DESIGN",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1000",
    link: "#",
  },
  {
    title: "Engineering & Tech Hub",
    category: "UG PROGRAMS / RANKINGS",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1000",
    link: "#",
  },
  {
    title: "Management & MBA Portal",
    category: "PG PROGRAMS / PLACEMENTS",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1000",
    link: "#",
  },
  {
    title: "Scholarships & Fee Guide",
    category: "ADMISSIONS / FINANCIAL AID",
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000",
    link: "#",
  },
];

interface ProjectShowcaseProps {
  projects?: ShowcaseProjectItem[];
}

export default function ProjectShowcase({
  projects = DEFAULT_PROJECTS,
}: ProjectShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".showcase-card");
      const headingLetters =
        gsap.utils.toArray<HTMLElement>(".showcase-letter");

      const mm = gsap.matchMedia();

      mm.add("(min-width: 769px)", () => {
        const getDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.fromTo(
          headingLetters,
          {
            y: 40,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            stagger: 0.035,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          }
        );

        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getDistance() * 1.15}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        cards.forEach((card, index) => {
          gsap.fromTo(
            card,
            {
              rotate: index % 2 === 0 ? -2 : 2,
              y: index % 2 === 0 ? 20 : -15,
            },
            {
              rotate: 0,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: () => `+=${getDistance() * 1.15}`,
                scrub: 1,
              },
            }
          );
        });

        return () => {
          horizontalTween.scrollTrigger?.kill();
        };
      });

      mm.add("(max-width: 768px)", () => {
        gsap.from(headingLetters, {
          y: 25,
          opacity: 0,
          stagger: 0.025,
          duration: 0.7,
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        });
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  const renderLetters = (text: string) =>
    text.split("").map((letter, index) => (
      <span className="showcase-letter" key={`${letter}-${index}`}>
        {letter === " " ? "\u00A0" : letter}
      </span>
    ));

  const totalCount = String(projects.length).padStart(2, "0");

  return (
    <section className="project-showcase" ref={sectionRef}>
      <div className="showcase-background" />

      <div className="showcase-sticky">
        {/* Background heading */}
        <div className="showcase-heading">
          <span className="showcase-subtitle font-mono">[ SELECTED WORK ]</span>

          <h2 className="font-serif">
            {renderLetters("Showcasing our")}
            <br />
            <span>{renderLetters("Creative Portfolio")}</span>
          </h2>

          <p className="font-mono">
            A collection of ideas, creativity and digital experiences crafted
            with purpose.
          </p>
        </div>

        {/* Horizontal moving cards */}
        <div className="showcase-viewport">
          <div className="showcase-track" ref={trackRef}>
            {projects.map((project) => (
              <article className="showcase-card" key={project.title}>
                <a href={project.link} className="showcase-card-link">
                  <div className="showcase-card-image">
                    <img src={project.image} alt={project.title} />

                    <div className="showcase-card-overlay" />

                    <span className="showcase-category font-mono">
                      {project.category}
                    </span>

                    <div className="showcase-card-footer">
                      <h3 className="font-serif">{project.title}</h3>

                      <span className="showcase-arrow">↗</span>
                    </div>
                  </div>
                </a>
              </article>
            ))}
          </div>
        </div>

        <div className="showcase-bottom font-mono">
          <span>SCROLL TO EXPLORE</span>
          <span className="showcase-counter">01 — {totalCount}</span>
        </div>
      </div>
    </section>
  );
}
