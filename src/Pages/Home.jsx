import HeroSection from "../components/Home/HeroSection";
import TrustedPartners from "../components/Home/TrustedPartners";
import OurServices from "../components/Home/OurServices";
import CompanyHistory from "../components/Home/CompanyHistory";
import ExportTalent from "../components/Home/ExportTalent";
import WhyWorkWithUs from "../components/Home/WhyWorkWithUs";
import RecruitmentProcess from "../components/Home/RecruitmentProcess";

export default function Home() {
  return (
    <main className="pt-20 overflow-x-hidden">
      {" "}
      {/* pt-20 so header doesn’t overlap */}
      <HeroSection />
      <TrustedPartners />
      <OurServices />
      <CompanyHistory />
      <ExportTalent />
      {/* <WhyWorkWithUs /> */}
      <RecruitmentProcess />
    </main>
  );
}
