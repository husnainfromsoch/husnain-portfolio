import type { Metadata } from "next";
import { aboutPage, site } from "@/content/site";
import {
  AboutIntro,
  ExperienceBand,
  OutsideWork,
  PhotoTrio,
  StoryBand,
  WaysToWork,
} from "@/components/about/AboutSections";
import Process from "@/components/about/Process";
import ChatCta from "@/components/ChatCta";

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
      <ChatCta
        headingStart={aboutPage.chatCta.headingStart}
        headingAccent={aboutPage.chatCta.headingAccent}
        text={aboutPage.chatCta.text}
        secondary={aboutPage.chatCta.secondary}
      />
    </>
  );
}
