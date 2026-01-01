import { motion } from "framer-motion";
import saudiArabiaFlag from "../../assets/flags/saudi-arabia.png";
import uaeFlag from "../../assets/flags/uae.png";
import qatarFlag from "../../assets/flags/qatar.png";
import omanFlag from "../../assets/flags/oman.png";

const countries = [
  { id: 1, name: "Saudi Arabia", flag: saudiArabiaFlag },
  { id: 2, name: "United Arab Emirates", flag: uaeFlag },
  { id: 3, name: "Qatar", flag: qatarFlag },
  { id: 4, name: "Oman", flag: omanFlag },
];

const MotionHeading = motion.h2;
const MotionParagraph = motion.p;
const MotionCard = motion.div;

export default function ExportTalent() {
  return (
    <section className="relative py-12 md:py-8 bg-white overflow-hidden">
      {/* Subtle World Map Background */}
      <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-cover"></div>

      <div className="relative container mx-auto text-center px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <MotionHeading
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
          >
            Exporting Talent
          </MotionHeading>
          <MotionParagraph
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto"
          >
            Serving top destinations in the Gulf region with skilled manpower.
          </MotionParagraph>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-5xl lg:max-w-6xl mx-auto">
          {countries.map((country, idx) => (
            <MotionCard
              key={country.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="bg-white/80 backdrop-blur-md rounded-xl transition-all duration-300 p-6 flex flex-col items-center border border-gray-200"
            >
              {/* Flag */}
              <img
                src={country.flag}
                alt={country.name}
                className="w-28 h-20 sm:w-32 object-cover rounded-md border border-gray-300"
                width="128"
                height="80"
                loading="lazy"
              />

              {/* Country Name */}
              <h3 className="mt-6 text-lg font-semibold text-gray-900">
                {country.name}
              </h3>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
