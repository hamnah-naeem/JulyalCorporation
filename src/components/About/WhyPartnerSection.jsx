import { motion } from "framer-motion";
import {
  FaHandshake,
  FaGlobe,
  FaUserTie,
  FaChartLine,
  FaClock,
} from "react-icons/fa";
import worker from "../../assets/worker.jpg";

const highlights = [
  {
    id: 1,
    icon: <FaHandshake className="text-blue-800 text-2xl" />,
    text: "Trusted Partnership",
  },
  {
    id: 2,
    icon: <FaGlobe className="text-blue-800 text-2xl" />,
    text: "Gulf Network",
  },
  {
    id: 3,
    icon: <FaUserTie className="text-blue-800 text-2xl" />,
    text: "Skilled & Unskilled Talent",
  },
  {
    id: 4,
    icon: <FaChartLine className="text-blue-800 text-2xl" />,
    text: "Business Growth",
  },
  {
    id: 5,
    icon: <FaClock className="text-blue-800 text-2xl" />,
    text: "Hassle-Free Process",
  },
];

const MotionTextBlock = motion.div;
const MotionHighlight = motion.div;
const MotionImageWrapper = motion.div;
const MotionBadge = motion.div;

export default function WhyPartnerSection() {
  return (
    <section className="bg-white -mt-4 md:-mt-6 pb-8 md:pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
        <MotionTextBlock
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Why Partner with{" "}
            <span className="text-blue-900">Julyal Corporation?</span>
          </h2>
          <p className="mt-4 text-base md:text-lg text-gray-700 leading-relaxed">
            Julyal Corporation means partnering with a trusted recruitment
            agency that understands the needs of both employers and job seekers.
            With our extensive network across the Gulf region, we connect
            businesses with skilled and unskilled workers who meet the highest
            industry standards.
          </p>
          <p className="mt-4 mb-6 text-base md:text-lg text-gray-700 leading-relaxed">
            Our expert team ensures that the hiring process is efficient,
            hassle-free, and aligned with your requirements. Whether you are a
            job seeker or an employer, we are committed to delivering solutions
            that support your growth and success.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <MotionHighlight
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="flex items-center gap-3"
              >
                {item.icon}
                <span className="text-gray-800 font-medium">{item.text}</span>
              </MotionHighlight>
            ))}
          </div>
        </MotionTextBlock>

        <MotionImageWrapper
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.25 }}
          className="relative"
        >
          <img
            src={worker}
            alt="Why Work With Us"
            className="rounded-2xl shadow-lg object-cover w-full h-[320px] sm:h-[420px] lg:h-[500px]"
            width="800"
            height="500"
            loading="lazy"
          />
          <MotionBadge
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="absolute right-4 bottom-4 md:right-6 md:bottom-6 lg:-right-6 lg:-bottom-6 bg-blue-800 text-white px-5 py-3 sm:px-6 sm:py-4 rounded-xl shadow-lg"
          >
            <h4 className="text-xl font-bold">25+ Years</h4>
            <p className="text-sm">Recruitment Excellence</p>
          </MotionBadge>
        </MotionImageWrapper>
      </div>
    </section>
  );
}
