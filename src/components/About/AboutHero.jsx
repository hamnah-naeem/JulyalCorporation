import { motion } from "framer-motion";

const MotionH1 = motion.h1;

export default function AboutHero() {
  return (
    <div className="bg-gray-900 text-white pt-32 pb-16 md:pt-40 md:pb-20 px-6 sm:px-10 text-center">
      <MotionH1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6"
      >
        About Julyal Corporation
      </MotionH1>
      <p className="max-w-2xl sm:max-w-3xl mx-auto text-base sm:text-lg text-gray-400 leading-relaxed">
        Overseas Employment Promoters - Manpower Providers
        <br />
        License No. MPD 2053/RWP
      </p>
    </div>
  );
}
