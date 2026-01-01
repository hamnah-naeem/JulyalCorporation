import { motion } from "framer-motion";

const MotionH1 = motion.h1;
const MotionP = motion.p;

export default function ContactHero() {
  return (
    <div className="bg-gray-900 text-white pt-32 pb-16 md:pt-40 md:pb-20 px-6 sm:px-10 text-center">
      <MotionH1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
      >
        Get In Touch
      </MotionH1>
      <MotionP
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base sm:text-lg max-w-2xl mx-auto text-gray-400"
      >
        Ready to find the perfect talent for your organization? Reach out to our
        team today.
      </MotionP>
    </div>
  );
}
