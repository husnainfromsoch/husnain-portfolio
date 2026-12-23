import Hero from "@/components/home/Hero";
import SkillsStrip from "@/components/home/SkillsStrip";
import SecondJob from "@/components/home/SecondJob";
import DayCompare from "@/components/home/DayCompare";
import Services from "@/components/home/Services";
import FeaturedWork from "@/components/home/FeaturedWork";
import Testimonials from "@/components/home/Testimonials";
import AboutPreview from "@/components/home/AboutPreview";
import NextSteps from "@/components/home/NextSteps";
import Faq from "@/components/home/Faq";
import ChatCta from "@/components/ChatCta";
import { homeChatCta } from "@/content/site";

/* The page tells one story: the problem → what changes → what I build →
   proof → who I am → what happens next.
   Testimonials only show quotes marked approved: true in src/content/site.ts */
export default function Home() {
  return (
    <>
      <Hero />
      <SkillsStrip />
      <SecondJob />
      <DayCompare />
      <Services />
      <FeaturedWork />
      <Testimonials />
      <AboutPreview />
      <NextSteps />
      <Faq />
      <ChatCta {...homeChatCta} />
    </>
  );
}
