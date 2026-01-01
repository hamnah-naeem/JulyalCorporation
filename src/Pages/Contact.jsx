import ContactHero from "../components/Contact/ContactHero";
import ContactContent from "../components/Contact/ContactContent";
import ContactMap from "../components/Contact/ContactMap";

export default function ContactPage() {
  return (
    <section className="bg-white overflow-x-hidden">
      <ContactHero />
      <ContactContent />
      <ContactMap />
    </section>
  );
}
