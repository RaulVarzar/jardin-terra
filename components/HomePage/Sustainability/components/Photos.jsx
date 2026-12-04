import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const Photos = ({ photoY, photoYY }) => {
  const cardsRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: cardsRef,
    offset: ["start end", "end 0"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const isInView = useInView(cardsRef, { margin: "-15%" });
  const clipVariants = {
    hidden: {
      clipPath: "inset(90% 0% 0% 0% round 12vw)",
    },
    show: {
      clipPath: "inset(0% 0% 0% 0% round 1vw)",
      transition: {
        duration: 2.1,
        ease: [0.7, 0, 0.3, 1],
      },
    },
  };

  return (
    <div
      ref={cardsRef}
      className="relative w-full px-2 flex gap-y-16 gap-x-12 xl:gap-y-24 flex-col lg:flex-row items-center justify-center z-20 mx-auto pb-12 min-h-scree"
    >
      <motion.div
        style={{ y: photoY }}
        variants={clipVariants}
        initial="hidden"
        animate={isInView && "show"}
        className="lg:w-1/2 h-full max-w-5xl overflow-hidden aspect-5/4"
      >
        <motion.img
          style={{ y: imageY, scale: 1.35 }}
          src="/images/sustenabilitate/main.jpg"
          alt="sustenabilitate-img-1"
          className="w-full h-full object-cover"
        />
      </motion.div>
      <motion.div
        style={{ y: photoYY }}
        variants={clipVariants}
        initial="hidden"
        animate={isInView && "show"}
        className="lg:w-1/2 h-full max-w-5xl overflow-hidden aspect-5/4 -translate-y-[15%]"
      >
        <motion.img
          style={{ y: imageY, scale: 1.35 }}
          src="/images/sustenabilitate/main2.jpg"
          alt="sustenabilitate-img-2"
          className="w-full h-full object-cover"
        />
      </motion.div>
    </div>
  );
};

export default Photos;
