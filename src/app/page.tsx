import React from "react";
import { HeroPromptSection } from "@/components/home/HeroPromptSection";
import { MicrosoftStoreShowcase } from "@/components/home/MicrosoftStoreShowcase";
import { FullFrameCinemaCarousel } from "@/components/home/FullFrameCinemaCarousel";
import { StaggeredPossibilitiesMosaic } from "@/components/home/StaggeredPossibilitiesMosaic";
import { ExpandingInfrastructureStack } from "@/components/home/ExpandingInfrastructureStack";
import { SovereignBentoSection } from "@/components/home/SovereignBentoSection";
import { SecondaryCinemaAndCta } from "@/components/home/SecondaryCinemaAndCta";

export default function HomePage() {
  return (
    <>
      <HeroPromptSection />
      <MicrosoftStoreShowcase />
      <FullFrameCinemaCarousel />
      <StaggeredPossibilitiesMosaic />
      <ExpandingInfrastructureStack />
      <SovereignBentoSection />
      <SecondaryCinemaAndCta />
    </>
  );
}
