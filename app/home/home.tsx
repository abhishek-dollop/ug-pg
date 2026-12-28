"use client";

import React, { useMemo, useState } from "react";
import {
  HeroSection,
  HomeHeader,
  TOP_COLLEGES,
  TOP_UNIVERSITIES,
  TopCollegesMarquee,
  TopUniversitiesSection,
  VideoCard,
} from "@/app/components/home";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredColleges = useMemo(() => {
    if (!normalizedQuery) return TOP_COLLEGES;
    return TOP_COLLEGES.filter(
      (college) =>
        college.name.toLowerCase().includes(normalizedQuery) ||
        college.location.toLowerCase().includes(normalizedQuery) ||
        college.popularCourse.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredUniversities = useMemo(() => {
    if (!normalizedQuery) return TOP_UNIVERSITIES;
    return TOP_UNIVERSITIES.filter(
      (university) =>
        university.name.toLowerCase().includes(normalizedQuery) ||
        university.location.toLowerCase().includes(normalizedQuery) ||
        university.programs.some((program) =>
          program.toLowerCase().includes(normalizedQuery)
        )
    );
  }, [normalizedQuery]);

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
          title="Find the Right College & University for Your Future"
          subtitle="Explore verified rankings, UG & PG courses, fee structures, and campus insights across India's top institutions."
        />

        <TopCollegesMarquee colleges={filteredColleges} />

        <VideoCard />

        <TopUniversitiesSection universities={filteredUniversities} />
      </main>
    </div>
  );
}
