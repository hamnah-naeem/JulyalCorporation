import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import professionalWorker from "../../assets/hero-arabic.png";

export default function HeroSection() {
  return (
    <section className="relative flex flex-col lg:flex-row min-h-[560px] md:min-h-[640px] lg:h-[75vh] overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      {/* Left Content */}
      <div className="flex-1 flex items-center justify-center lg:justify-start px-6 sm:px-8 lg:px-12 text-white pt-18 pb-16 md:pt-8 md:pb-20 lg:pt-4 lg:pb-0">
        <div className="max-w-xl md:max-w-2xl text-center lg:text-left space-y-6">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
            Overseas Employment Promoters
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-yellow-400">
            License No. MPD/2053/RWP
          </h2>

          <p className="text-lg sm:text-xl text-white font-medium leading-relaxed">
            Trusted recruitment agency connecting Pakistan's finest talent with
            exceptional opportunities across the Middle East since 2001.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 backdrop-blur-sm">
              <p className="text-2xl md:text-3xl font-bold text-white">25+</p>
              <p className="mt-1 text-xs text-blue-200 uppercase tracking-wider">
                Years
                <br className="md:hidden" />
                <span className="hidden md:inline"> </span>Experience
              </p>
            </div>
            <div className="bg-white/5 p-5 rounded-xl text-center border border-white/10 backdrop-blur-sm">
              <p className="text-2xl md:text-3xl font-bold text-white">55K+</p>
              <p className="mt-1 text-xs text-blue-200 uppercase tracking-wider">
                Professionals Placed
              </p>
            </div>
          </div>
          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link
              to="/services"
              className="relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-8 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              Our Services
            </Link>
            <Link
              to="/contact"
              className="relative bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3.5 px-8 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-2xl transform hover:-translate-y-0.5 hover:scale-[1.02]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Right Curved Image */}
      <div className="hidden lg:block relative flex-1 h-full">
        <img
          src={professionalWorker}
          alt="Professional worker"
          className="w-full h-full object-cover clip-curve"
          width="800"
          height="600"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-blue-900/40 to-transparent"></div>

        {/* Badge */}
        <div className="absolute bottom-8 right-8 bg-white/95 text-slate-900 py-2.5 px-5 rounded-lg shadow-lg">
          <p className="text-sm font-semibold">Since 2001</p>
        </div>
      </div>

      <style>{`
        .clip-curve {
          clip-path: ellipse(100% 100% at 100% 50%);
        }
      `}</style>
    </section>
  );
}
