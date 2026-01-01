import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-10 pb-6">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-3">
              Julyal Corporation
            </h2>
            <p className="text-gray-400 text-sm mb-3 max-w-md">
              Connecting skilled talent with international opportunities.
              Trusted recruitment partner in the Gulf region.
            </p>
            <div className="mb-4">
              <p className="text-blue-400 font-medium text-sm">
                Overseas Employment Promoter
              </p>
              <p className="text-gray-400 text-xs">License No. MPD/2053/RWP</p>
            </div>

            {/* Social Media Links */}
            <div className="flex space-x-3">
              <a
                href="https://www.linkedin.com/company/julyal-corporation-overseas-employment-promoter/"
                className="bg-gray-800 hover:bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <FaLinkedin className="text-white text-sm" />
              </a>
              <a
                href="https://www.facebook.com/share/19zLGYexVr/"
                className="bg-gray-800 hover:bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <FaFacebook className="text-white text-sm" />
              </a>

              <a
                href="https://www.instagram.com/julyal_corporation?igsh=d3B2Mzh1ZGltdXVl"
                className="bg-gray-800 hover:bg-blue-600 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              >
                <FaInstagram className="text-white text-sm" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-start gap-3">
                <div className="bg-blue-500/10 p-1.5 rounded-full mt-0.5">
                  <FaEnvelope className="w-3 h-3 text-blue-400" />
                </div>
                <div className="text-sm">
                  <span className="block">julyal_corp@yahoo.com</span>
                  <span className="block">hr.julyalcorp@yahoo.com</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-blue-500/10 p-1.5 rounded-full mt-0.5">
                  <FaPhone className="w-3 h-3 text-blue-400" />
                </div>
                <div className="text-sm">
                  <span className="block">
                     +92 3378341234
                     <br />
                     +92 3015665255 
                     <br />
                     +92 3459104711
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-blue-500/10 p-1.5 rounded-full mt-0.5">
                  <FaMapMarkerAlt className="w-3 h-3 text-blue-400" />
                </div>
                <div className="text-sm">
                  <span>1st Floor, Paris Plaza, Opposite Old Jannat Mall,</span>
                  <span className="block">
                    Commercial Market, Satellite Town,
                  </span>
                  <span className="block">Rawalpindi, Pakistan</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/about"
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="/clients"
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Our Clients
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-400 hover:text-white transition-colors duration-200 text-sm flex items-center"
                >
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2"></span>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <div className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Julyal Corporation. All rights
            reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
