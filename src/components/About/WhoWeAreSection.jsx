import { motion } from "framer-motion";

const MotionContainer = motion.div;
const MotionTextWrapper = motion.div;

export default function WhoWeAreSection() {
  return (
    <MotionContainer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
    >
      <MotionTextWrapper
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-5 md:mb-6">
          Who Are We?
        </h2>
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          As a leading recruitment agency,{" "}
          <span className="font-semibold text-gray-900">
            {" "}
            Julyal Corporation
          </span>{" "}
          was established in
          <span className="font-semibold text-gray-900"> 2001</span> with the
          goal of providing
          <span className="font-semibold text-gray-900">
            {" "}
            top-quality manpower
          </span>{" "}
          to meet the growing demands of the Middle East, particularly Saudi
          Arabia. Over the years, we have gained invaluable experience and
          developed an in-depth understanding of the evolving recruitment needs
          across various industries.
        </p>
        <p className="mt-4 text-base md:text-lg text-gray-700 leading-relaxed">
          Today,{" "}
          <span className="font-semibold text-gray-900">
            Julyal Corporation
          </span>{" "}
          stands as a prominent player in the recruitment sector, having
          successfully placed
          <span className="font-semibold text-gray-900">
            {" "}
            thousands of skilled and unskilled workers{" "}
          </span>
          with top-tier organizations. Pakistan is rich in human capital, and we
          are committed to finding and delivering the best talent for every job,
          from highly skilled professionals to laborers, across more than{" "}
          <span className="font-semibold text-gray-900">
            50 major companies.
          </span>
        </p>
        <p className="mt-4 text-base md:text-lg text-gray-700 leading-relaxed">
          Our expertise and reputation as a reliable recruitment partner make us
          the preferred choice for organizations seeking dedicated and qualified
          candidates.
        </p>
      </MotionTextWrapper>
    </MotionContainer>
  );
}
