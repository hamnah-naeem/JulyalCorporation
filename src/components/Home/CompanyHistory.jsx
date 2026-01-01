import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import constructionWorker from "../../assets/arabic-workers1.png";

const companyHighlights = [
  {
    id: 1,
    text: (
      <>
        Established in <span className="font-semibold text-gray-900">2001</span>
        ,{" "}
        <span className="font-semibold text-gray-900">Julyal Corporation</span>{" "}
        has built a distinguished track record in human resources and workforce
        solutions across the Middle East.
      </>
    ),
  },
  {
    id: 2,
    text: (
      <>
        Recognized as a premier overseas employment agency, delivering rapid and
        reliable staffing solutions for multinational corporations and
        large-scale enterprises.
      </>
    ),
  },
  {
    id: 3,
    text: (
      <>
        Comprehensive vetting ensures only the most qualified professionals are
        matched with positions aligned to their skills, resulting in successful
        long-term placements.
      </>
    ),
  },
  {
    id: 4,
    text: (
      <>
        A dedicated team of recruitment specialists at{" "}
        <span className="font-semibold text-gray-900">Julyal Corporation</span>{" "}
        maintains transparent communication and provides personalized support
        throughout the hiring process.
      </>
    ),
  },
  {
    id: 5,
    text: (
      <>
        Comprehensive pre-departure orientation and professional development
        programs equip candidates with the knowledge and cultural awareness
        needed for international work environments.
      </>
    ),
  },
];

const MotionHeading = motion.h2;
const MotionImage = motion.div;
const MotionHighlight = motion.div;
const MotionTextBlock = motion.div;

export default function CompanyHistory() {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Left Side - Image */}
          <MotionImage
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative rounded-xl overflow-hidden shadow-lg"
          >
            <img
              src={constructionWorker}
              alt="Construction worker"
              className="w-full h-[400px] md:h-[500px] lg:h-[600px] object-cover"
              width="800"
              height="600"
              loading="lazy"
            />
          </MotionImage>

          {/* Right Side - Title and Text */}
          <MotionTextBlock
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Main Title */}
            <MotionHeading
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-900 mb-6 md:mb-8"
            >
              Supplying Manpower Since 2001
            </MotionHeading>

            {/* Bullet Points with Checkmarks */}
            <div className="space-y-4 md:space-y-5">
              {companyHighlights.map((highlight, idx) => (
                <MotionHighlight
                  key={highlight.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3 md:gap-4"
                >
                  <FaCheckCircle className="text-blue-900 text-xl md:text-2xl flex-shrink-0 mt-1" />
                  <p className="text-gray-700 text-base md:text-lg leading-relaxed">
                    {highlight.text}
                  </p>
                </MotionHighlight>
              ))}
            </div>
          </MotionTextBlock>
        </div>
      </div>
    </section>
  );
}
