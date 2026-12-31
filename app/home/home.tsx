"use client";

import React, { useMemo, useState } from "react";
import { HyperText } from "@/components/ui/hyper-text";
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/app/components/home/scroll-based-text";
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

const COURSES_MARQUEE = [
  "MBA",
  "B.Com",
  "M.Com",
  "B.Tech",
  "M.Tech",
  "BBA",
  "BCA",
  "MCA",
  "B.Sc",
  "M.Sc",
  "B.A.",
  "M.A.",
  "MBBS",
  "LL.B",
  "LL.M",
  "B.Arch",
  "B.Pharm",
  "Ph.D",
];

const UNIVERSITIES_MARQUEE = [
  "University of Delhi",
  "IIT Bombay",
  "IIM Ahmedabad",
  "IISc Bengaluru",
  "Jawaharlal Nehru University",
  "Banaras Hindu University",
  "Anna University",
  "NIT Tiruchirappalli",
  "Jamia Millia Islamia",
  "Aligarh Muslim University",
  "University of Mumbai",
  "Savitribai Phule Pune University",
  "University of Calcutta",
  "Manipal University",
];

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
          imageSrc="/Img/clg_bg_two.png"
          imageAlt="Students and university campus"
          eyebrow="UG & PG College & University Finder"
          title={
            <span className="drop-shadow-[0_3px_14px_rgba(0,0,0,0.72)]">
              <HyperText as="span" className="text-white">
                {"Find the Right "}
              </HyperText>
              <HyperText as="span" className="text-amber-400">
                College & University
              </HyperText>
              <HyperText as="span" className="text-white">
                {" for Your Future"}
              </HyperText>
            </span>
          }
          subtitle="Explore verified rankings, UG & PG courses, fee structures, and campus insights across India's top institutions."
        />

        <section
          aria-label="Popular Courses and Universities"
          className="relative flex w-full flex-col gap-4 overflow-hidden border-b border-border bg-background py-8"
        >
          <ScrollVelocityContainer className="flex flex-col gap-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <ScrollVelocityRow baseVelocity={4} direction={1}>
              {COURSES_MARQUEE.map((course) => (
                <span key={course} className="inline-flex items-center">
                  <span className="px-4 text-foreground">{course}</span>
                  <span className="text-accent" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </ScrollVelocityRow>

            <ScrollVelocityRow
              baseVelocity={4}
              direction={-1}
              className="text-2xl font-semibold sm:text-3xl lg:text-4xl"
            >
              {UNIVERSITIES_MARQUEE.map((university) => (
                <span key={university} className="inline-flex items-center">
                  <span className="px-4 text-muted">{university}</span>
                  <span className="text-accent" aria-hidden="true">
                    •
                  </span>
                </span>
              ))}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </section>



        <StickyStackingCards />

        <MarqueeDemo />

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
