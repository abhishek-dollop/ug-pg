"use client";

import React, { useMemo, useState } from "react";
import { HyperText } from "@/components/ui/hyper-text";
import {
  HeroSection,
  HomeHeader,
  MarqueeDemo,
  ProjectShowcase,
  ServicesAnimation,
  ServicesSection,
  StaggeredServiceCards,
  StickyStackingCards,
  TeamHorizontalScroll,
  WorkHorizontalScroll,
} from "@/app/components/home";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();




  return (
    <div className="min-h-screen bg-background text-foreground">
      <HomeHeader
        projectName="UG-PG"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <HeroSection
          imageSrc="/Img/clgBG.jpg"
          imageAlt="Students and university campus"
          eyebrow="UG & PG College & University Finder"
          title={
            <HyperText as="span">
              Find the Right College & University for Your Future
            </HyperText>
          }
          subtitle="Explore verified rankings, UG & PG courses, fee structures, and campus insights across India's top institutions."
        />

        <MarqueeDemo />

        <StickyStackingCards />

        <StaggeredServiceCards />

        <TeamHorizontalScroll />

        <ProjectShowcase />

        <ServicesAnimation />

        <WorkHorizontalScroll />

        <ServicesSection />
      </main>
    </div>
  );
}
