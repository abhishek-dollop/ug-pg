"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./WorkHorizontalScroll.css";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "College Discovery",
    category: "EDUCATION PLATFORM",
    description:
      "Discover, compare and explore colleges and universities with ease.",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1400",
  },
  {
    number: "02",
    title: "Digital Experiences",
    category: "UI / UX DESIGN",
    description:
      "Thoughtful interfaces designed around people and their needs.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400",
  },
  {
    number: "03",
    title: "Creative Direction",
    category: "BRANDING",
    description:
      "Building memorable identities through strategy and creativity.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1400",
  },
  {
    number: "04",
    title: "Future of Technology",
    category: "DEVELOPMENT",
    description:
      "Creating scalable digital products with modern technology.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400",
  },
];

export default function WorkHorizontalScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".work-panel");
      const cards = gsap.utils.toArray<HTMLElement>(".work-project-card");
      const mm = gsap.matchMedia();

      // Desktop & Tablet: vertical (up/down) overlapping scroll reveal
      mm.add("(min-width: 769px)", () => {
        const updateSectionHeight = () => {
          section.style.height = `${(cards.length + 1) * window.innerHeight}px`;
        };

        updateSectionHeight();

        // Layer panels in order so each incoming card overlaps naturally
        panels.forEach((panel, index) => {
          gsap.set(panel, { zIndex: index + 1 });
        });

        const getSideOffsetX = (index: number) => {
          const isLeft = index % 2 === 0;
          return isLeft
            ? -window.innerWidth * 0.14
            : window.innerWidth * 0.14;
        };

        const getEnterY = () => window.innerHeight * 0.95;
        const getExitY = () => -window.innerHeight * 0.95;

        // Initial off-screen bottom positions (left/right staggered columns)
        cards.forEach((card, index) => {
          const isLeft = index % 2 === 0;
          gsap.set(card, {
            x: () => getSideOffsetX(index),
            y: () => getEnterY(),
            rotation: isLeft ? -4 : 4,
            scale: 0.94,
            opacity: 0,
            force3D: true,
          });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
            onRefreshInit: updateSectionHeight,
          },
        });

        cards.forEach((card, index) => {
          const isLeft = index % 2 === 0;
          const restRotation = isLeft ? -2 : 2;
          const stepStart = index;

          // 1. Card scrolls UP from bottom into its left/right side position
          tl.fromTo(
            card,
            {
              x: () => getSideOffsetX(index),
              y: () => getEnterY(),
              rotation: isLeft ? -4 : 4,
              scale: 0.94,
              opacity: 0.25,
            },
            {
              x: () => getSideOffsetX(index),
              y: 0,
              rotation: restRotation,
              scale: 1,
              opacity: 1,
              duration: 1,
              ease: "none",
            },
            stepStart
          );

          // 2. As next card enters on the opposite side, previous card scrolls UP & exits
          if (index > 0) {
            const prevCard = cards[index - 1];
            const prevLeft = (index - 1) % 2 === 0;

            tl.to(
              prevCard,
              {
                x: () => getSideOffsetX(index - 1),
                y: () => getExitY(),
                rotation: prevLeft ? -6 : 6,
                scale: 0.9,
                opacity: 0.2,
                duration: 1,
                ease: "none",
              },
              stepStart + 0.35
            );
          }
        });

        const onResize = () => {
          updateSectionHeight();
          ScrollTrigger.refresh();
        };

        window.addEventListener("load", onResize);

        return () => {
          window.removeEventListener("load", onResize);
          tl.scrollTrigger?.kill();
          tl.kill();
          section.style.height = "";
        };
      });

      // Mobile: native horizontal swipe
      mm.add("(max-width: 768px)", () => {
        gsap.set(cards, {
          clearProps: "all",
        });
        gsap.set(panels, {
          clearProps: "zIndex",
        });
        section.style.height = "auto";
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="work-scroll" ref={sectionRef}>
      <div className="work-sticky">
        <div className="work-heading">
          <span className="work-eyebrow">[ SELECTED WORK ]</span>
          <h2>
            Ideas into
            <span> Experiences.</span>
          </h2>
          <p>
            Explore our selected projects, creative ideas and digital
            experiences.
          </p>
        </div>

        <div className="work-track" ref={trackRef}>
          {projects.map((project) => (
            <article className="work-panel" key={project.number}>
              <div className="work-project-card">
                <div className="work-project-image">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                  />

                  <span className="work-project-number">
                    / {project.number}
                  </span>

                  <span className="work-project-category">
                    {project.category}
                  </span>
                </div>

                <div className="work-project-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                  </div>

                  <span className="work-project-arrow">↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-footer">
          <span>SCROLL TO EXPLORE</span>
          <span>04 SELECTED PROJECTS</span>
        </div>
      </div>
    </section>
  );
}
