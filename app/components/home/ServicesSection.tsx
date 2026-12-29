"use client";

import { useEffect, useRef, useState } from "react";
import "./ServicesSection.css";

export interface ServiceOfferItem {
  number: string;
  title: string;
  description: string;
  icon: string;
  tags: string[];
  color: string;
  image: string;
}

const DEFAULT_SERVICES: ServiceOfferItem[] = [
  {
    number: "01",
    title: "College Discovery",
    description:
      "Search and filter top undergraduate and postgraduate colleges across India by stream, location, and verified rankings.",
    icon: "🎓",
    tags: ["UG & PG", "NIRF Rankings", "Filters"],
    color: "#dce9e2",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=85",
  },
  {
    number: "02",
    title: "University Comparison",
    description:
      "Compare tuition fees, placement records, accreditation, and campus facilities side by side before you apply.",
    icon: "⚖️",
    tags: ["Fee Structure", "Placements", "Cutoffs"],
    color: "#eee5d9",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=85",
  },
  {
    number: "03",
    title: "Admission Guidance",
    description:
      "Stay ahead of entrance exams, counseling rounds, eligibility criteria, and important application deadlines.",
    icon: "📋",
    tags: ["Entrance Exams", "Deadlines", "Counseling"],
    color: "#e1e8f5",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=85",
  },
  {
    number: "04",
    title: "Career Counseling",
    description:
      "Get personalized academic roadmaps and course recommendations aligned with your long-term career goals.",
    icon: "🧭",
    tags: ["Roadmaps", "Mentorship", "Careers"],
    color: "#e5e0f2",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=85",
  },
];

interface ServicesSectionProps {
  services?: ServiceOfferItem[];
}

export default function ServicesSection({
  services = DEFAULT_SERVICES,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(section);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`services-section ${isVisible ? "is-visible" : ""}`}
    >
      <div className="services-container">
        <span className="services-label reveal-item font-mono">
          WHAT WE OFFER
        </span>

        <h2 className="reveal-item font-serif">
          Our <span>Services</span>
        </h2>

        <p className="reveal-item font-mono">
          Explore the right opportunities and make smarter decisions for your
          educational journey.
        </p>

        <div
          className="services-accordion reveal-item"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {services.map((service, index) => {
            const isExpanded = activeIndex === index;

            return (
              <article
                key={service.number}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() =>
                  setActiveIndex((prev) => (prev === index ? null : index))
                }
                style={{ "--card-bg": service.color } as React.CSSProperties}
                className={`services-expand-card ${
                  isExpanded ? "is-expanded" : ""
                }`}
              >
                {/* Background Image & Gradient Overlay */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="card-bg-image"
                  loading="lazy"
                />
                <div className="card-bg-overlay" aria-hidden="true" />

                {/* Top bar: Number + Icon */}
                <div className="card-top-bar">
                  <span className="card-num font-mono">{service.number}</span>
                  <span className="card-icon" aria-hidden="true">
                    {service.icon}
                  </span>
                </div>

                {/* Collapsed: Vertical Title along left side */}
                <h3 className="card-title-vertical font-serif">
                  {service.title}
                </h3>

                {/* Expanded: Horizontal Title + Description + Tags at bottom-left */}
                <div className="card-expanded-body">
                  <h3 className="card-title-horizontal font-serif">
                    {service.title}
                  </h3>
                  <p className="card-desc font-mono">{service.description}</p>
                  <div className="card-tags">
                    {service.tags.map((tag) => (
                      <span key={tag} className="card-tag font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
