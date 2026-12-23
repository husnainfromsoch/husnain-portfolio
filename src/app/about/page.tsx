import type { Metadata } from "next";
import { aboutPage, site } from "@/content/site";
import {
  AboutCta,
  AboutIntro,
  ExperienceBand,
  OutsideWork,
  PhotoTrio,
  StoryBand,
  WaysToWork,
} from "@/components/about/AboutSections";
import Process from "@/components/about/Process";

export const metadata: Metadata = {
  title: `About — ${site.brandFull}`,
  description: aboutPage.hero.intro,
};

export default function AboutPage() {
  return (
    <>
      <AboutIntro />
      <StoryBand />
      <PhotoTrio />
      <ExperienceBand />
      <OutsideWork />
      <WaysToWork />
      <Process />
      <AboutCta />
    </>
  );
}
