import ClientsHero from "../components/Clients/ClientsHero";
import ClientsCarousel from "../components/Clients/ClientsCarousel";
import TestimonialsCarousel from "../components/Clients/TestimonialsCarousel";

export default function ClientsPage() {
  return (
    <section className="bg-white overflow-x-hidden">
      <ClientsHero />
      <ClientsCarousel />
      <TestimonialsCarousel />
    </section>
  );
}
