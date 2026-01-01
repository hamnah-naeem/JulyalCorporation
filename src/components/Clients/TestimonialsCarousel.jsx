import { motion } from "framer-motion";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const testimonials = [
  {
    client: "Al-Othaim Markets Co., Al-Riyadh, K.S.A.",
    feedback:
      "Julyal Corporation has been an exceptional partner in helping us meet our staffing requirements. With their comprehensive recruitment process, they have provided us with both skilled and unskilled workers who have consistently met our expectations. Their attention to detail and understanding of the local market dynamics have been key in ensuring that we get the right talent for our various needs. We are grateful for their professionalism, efficiency, and commitment to delivering quality manpower solutions, and we look forward to continuing our partnership with them.",
  },
  {
    client: "Jeraisy Group of Companies, Al-Riyadh, K.S.A.",
    feedback:
      "Jeraisy Group of Companies has been working closely with Julyal Corporation for our staffing needs, and we have been thoroughly impressed with their service. From the outset, they demonstrated a deep understanding of our business requirements and provided a seamless recruitment process. The workers they’ve supplied have consistently shown high levels of skill and professionalism, making it easier for us to manage large-scale projects without delay. Julyal’s team is responsive, efficient, and proactive in ensuring that all our manpower needs are met in a timely and cost-effective manner. We highly recommend them to any company looking for reliable recruitment solutions in the region.",
  },
  {
    client: "Tim Hortons, Al-Riyadh, K.S.A.",
    feedback:
      "Working with Julyal Corporation has been a pleasure. As a fast-paced business, we often need to quickly adjust our workforce to meet fluctuating demands, and Julyal has been there every step of the way. Their ability to provide both skilled and unskilled workers quickly and effectively has been invaluable in helping us maintain our high operational standards. The team at Julyal has always been responsive, taking the time to understand our specific staffing requirements and ensuring that we are matched with workers who fit seamlessly into our operations. We appreciate their professionalism and commitment to delivering quality.",
  },
];

function NextArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      type="button"
      aria-label="Next testimonial"
      className="absolute top-1/2 -right-14 lg:-right-16 transform -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-blue-900 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
    >
      <FaChevronRight className="w-4 h-4" />
    </button>
  );
}

function PrevArrow({ onClick }) {
  return (
    <button
      onClick={onClick}
      type="button"
      aria-label="Previous testimonial"
      className="absolute top-1/2 -left-14 lg:-left-16 transform -translate-y-1/2 hidden md:flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 bg-blue-900 text-white rounded-full shadow-lg hover:bg-blue-700 transition"
    >
      <FaChevronLeft className="w-4 h-4" />
    </button>
  );
}

const testimonialSettings = {
  dots: true,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 5000,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  nextArrow: <NextArrow />,
  prevArrow: <PrevArrow />,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        arrows: true,
        centerMode: false,
        centerPadding: "0px",
      },
    },
    {
      breakpoint: 768,
      settings: {
        arrows: false,
        centerMode: false,
        centerPadding: "0px",
      },
    },
  ],
};

const MotionHeading = motion.h2;
const MotionSlide = motion.div;

export default function TestimonialsCarousel() {
  return (
    <div className="bg-white pt-6 pb-16 md:pb-20 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <MotionHeading
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl lg:text-4xl font-bold text-blue-900 text-center mb-12 md:mb-16"
        >
          Project Reviews
        </MotionHeading>
        <div className="relative max-w-4xl mx-auto pb-16 md:pb-20">
          <Slider {...testimonialSettings}>
            {testimonials.map((t) => (
              <MotionSlide
                key={t.client}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="px-2 sm:px-4"
              >
                <div className="bg-white rounded-2xl p-8 sm:p-10 border border-gray-100 h-full flex flex-col justify-between">
                  <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                    {t.feedback}
                  </p>
                  <p className="text-blue-900 font-semibold text-lg sm:text-xl text-right">
                    {t.client}
                  </p>
                </div>
              </MotionSlide>
            ))}
          </Slider>
        </div>
      </div>
      <style>
        {`
          .slick-dots {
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
            .slick-dots {
              bottom: -50px;
            }
          }
          .slick-dots li {
            position: relative;
            display: inline-block;
            width: auto;
            height: auto;
            margin: 0 4px;
            padding: 0;
            cursor: pointer;
          }
          .slick-dots li button {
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
          .slick-dots li button:before {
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
          .slick-dots li.slick-active button:before {
            opacity: 1;
            color: #1e40af;
          }
          .slick-dots li button:hover:before,
          .slick-dots li button:focus:before {
            opacity: 0.8;
            color: #1e40af;
          }
        `}
      </style>
    </div>
  );
}
