import { motion } from "framer-motion";

const MotionContainer = motion.div;

export default function ContactMap() {
  return (
    <MotionContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="w-full h-[280px] border-t border-gray-200"
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.785659150046!2d73.06834257541826!3d33.63679917331622!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6fb62a6a51fd51eb%3A0xea1add2093d00d4f!2sJulyal%20Corporation%20%7C%20Overseas%20Employment%20Promoters%20%7C%20Leading%20Recruitment%20Agency%20in%20Pakistan!5e0!3m2!1sen!2s!4v1757930474953!5m2!1sen!2s"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Julyal Corporation Map"
      ></iframe>
    </MotionContainer>
  );
}
