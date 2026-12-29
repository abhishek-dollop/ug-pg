"use client";

import React from "react";

export interface StackingCardItem {
  number: string;
  title: string;
  description: string;
  category: string;
  image: string;
  color: string;
  ctaLabel?: string;
}

const DEFAULT_CARDS: StackingCardItem[] = [
  {
    number: "01",
    title: "Undergraduate Programs",
    description:
      "Compare B.Tech, B.Com, B.A., B.Sc, and professional UG degrees across India's top-ranked colleges.",
    category: "UG Admissions",
    image:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1400",
    color: "#dce9e2",
    ctaLabel: "Explore UG Courses",
  },
  {
    number: "02",
    title: "Postgraduate & MBA",
    description:
      "Discover M.Tech, MBA, M.Sc, and specialized master's programs with placement insights and cutoffs.",
    category: "PG & Master's",
    image:
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1400",
    color: "#e5e0f2",
    ctaLabel: "Explore PG Courses",
  },
  {
    number: "03",
    title: "Verified Rankings & Fees",
    description:
      "Check transparent annual fee structures, NIRF rankings, and scholarship options side by side.",
    category: "Rankings & Fees",
    image:
      "https://images.unsplash.com/photo-1562774053-701939374585?w=1400",
    color: "#eee5d9",
    ctaLabel: "Compare Colleges",
  },
  {
    number: "04",
    title: "Campus Life & Insights",
    description:
      "Get authentic student reviews, hostel details, faculty ratios, and campus facility breakdowns.",
    category: "Campus Insights",
    image:
      "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1400",
    color: "#e1e8f5",
    ctaLabel: "View Campuses",
  },
];

interface StickyStackingCardsProps {
  eyebrow?: string;
  headingLine1?: string;
  headingLine2?: string;
  items?: StackingCardItem[];
}

export default function StickyStackingCards({
  eyebrow = "WHY CHOOSE UG-PG",
  headingLine1 = "Smarter college choices.",
  headingLine2 = "Clearer academic futures.",
  items = DEFAULT_CARDS,
}: StickyStackingCardsProps) {
  const totalCount = String(items.length).padStart(2, "0");

  return (
    <section className="stack-section">
      <div className="stack-heading">
        <span className="font-mono">{eyebrow}</span>
        <h2 className="font-serif">
          {headingLine1}
          <br />
          {headingLine2}
        </h2>
      </div>

      <div className="stack-container">
        {items.map((item, index) => (
          <article
            className="stack-card"
            key={item.number}
            style={
              {
                "--card-index": index,
                "--card-color": item.color,
              } as React.CSSProperties
            }
          >
            <div className="stack-card-inner">
              <div className="stack-card-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="stack-card-content">
                <span className="stack-number font-mono">
                  {item.number} / {totalCount}
                </span>

                <span className="stack-category font-mono">
                  {item.category}
                </span>

                <h3 className="font-serif">{item.title}</h3>

                <p className="font-mono">{item.description}</p>

                <button type="button" className="stack-button font-mono">
                  {item.ctaLabel ?? "Explore More"} <span>↗</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
