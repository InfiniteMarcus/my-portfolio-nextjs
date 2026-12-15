import { HeroSection } from "../../sections/HeroSection";
import { FeaturedProjectsSection } from "../../sections/FeaturedProjectsSection";
import { ExperienceSection } from "../../sections/ExperienceSection";
import { EventsHighlightSection } from "../../sections/EventsHighlightSection";
import { SkillsSection } from "../../sections/SkillsSection";
import { ContactSection } from "../../sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProjectsSection />
      <ExperienceSection />
      <EventsHighlightSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
