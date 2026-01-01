import { motion } from "framer-motion";
import worker4 from "../../assets/worker4.jpg";

const MotionContainer = motion.div;

export default function VisionSection() {
  return (
    <MotionContainer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center"
    >
      <div className="order-2 md:order-1">
        <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-5 md:mb-6">
          Our Vision
        </h2>
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          At Julyal Corporation, our vision is to become the leading and most
          trusted manpower recruitment agency, recognized for our commitment to
          excellence, reliability, and ethical hiring practices. We aim to
          bridge the gap between global talent and employment opportunities in
          the Arab Gulf region by providing skilled and unskilled workers who
          contribute to the growth and success of businesses. Our goal is to
          create a future where job seekers can secure rewarding careers while
          employers can access a competent and dedicated workforce, fostering
          long-term professional relationships and economic development.
        </p>
      </div>
      <div className="relative order-1 md:order-2">
        <img
          src={worker4}
          alt="Mission"
          className="w-full rounded-2xl shadow-lg object-cover"
          width="800"
          height="600"
          loading="lazy"
        />
      </div>
    </MotionContainer>
  );
}
