import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import pepsiCo from "../../assets/clients/pepsi-co.png";
import alOthaim from "../../assets/clients/al-othaim.jpg";
import jeraisy from "../../assets/clients/jeraisy.jpg";
import fourSeason from "../../assets/clients/four-season.png";
import ayYemni from "../../assets/clients/ay-yemni.jpg";
import kingdomDates from "../../assets/clients/kingdom-dates.jpg";
import sakkan from "../../assets/clients/sakkan.jpg";
import intlRefreshments from "../../assets/clients/intl-refreshments.jpg";
import mohamed from "../../assets/clients/mohamed.jpg";
import alSahim from "../../assets/clients/al-sahim.jpg";
import abinJarallah from "../../assets/clients/abin-jarallah.jpg";
import alAyuni from "../../assets/clients/al-ayuni.jpg";
import alOwaida from "../../assets/clients/al-owaida.png";
import modernChemicals from "../../assets/clients/modern-chemicals.png";
import mosassa from "../../assets/clients/mosassa.jpg";
import mosassaGassim from "../../assets/clients/mosassa-gassim.jpg";
import mosassaDammam from "../../assets/clients/mosassa-dammam.jpg";
import saudiServices from "../../assets/clients/saudi-services.png";
import suleman from "../../assets/clients/suleman.jpg";
import alRashid from "../../assets/clients/al-rashid.jpg";
import arco from "../../assets/clients/arco.jpg";
import maharah from "../../assets/clients/maharah.jpg";

const partners = [
  { logo: pepsiCo, name: "Pepsi Co, Al-Riyadh" },
  { logo: alOthaim, name: "Al-Othaim Markets Co., Al-Riyadh" },
  { logo: jeraisy, name: "Jeraisy Group of Companies, Al-Riyadh" },
  { logo: fourSeason, name: "Four Season Hotel, Al-Riyadh" },
  { logo: ayYemni, name: "Al-Yemni Motors Co., Al-Riyadh" },
  { logo: kingdomDates, name: "Kingdom Dates, Al-Gassim" },
  { logo: sakkan, name: "Sakkan Al-Arabia Co. Ltd., Jeddah" },
  {
    logo: intlRefreshments,
    name: "International Refreshments Co. Ltd., Al-Riyadh",
  },
  { logo: mohamed, name: "Mohamed Abdul Aziz Al Rajhi" },
  { logo: alSahim, name: "Rajhi Al-Sahim Transport Co., Dammam" },
  {
    logo: abinJarallah,
    name: "A. Bin Jarallah Co. General Contracting & Maintenance Ltd., Al-Riyadh",
  },
  { logo: alAyuni, name: "Al-Ayuni Trading & Contracting Co., Al-Riyadh" },
  {
    logo: alOwaida,
    name: "Al-Owaida Co. for Trading & Contracting, Al-Riyadh",
  },
  { logo: modernChemicals, name: "Modern Chemicals & Services Co., Al-Riyadh" },
  {
    logo: mosassa,
    name: "Mosassa Al-Marhoual for Trading & Contracting, Al-Gassim",
  },
  { logo: mosassaGassim, name: "Mosassa Al-Wassal Est., Al-Gassim" },
  { logo: mosassaDammam, name: "Mosassa Ali A-Al-Khalifa Est., Dammam" },
  {
    logo: saudiServices,
    name: "Saudi Services for Electro Mechanical Works Co., Al-Riyadh",
  },
  {
    logo: suleman,
    name: "Suleman Al-Qadeebi Son’s Co. for Trading & Contracting, Al-Riyadh",
  },
  { logo: alRashid, name: "Al Rashid Trading & Contracting Company" },
  { logo: arco, name: "Arco Human Resources Company" },
  { logo: maharah, name: "Maharah Human Resources Company" },
];

const MotionHeading = motion.h2;
const MotionSlide = motion.div;

export default function ClientsCarousel() {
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

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2800,
    speed: 600,
    slidesToShow: getSlidesToShow(),
    slidesToScroll: getSlidesToShow(),
    rows: 2,
    adaptiveHeight: false,
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-12 py-12 md:py-16">
      <MotionHeading
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl lg:text-4xl font-bold text-blue-900 text-center mb-10 md:mb-12"
      >
        Trusted by Industry Leaders
      </MotionHeading>

      <div className="partners-carousel relative pb-16 md:pb-20">
        <Slider
          key={
            windowWidth < 768
              ? "mobile"
              : windowWidth < 1024
              ? "tablet"
              : "desktop"
          }
          {...sliderSettings}
        >
          {partners.map((partner, idx) => (
            <MotionSlide
              key={partner.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="px-0.5 sm:px-1 md:px-2 lg:px-3"
            >
              <div className="bg-white rounded-xl p-3 sm:p-4 md:p-5 lg:p-6 h-auto min-h-[140px] sm:min-h-[160px] md:h-44 lg:h-48 flex flex-col items-center justify-between py-4 sm:py-5 md:py-6 hover:shadow-xl hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center justify-center flex-1 w-full mb-2 sm:mb-3 md:mb-4 min-h-[60px] sm:min-h-[70px] md:min-h-[80px]">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-h-12 sm:max-h-14 md:max-h-16 lg:max-h-20 max-w-[90%] object-contain"
                    width="200"
                    height="80"
                    loading="lazy"
                  />
                </div>
                <p className="text-xs sm:text-sm md:text-sm text-gray-700 text-center font-medium leading-tight line-clamp-2 mt-auto">
                  {partner.name}
                </p>
              </div>
            </MotionSlide>
          ))}
        </Slider>
      </div>

      <style>
        {`
          .partners-carousel .slick-list {
            margin: 0 -0.125rem;
            overflow: hidden;
          }
          .partners-carousel .slick-slide > div {
            padding: 0.125rem;
          }
          @media (min-width: 640px) {
            .partners-carousel .slick-list {
              margin: 0 -0.25rem;
            }
            .partners-carousel .slick-slide > div {
              padding: 0.25rem;
            }
          }
          @media (min-width: 768px) {
            .partners-carousel .slick-list {
              margin: 0 -0.5rem;
            }
            .partners-carousel .slick-slide > div {
              padding: 0.5rem;
            }
          }
          @media (min-width: 1024px) {
            .partners-carousel .slick-list {
              margin: 0 -0.75rem;
            }
            .partners-carousel .slick-slide > div {
              padding: 0.5rem 0.75rem;
            }
          }
          .partners-carousel .slick-dots {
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
            .partners-carousel .slick-dots {
              bottom: -50px;
            }
          }
          .partners-carousel .slick-dots li {
            position: relative;
            display: inline-block;
            width: auto;
            height: auto;
            margin: 0 4px;
            padding: 0;
            cursor: pointer;
          }
          .partners-carousel .slick-dots li button {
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
          .partners-carousel .slick-dots li button:before {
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
          .partners-carousel .slick-dots li.slick-active button:before {
            opacity: 1;
            color: #1e40af;
          }
          .partners-carousel .slick-dots li button:hover:before,
          .partners-carousel .slick-dots li button:focus:before {
            opacity: 0.8;
            color: #1e40af;
          }
        `}
      </style>
    </div>
  );
}
