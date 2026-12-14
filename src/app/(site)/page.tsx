import { Hero } from "@/components/home/hero";
import { TopicMarquee } from "@/components/home/topic-marquee";
import { ProfileSection } from "@/components/home/profile-section";
import { FeaturedMaterials } from "@/components/home/featured-materials";
import { SimulationTeaser } from "@/components/home/simulation-teaser";
import { ContactSection } from "@/components/home/contact-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TopicMarquee />
      <ProfileSection />
      <FeaturedMaterials />
      <SimulationTeaser />
      <ContactSection />
    </>
  );
}
