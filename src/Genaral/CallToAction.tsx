
import { motion } from "motion/react";
import { phone_number, whatsapp_number } from "./secret";

const CallToAction = () => {
  return (
    <div className="fixed bottom-4 left-0 z-50 flex w-full items-center justify-between px-4 md:hidden pointer-events-none">
      <WhatsappBtn />
      <CallBtn />
    </div>
  );
};

export default CallToAction;

const WhatsappBtn = () => {
  return (
    <motion.a
      href={`https://wa.me/${whatsapp_number}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="pointer-events-auto flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_5px_25px_rgba(0,0,0,0.3)]"
      animate={{
        y: [0, -5, 0],
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
    >
      <img
        src="https://i.pinimg.com/1200x/74/15/d0/7415d00f6b719e40a4b1f9a75fc7eea5.jpg"
        alt="WhatsApp"
        className="h-full w-full object-cover"
      />
    </motion.a>
  );
};

const CallBtn = () => {
  return (
    <motion.a
      href={`tel:${phone_number}`}
      aria-label="Call now"
      className="pointer-events-auto flex h-[68px] w-[68px] items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-white shadow-[0_5px_25px_rgba(0,0,0,0.3)]"
      animate={{
        y: [0, -5, 0],
        scale: [1, 1.04, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.3,
      }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.92 }}
    >
      <img
        src="https://i.pinimg.com/736x/43/ac/f9/43acf98fb59be0b2aa824a682b8a2dc8.jpg"
        alt="Call"
        className="h-full w-full object-cover"
      />
    </motion.a>
  );
};
