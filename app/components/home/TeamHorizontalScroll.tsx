"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./TeamHorizontalScroll.css";

gsap.registerPlugin(ScrollTrigger);

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  instagram: string;
  linkedin: string;
}

const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Alex Morgan",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Sophia Williams",
    role: "Product Designer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "James Anderson",
    role: "Lead Developer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=900",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Emma Wilson",
    role: "Brand Strategist",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Daniel Smith",
    role: "Motion Designer",
    image:
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=900",
    instagram: "#",
    linkedin: "#",
  },
  {
    name: "Olivia Brown",
    role: "Marketing Lead",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900",
    instagram: "#",
    linkedin: "#",
  },
];

interface TeamHorizontalScrollProps {
  members?: TeamMember[];
}

export default function TeamHorizontalScroll({
  members = DEFAULT_TEAM_MEMBERS,
}: TeamHorizontalScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;

    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const ctx = gsap.context(() => {
        const letters = gsap.utils.toArray<HTMLElement>(
          ".team-heading-letter"
        );

        const descriptionLetters = gsap.utils.toArray<HTMLElement>(
          ".team-description-letter"
        );

        gsap.set(letters, {
          opacity: 0,
          y: 35,
          rotateX: -40,
        });

        gsap.set(descriptionLetters, {
          opacity: 0,
          y: 15,
        });

        const revealTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });

        revealTimeline
          .to(letters, {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 0.7,
            stagger: 0.035,
            ease: "power3.out",
          })
          .to(
            descriptionLetters,
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.008,
              ease: "power2.out",
            },
            "-=0.25"
          );

        gsap.to(track, {
          x: () => -(track.scrollWidth - window.innerWidth + 80),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${track.scrollWidth - window.innerWidth + 80}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }, section);

      return () => ctx.revert();
    });

    mm.add("(max-width: 768px)", () => {
      const ctx = gsap.context(() => {
        gsap.from(".team-heading-letter", {
          opacity: 0,
          y: 25,
          duration: 0.5,
          stagger: 0.025,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const splitLetters = (text: string, className: string) =>
    text.split("").map((letter, index) => (
      <span
        className={className}
        key={`${letter}-${index}`}
        style={{ display: "inline-block", whiteSpace: "pre" }}
      >
        {letter}
      </span>
    ));

  return (
    <section className="team-section" ref={sectionRef}>
      <div className="team-sticky">
        <div className="team-header">
          <div className="team-heading-wrap">
            <span className="team-eyebrow font-mono">
              THE PEOPLE BEHIND THE WORK
            </span>

            <h2 className="team-heading font-serif">
              {splitLetters("Meet Our", "team-heading-letter")}
              <br />
              <span className="team-heading-accent">
                {splitLetters("Creative Team", "team-heading-letter")}
              </span>
            </h2>
          </div>

          <p className="team-description font-mono">
            {splitLetters(
              "A passionate team of thinkers, creators and innovators building meaningful digital experiences.",
              "team-description-letter"
            )}
          </p>
        </div>

        <div className="team-track flex flex-row flex-nowrap gap-7 w-max" ref={trackRef}>
          {members.map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-card-image">
                <img src={member.image} alt={member.name} loading="lazy" />

                <div className="team-card-overlay">
                  <div className="team-socials">
                    <a
                      href={member.instagram}
                      aria-label="Instagram"
                      className="font-mono"
                    >
                      IG
                    </a>
                    <a
                      href={member.linkedin}
                      aria-label="LinkedIn"
                      className="font-mono"
                    >
                      IN
                    </a>
                  </div>
                </div>

                <span className="team-card-number font-mono">
                  0{index + 1}
                </span>
              </div>

              <div className="team-card-info">
                <div>
                  <h3 className="font-serif">{member.name}</h3>
                  <p className="font-mono">{member.role}</p>
                </div>
                <span className="team-card-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>

        <div className="team-scroll-indicator font-mono">
          <span>SCROLL TO EXPLORE</span>
          <div className="team-scroll-line">
            <span />
          </div>
          <span>0{members.length} MEMBERS</span>
        </div>
      </div>
    </section>
  );
}
