import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaClipboardList,
  FaUsers,
  FaDatabase,
  FaSearch,
  FaPhone,
  FaClipboardCheck,
  FaUserCheck,
  FaHeartbeat,
  FaPassport,
  FaPlane,
  FaChartLine,
} from "react-icons/fa";

const processes = [
  {
    id: 1,
    title: "Recruiter Request",
    description: "Client submits manpower requirements and job specifications",
    icon: <FaClipboardList className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 2,
    title: "HR Department Review",
    description: "Julyal Corporation HR team analyzes recruitment strategy",
    icon: <FaUsers className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 3,
    title: "Candidates Database",
    description: "Access our extensive database of pre-screened candidates",
    icon: <FaDatabase className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 4,
    title: "Searching & Shortlisting",
    description: "Comprehensive search and meticulous shortlisting",
    icon: <FaSearch className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 5,
    title: "Availability Check",
    description: "Verification of candidate availability and screening",
    icon: <FaPhone className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 6,
    title: "Tests & Interviews",
    description: "Rigorous testing and interviews by our experts",
    icon: <FaClipboardCheck className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 7,
    title: "Approved Candidates",
    description: "Presentation of thoroughly vetted candidates",
    icon: <FaUserCheck className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 8,
    title: "Medical Tests/GCC",
    description: "Medical examinations/GCC compliance verification",
    icon: <FaHeartbeat className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 9,
    title: "Visa Processing",
    description: "Efficient handling of visa documentation",
    icon: <FaPassport className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 10,
    title: "Ticketing",
    description: "Arrangement of travel and accommodation",
    icon: <FaPlane className="w-5 h-5 text-gray-700" />,
  },
  {
    id: 11,
    title: "Deployment",
    description: "Ongoing support and follow-up for deployment",
    icon: <FaChartLine className="w-5 h-5 text-gray-700" />,
  },
];

const MotionHeading = motion.h2;
const MotionStep = motion.div;
const MotionProgress = motion.div;
const MotionCTA = motion.div;

export default function RecruitmentProcess() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <MotionHeading
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-blue-900 mb-4"
          >
            Our Recruitment Process
          </MotionHeading>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 top-20 bottom-20 w-0.5 bg-gradient-to-b from-gray-200 to-gray-100 hidden lg:block"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {processes.map((process, index) => (
              <MotionStep
                key={process.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative group ${
                  index % 2 === 0 ? "lg:pr-8" : "lg:pl-8 lg:col-start-2"
                }`}
                onMouseEnter={() => {
                  if (window.innerWidth >= 768) {
                    setActiveStep(process.id);
                  }
                }}
                onMouseLeave={() => {
                  if (window.innerWidth >= 768) {
                    setActiveStep(1);
                  }
                }}
              >
                <div
                  className={`absolute top-10 w-8 h-0.5 bg-gray-300 hidden lg:block ${
                    index % 2 === 0 ? "right-0" : "left-0"
                  }`}
                ></div>

                <div
                  className={`absolute top-5 left-5 w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white z-10 lg:top-8 lg:w-7 lg:h-7 ${
                    index % 2 === 0
                      ? "lg:-right-3.5 lg:left-auto"
                      : "lg:-left-3.5"
                  } bg-blue-600 shadow-md ${
                    activeStep === process.id
                      ? "md:bg-blue-600 md:shadow-md"
                      : "md:bg-gray-500 md:shadow-none"
                  }`}
                >
                  {process.id}
                </div>

                <div
                  className={`bg-white rounded-lg p-5 pt-8 border transition-all duration-300 border-gray-200 ${
                    activeStep === process.id
                      ? "md:border-blue-300 md:shadow-md"
                      : "md:hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 bg-blue-100 ${
                        activeStep === process.id
                          ? "md:bg-blue-100"
                          : "md:bg-gray-100"
                      }`}
                    >
                      {React.cloneElement(process.icon, {
                        className: `w-5 h-5 text-blue-600 ${
                          activeStep === process.id
                            ? "md:text-blue-600"
                            : "md:text-gray-700"
                        }`,
                      })}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full text-blue-700 bg-blue-50 ${
                            activeStep === process.id
                              ? "md:text-blue-700 md:bg-blue-50"
                              : "md:text-gray-600 md:bg-gray-100"
                          }`}
                        >
                          STEP {process.id}
                        </span>
                      </div>
                      <h3
                        className={`text-base font-semibold mb-2 text-blue-800 ${
                          activeStep === process.id
                            ? "md:text-blue-800"
                            : "md:text-gray-800"
                        }`}
                      >
                        {process.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {process.description}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionStep>
            ))}
          </div>
        </div>

        {/* Progress Indicator */}
        <MotionProgress
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:block mt-12 bg-gray-50 rounded-lg p-5 border border-gray-200"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">
              Process Completion
            </span>
            <span className="text-sm font-semibold text-blue-700">
              Step {activeStep} of 11
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(activeStep / 11) * 100}%` }}
            ></div>
          </div>
        </MotionProgress>

        {/* Call to Action */}
        <MotionCTA
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="bg-white rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Begin Your Recruitment Journey
            </h3>
            <a
              href="/contact"
              className="bg-blue-900 hover:bg-blue-700 text-white font-medium py-2.5 px-6 rounded-lg transition-colors duration-300 text-sm inline-block"
            >
              Get In Touch
            </a>
          </div>
        </MotionCTA>
      </div>
    </section>
  );
}
