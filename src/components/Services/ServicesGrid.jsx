import { motion } from "framer-motion";
import {
  FaUserTie,
  FaCheckCircle,
  FaClipboardList,
  FaUsers,
  FaPlaneDeparture,
  FaCogs,
} from "react-icons/fa";
import worker from "../../assets/worker.jpg";
import service1 from "../../assets/services/service1.jpg";
import service2 from "../../assets/services/service2.jpg";
import service3 from "../../assets/services/service3.jpg";
import service5 from "../../assets/services/service5.png";
import service6 from "../../assets/services/service6.jpg";

const services = [
  {
    title: "Overseas Recruitment",
    description:
      "Providing skilled, semi-skilled, and unskilled manpower to employers in Saudi Arabia and other Gulf regions.",
    icon: <FaUserTie className="text-blue-700 w-7 h-7" />,
    image: service1,
  },
  {
    title: "Screening & Selection",
    description:
      "Conducting thorough candidate screening and interviews to ensure the right match for client requirements.",
    icon: <FaCheckCircle className="text-green-700 w-7 h-7" />,
    image: service2,
  },
  {
    title: "Documentation & Visa Processing",
    description:
      "Assisting with all necessary paperwork, including visa applications, medical reports, and travel arrangements.",
    icon: <FaClipboardList className="text-purple-700 w-7 h-7" />,
    image: service3,
  },
  {
    title: "Workforce Solutions",
    description:
      "Offering tailored recruitment solutions for industries including construction, healthcare, hospitality, and more.",
    icon: <FaUsers className="text-orange-700 w-7 h-7" />,
    image: worker,
  },
  {
    title: "Pre-Departure Orientation",
    description:
      "Preparing candidates with cultural and professional training to ensure smooth transitions to their new roles.",
    icon: <FaPlaneDeparture className="text-teal-700 w-7 h-7" />,
    image: service5,
  },
  {
    title: "HR Consultancy",
    description:
      "Providing expert guidance to employers on workforce planning and compliance with labor laws.",
    icon: <FaCogs className="text-red-700 w-7 h-7" />,
    image: service6,
  },
];

const MotionCard = motion.div;

export default function ServicesGrid() {
  return (
    <div className="bg-white py-12 md:py-16 px-4 sm:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {services.map((service, idx) => (
            <MotionCard
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative bg-white border border-gray-100 rounded-2xl shadow-equal hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
            >
              <div className="h-52 sm:h-56 lg:h-60 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  width="400"
                  height="240"
                  loading="lazy"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="bg-blue-100 p-3 rounded-full">
                    {service.icon}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold text-gray-900">
                    {service.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  {service.description}
                </p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </div>
  );
}
