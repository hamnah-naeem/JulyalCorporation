import { motion } from "framer-motion";
import worker1 from "../../assets/worker1.jpg";

const MotionContainer = motion.div;

export default function MissionSection() {
  return (
    <MotionContainer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center"
    >
      <div className="relative">
        <img
          src={worker1}
          alt="Vision"
          className="w-full rounded-2xl shadow-lg object-cover"
          width="800"
          height="600"
          loading="lazy"
        />
      </div>
      <div>
        <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-5 md:mb-6">
          Our Mission
        </h2>
        <p className="text-base md:text-lg text-gray-700 leading-relaxed">
          Our mission at Julyal Corporation is to facilitate seamless and
          efficient recruitment solutions that meet the diverse workforce needs
          of the Arab Gulf countries. We are dedicated to sourcing, screening,
          and placing skilled and unskilled workers in industries that require
          reliable manpower. Through our transparent and professional approach,
          we ensure fair employment opportunities for job seekers while helping
          businesses thrive with qualified personnel. We prioritize integrity,
          efficiency, and client satisfaction, striving to build a reputation as
          a dependable partner in the recruitment industry. By continuously
          improving our processes and expanding our network, we aim to provide
          long-term career growth opportunities and contribute to economic
          progress in the regions we serve.
        </p>
      </div>
    </MotionContainer>
  );
}
