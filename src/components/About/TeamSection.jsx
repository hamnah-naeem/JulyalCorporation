import { motion } from "framer-motion";
import { FaLinkedin } from "react-icons/fa";
import anwarImg from "../../assets/anwar-team.jpg";
import ziafatImg from "../../assets/ziafat-team.jpg";
import fahadImg from "../../assets/fahad-team.jpg";

const teamMembers = [
  {
    name: "Anwar Saeed Abbasi",
    position: "CEO",
    image: anwarImg,
    description:
      "A visionary leader with over 35 years of expertise, dedicated to connecting global talent with premier employers through quality and personalized service.",
    linkedin: "https://www.linkedin.com/in/anwar-saeed-abbasi-b66569338/",
  },
  {
    name: "Ziafat Ali Abbasi",
    position: "GCC Director",
    image: ziafatImg,
    description:
      "Provides strategic leadership and expert workforce management to ensure seamless operations and exceptional client satisfaction across the GCC region.",
    linkedin: null,
  },
  {
    name: "Fahad Anwar Abbasi",
    position: "Managing Director",
    image: fahadImg,
    description:
      "Expertly leads overseas recruitment operations, ensuring strong partnerships with global employers and delivering reliable, compliant workforce solutions for mutual success.",
    linkedin: "https://www.linkedin.com/in/fahad-anwar-abbasi-0a1933328/",
  },
];

const MotionContainer = motion.div;
const MotionCard = motion.div;

export default function TeamSection() {
  return (
    <MotionContainer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="text-center -mt-8 md:-mt-12"
    >
      <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-8">
        Our Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
        {teamMembers.map((member, idx) => (
          <MotionCard
            key={member.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
            className="bg-white rounded-2xl p-6 text-center border border-gray-100  hover:-translate-y-2 duration-300 transition-colors"
          >
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-48 object-contain rounded-md mb-4"
              width="300"
              height="192"
              loading="lazy"
            />
            <h3 className="text-2xl font-semibold text-gray-900 mb-1">
              {member.name}
            </h3>
            <p className="text-blue-600 font-medium mb-4">{member.position}</p>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              {member.description}
            </p>
            {member.linkedin !== null && (
              <div className="flex justify-center gap-6">
                <a
                  href={member.linkedin !== "#" ? member.linkedin : "#"}
                  target={member.linkedin !== "#" ? "_blank" : undefined}
                  rel={member.linkedin !== "#" ? "noreferrer" : undefined}
                >
                  <FaLinkedin className="w-6 h-6 text-blue-600 hover:text-blue-700 transition-colors" />
                </a>
              </div>
            )}
          </MotionCard>
        ))}
      </div>
    </MotionContainer>
  );
}
