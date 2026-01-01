import ServicesHero from "../components/Services/ServicesHero";
import ServicesGrid from "../components/Services/ServicesGrid";

export default function Services() {
  return (
    <section className="bg-white overflow-x-hidden">
      <ServicesHero />
      <ServicesGrid />
    </section>
  );
}
