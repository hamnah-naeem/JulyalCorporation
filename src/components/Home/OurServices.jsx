import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaSearch,
  FaFileAlt,
  FaUsers,
  FaPlaneDeparture,
  FaBuilding,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Overseas Recruitment",
    icon: <FaBriefcase className="h-8 w-8 text-blue-600" />,
    desc: "Reliable overseas recruitment solutions tailored to your organizational needs.",
  },
  {
    id: 2,
    title: "Screening & Selection",
    icon: <FaSearch className="h-8 w-8 text-blue-600" />,
    desc: "Thorough screening and selection to ensure the best candidates for your team.",
  },
  {
    id: 3,
    title: "Documentation & Visa Processing",
    icon: <FaFileAlt className="h-8 w-8 text-blue-600" />,
    desc: "Complete assistance with legal documentation and smooth visa processing.",
  },
  {
    id: 4,
    title: "Workforce Solutions",
    icon: <FaUsers className="h-8 w-8 text-blue-600" />,
    desc: "Providing workforce solutions for diverse industries and business needs.",
  },
  {
    id: 5,
    title: "Pre-Departure Orientation",
    icon: <FaPlaneDeparture className="h-8 w-8 text-blue-600" />,
    desc: "Guiding candidates with orientation before departure for smooth onboarding.",
  },
  {
    id: 6,
    title: "HR Consultancy",
    icon: <FaBuilding className="h-8 w-8 text-blue-600" />,
    desc: "Expert HR consultancy to optimize your recruitment and workforce management.",
  },
];

const MotionHeading = motion.h2;
const MotionCard = motion.div;

export default function ServicesSection() {
  return (
    <section className="bg-white py-2 md:py-8">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-8 md:mb-10">
          <MotionHeading
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl lg:text-4xl font-bold text-blue-900 mb-4 md:mb-6"
          >
            Our Services
          </MotionHeading>
        </div>

        {/* Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <MotionCard
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-xl p-8 transition-all duration-300 border border-gray-100 hover:border-blue-200 flex flex-col items-center text-center group"
            >
              <div className="bg-blue-50 p-4 rounded-full mb-6 flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-blue-700 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
