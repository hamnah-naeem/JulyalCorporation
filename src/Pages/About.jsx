import AboutHero from "../components/About/AboutHero";
import WhoWeAreSection from "../components/About/WhoWeAreSection";
import VisionSection from "../components/About/VisionSection";
import MissionSection from "../components/About/MissionSection";
import WhyPartnerSection from "../components/About/WhyPartnerSection";
import TeamSection from "../components/About/TeamSection";

export default function AboutUsPage() {
  return (
    <section className="bg-white overflow-x-hidden">
      <AboutHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 md:py-20 space-y-16 md:space-y-24">
        <WhoWeAreSection />
        <VisionSection />
        <MissionSection />
        <WhyPartnerSection />
        <TeamSection />
      </div>
    </section>
  );
}
