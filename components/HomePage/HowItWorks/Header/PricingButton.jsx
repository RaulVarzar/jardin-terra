import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import ModalContent from "./ModalContent";
import MagneticButton from "../../../MagneticButton";
import { FiArrowRight } from "react-icons/fi";
import { BsThreeDots } from "react-icons/bs";

import { FadeIn } from "../../../utils/animations.jsx";

const PricingButton = () => {
  const [open, setOpen] = useState(false);
  const isMobile = false;
  const [hovering, setHovering] = useState(false);

  return (
    <motion.div className="grid place-items-center relative mt-8 mb-12">
      <FadeIn delay={0.1} duration={1.1} offset={70} threshold={0.1}>
        <MagneticButton amount={[18, 12]} magnify={1.1}>
          <motion.button
            animate={{ width: hovering ? "auto" : "fit-content" }} // or px values
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            layoutId="one"
            className="relative overflow-hidden flex flex-row gap-3 sm:gap-4 lg:gap-6 items-center text-neutral-content pl-5 pr-4 sm:pl-8 sm:pr-6 lg:pl-12 lg:pr-8 py-3  sm:py-4  lg:py-7 shadow-sm action-border bg-accent-content rounded-full cursor-pointer"
            onHoverStart={() => setHovering(true)}
            onHoverEnd={() => setHovering(false)}
            onClick={() => setOpen(true)}
            key={open}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="text-base md:text-sm 2xl:text-lg font-normal tracking-wider z-10 transition-colors duration-500  text-neutral-content"
            >
              Cum stabilim costurile
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <BsThreeDots
                aria-hidden="true"
                className="relative z-10 text-lg md:text-xl"
              />
            </motion.span>
          </motion.button>
        </MagneticButton>
      </FadeIn>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[9999] flex items-center justify-center">
            <motion.div
              className="relative overflow-hidden z-[999] px-3"
              layoutId="one"
            >
              <ModalContent />
            </motion.div>
            <motion.div
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 cursor-pointer backdrop-blur-sm backdrop-brightness-50"
            ></motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PricingButton;
