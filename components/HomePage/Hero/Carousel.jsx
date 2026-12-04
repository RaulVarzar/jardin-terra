import { motion, useTransform } from "framer-motion";
import Image from "next/image";

import { isMobile } from "react-device-detect";
import { FadeIn } from "../../utils/animations";

const PHOTOS = ["home2.png"];

const Carousel = ({ scrollYProgress, clipPath }) => {
  // const y = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <FadeIn
      style={{ clipPath }}
      delay={1.4}
      duration={1.3}
      offset={30}
      threshold={0.01}
      className="relative min-h-[90vh]  w-full h-full flex group p-12 z-10 overflow-hidden"
    >
      <motion.div
        // style={{ y, scale: 1.15 }}
        className=" w-full h-full brightness-90 absolute  inset-0"
      >
        <Image
          src={`/${PHOTOS[0]}`}
          alt="banner-img"
          fill={true}
          quality={100}
          loading="eager"
          className="object-bottom object-cover"
        />
      </motion.div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[25vh] bg-gradient-to-b from-transparent via-primary-content/70 to-accent"
      />
    </FadeIn>
  );
};

export default Carousel;
