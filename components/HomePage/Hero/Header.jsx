import { FadeIn, Reveal } from "../../utils/animations.jsx";
import { motion, useTransform } from "framer-motion";
import { isMobile } from "react-device-detect";
import SplitLinesAnimation from "../../utils/SplitLinesAnimation.jsx";
import ActionButton from "../../utils/ActionButton.jsx";

import { PiPlantDuotone } from "react-icons/pi";
import MagneticButton from "../../MagneticButton.jsx";

const Header = ({ scrollYProgress }) => {
  const y = useTransform(scrollYProgress, [0, 0.7], ["0vh", "40vh"]);
  const scale = useTransform(scrollYProgress, [0, 0.7], ["100%", "93%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], ["100%", "0%"]);

  return (
    <motion.div
      // style={isMobile ? null : { y: carouselY, rotate, x: carouselX }}
      style={{ scale, opacity }}
      className="flex flex-col top-0 lg:flex-row  gap-y-2 max-md:pb-4 sm:pt-6 lg:pt-12 2xl:pt-16 grow w-full items-center md:items-stretch justify-center xl:gap-y-3"
    >
      <div className="flex flex-col w-full gap-y-1 md:gap-y-2 max-lg:text-center text-neutral-content ">
        <Reveal delay={0.5} duration={1.4} offset={130}>
          <motion.h3 className="text-[8vw]  font-bold leading-none opacity-60 brightness-115  uppercase   lg:text-4xl 2xl:text-5xl 3xl:text-6xl">
            Noi suntem artiștii
          </motion.h3>
        </Reveal>
        <Reveal delay={0.5} duration={1.4} offset={130}>
          <div className="inline-block ">
            <h3 className="font-black leading-none  tracking-wide  big-shoulders text-[16vw] lg:text-8xl xl:text-9xl max-xl:text-center  2xl:text-[8rem] 3xl:text-[10rem]">
              GRĂDINII TALE
            </h3>
          </div>
        </Reveal>
      </div>

      <div className="flex flex-col sm:max-lg:flex-row pb-2 max-md:gap-y-10 gap-x-3 md:pb-3 2xl:pb-4 max-lg:px-4 max-lg:text-center text-right gap-2 w-full md:gap-3 xl:gap-4 text-pretty justify-around items-center lg:items-end lg:justify-end max-w-3xl">
        <SplitLinesAnimation
          text="Proiectăm spații verzi în armonie cu natura"
          initialDelay={1}
          stagger={0.15}
          duration={1}
          textAlign="right"
          className="font-light leading-none text-base-content  tracking-normal text-xl sm:max-lg:max-w-72 lg:max-w-lg w-full sm:text-2xl lg:text-3xl 2xl:text-4xl 3xl:text-5xl"
        />

        <FadeIn
          delay={1.1}
          duration={1.3}
          offset={70}
          className="w-ful  max-sm:mx-auto  "
        >
          <MagneticButton amount={[15, 10]}>
            <ActionButton
              href="/contact"
              text="Începe un proiect"
              icon={PiPlantDuotone}
              buttonColor="bg-secondary-content"
              textColor="text-neutral-content"
            />
          </MagneticButton>
        </FadeIn>
      </div>
    </motion.div>
  );
};

export default Header;
