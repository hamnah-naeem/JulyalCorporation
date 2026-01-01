import { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

import abinJarallah from "../../assets/clients/abin-jarallah.jpg";
import alAyuni from "../../assets/clients/al-ayuni.jpg";
import alOthaim from "../../assets/clients/al-othaim.jpg";
import alOwaida from "../../assets/clients/al-owaida.png";
import alRashid from "../../assets/clients/al-rashid.jpg";
import alRiyadh from "../../assets/clients/al-riyadh.png";
import alSahim from "../../assets/clients/al-sahim.jpg";
import ayYemni from "../../assets/clients/ay-yemni.jpg";
import fourSeason from "../../assets/clients/four-season.png";
import intlRefreshments from "../../assets/clients/intl-refreshments.jpg";
import jeraisy from "../../assets/clients/jeraisy.jpg";
import kingdomDates from "../../assets/clients/kingdom-dates.jpg";
import modernChemicals from "../../assets/clients/modern-chemicals.png";
import mohamed from "../../assets/clients/mohamed.jpg";
import mosassaDammam from "../../assets/clients/mosassa-dammam.jpg";
import mosassaGassim from "../../assets/clients/mosassa-gassim.jpg";
import mosassa from "../../assets/clients/mosassa.jpg";
import pepsiCo from "../../assets/clients/pepsi-co.png";
import sakkan from "../../assets/clients/sakkan.jpg";
import saudiServices from "../../assets/clients/saudi-services.png";
import suleman from "../../assets/clients/suleman.jpg";
import arco from "../../assets/clients/arco.jpg";
import maharah from "../../assets/clients/maharah.jpg";

const partners = [
  {
    logo: abinJarallah,
    name: "A.Bin Jarallah Co, General Contracting & Maintenance Ltd. Al-Riyadh",
  },
  { logo: alAyuni, name: "Al-Ayuni Trading & Contracting Co. Al-Riyadh," },
  { logo: alOthaim, name: "Al-Othaim Markets Co. Al-Riyadh" },
  {
    logo: alOwaida,
    name: "Al-Owaida Co. for Trading & Contracting, Al-Riyadh",
  },
  { logo: alRashid, name: "Al Rashid Industrial Company" },
  { logo: alRiyadh, name: "Al Riyadh K.S.A" },
  { logo: alSahim, name: "Rajhi Al-Sahim Transport Co. Dammam" },
  { logo: ayYemni, name: "Al-Yemni Motors Co. Al-Riyadh" },
  { logo: fourSeason, name: "Four Season Hotel, Al-Riyadh" },
  { logo: intlRefreshments, name: "International Refreshments Company Ltd." },
  { logo: jeraisy, name: "Jeraisy Group of Companies, Al-Riyadh" },
  { logo: kingdomDates, name: "Kingdom Dates, Al-Gassim" },
  {
    logo: modernChemicals,
    name: "Modern Chemicals & Services Company, Al-Riyadh",
  },
  { logo: mohamed, name: "Mohamed Abdul Aziz Al Rajhi" },
  { logo: mosassaDammam, name: "Mosassa Ali A-Al-Khalifa Est. Dammam" },
  { logo: mosassaGassim, name: "Mosassa Al-Wassal Est. Al-Gassim" },
  {
    logo: mosassa,
    name: "Mosassa Al-Marhoual for Trading & Contracting, Al-Gassim",
  },
  { logo: pepsiCo, name: "Pepsi Co Al-Riyadh" },
  { logo: sakkan, name: "Sakkan Al-Arabia Co. Ltd. Jeddah" },
  {
    logo: saudiServices,
    name: "Saudi Services for Electro Mechanical works Co. Al-Riyadh",
  },
  {
    logo: suleman,
    name: "Suleman Al-Qadeebi Son's Co. for Trading & Contracting Al-Riyadh",
  },
  { logo: arco, name: "Arco Human Resources Company" },
  { logo: maharah, name: "Maharah Human Resources Company" },
];
export default function TrustedPartners() {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1920
  );

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getSlidesToShow = () => {
    if (windowWidth < 768) return 2;
    if (windowWidth < 1024) return 3;
    if (windowWidth < 1400) return 4;
    return 5;
  };

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 800,
    slidesToShow: getSlidesToShow(),
    slidesToScroll: getSlidesToShow(),
    rows: 2,
    adaptiveHeight: false,
  };

  return (
    <section className="bg-white py-14 md:py-18">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
          >
            Trusted by Leading Companies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-700 max-w-2xl mx-auto"
          >
            We proudly partner with top organizations across the Middle East,
            delivering exceptional talent solutions
          </motion.p>
        </div>

        {/* Logo Carousel */}
        <div className="relative pb-16 md:pb-20">
          <Slider
            key={
              windowWidth < 768
                ? "mobile"
                : windowWidth < 1024
                ? "tablet"
                : "desktop"
            }
            {...settings}
            className="partners-slider"
          >
            {partners.map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="px-0.5 sm:px-1 md:px-2 lg:px-3 focus:outline-none"
              >
                <div className="bg-white rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 h-auto min-h-[140px] sm:min-h-[160px] md:h-44 lg:h-48 flex flex-col items-center justify-between py-4 sm:py-5 md:py-6 transition-all duration-300 hover:shadow-xl border-2 border-transparent hover:scale-105">
                  <div className="flex items-center justify-center flex-1 w-full mb-2 sm:mb-3 md:mb-4 min-h-[60px] sm:min-h-[70px] md:min-h-[80px]">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-12 sm:max-h-14 md:max-h-16 lg:max-h-20 max-w-[90%] object-contain transition-all duration-300 hover:grayscale-0"
                      width="200"
                      height="80"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs sm:text-sm md:text-sm text-gray-700 font-medium text-center leading-tight line-clamp-2 mt-auto">
                    {partner.name}
                  </p>
                </div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </div>
      <style>
        {`
          .partners-slider .slick-list {
            overflow: hidden;
            margin: 0 -0.125rem;
          }
          .partners-slider .slick-slide > div {
            padding: 0.125rem;
          }
          @media (min-width: 640px) {
            .partners-slider .slick-list {
              margin: 0 -0.25rem;
            }
            .partners-slider .slick-slide > div {
              padding: 0.25rem;
            }
          }
          @media (min-width: 768px) {
            .partners-slider .slick-list {
              margin: 0 -0.5rem;
            }
            .partners-slider .slick-slide > div {
              padding: 0.5rem;
            }
          }
          @media (min-width: 1024px) {
            .partners-slider .slick-list {
              margin: 0 -0.75rem;
            }
            .partners-slider .slick-slide > div {
              padding: 0.5rem 0.75rem;
            }
          }
          .partners-slider .slick-dots {
            display: block !important;
            position: absolute;
            bottom: -40px;
            width: 100%;
            margin: 0;
            padding: 0;
            list-style: none;
            text-align: center;
          }
          @media (min-width: 768px) {
            .partners-slider .slick-dots {
              bottom: -50px;
            }
          }
          .partners-slider .slick-dots li {
            position: relative;
            display: inline-block;
            width: auto;
            height: auto;
            margin: 0 4px;
            padding: 0;
            cursor: pointer;
          }
          .partners-slider .slick-dots li button {
            font-size: 0;
            line-height: 0;
            display: block;
            width: 10px;
            height: 10px;
            padding: 0;
            cursor: pointer;
            color: transparent;
            border: 0;
            outline: none;
            background: transparent;
          }
          .partners-slider .slick-dots li button:before {
            font-size: 10px;
            line-height: 10px;
            position: absolute;
            top: 0;
            left: 0;
            width: 10px;
            height: 10px;
            content: '•';
            text-align: center;
            opacity: 0.5;
            color: #1e40af;
          }
          .partners-slider .slick-dots li.slick-active button:before {
            opacity: 1;
            color: #1e40af;
          }
          .partners-slider .slick-dots li button:hover:before,
          .partners-slider .slick-dots li button:focus:before {
            opacity: 0.8;
            color: #1e40af;
          }
        `}
      </style>
    </section>
  );
}
