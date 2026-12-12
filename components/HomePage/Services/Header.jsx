import { useRef } from "react";
import { useScroll, motion, useTransform } from "framer-motion";
import CharacterReveal from "./CharacterReveal";

const Header = () => {
  const sectionRef = useRef(null);
  const trackedRef = useRef(null);

  const { scrollYProgress: totalProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end"],
  });

  const { scrollYProgress: characterRevealProgress } = useScroll({
    target: trackedRef,
    offset: ["start 0.45", " end "],
  });

  const { scrollYProgress: titleProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "start 0"],
  });

  const { scrollYProgress: exitProgress } = useScroll({
    target: sectionRef,
    offset: ["end 0.6", "end 0.45"],
  });

  const exitOpacity = useTransform(exitProgress, [0, 1], [1, 0]);
  const exitY = useTransform(totalProgress, [0, 1], ["30vh", "-5vh"]);
  const titleY = useTransform(titleProgress, [0.5, 0.8], ["110%", "0%"]);
  const dividerScaleX = useTransform(titleProgress, [0.5, 1], [0, 1]);
  const contentOpacity = useTransform(titleProgress, [0.5, 0.9], [0, 1]);
  const titleOpacity = useTransform(titleProgress, [0.4, 0.7], [0, 1]);
  const dividerOpacity = useTransform(titleProgress, [0.5, 0.8], [0, 1]);

  return (
    <motion.div ref={sectionRef} className="relative">
      <motion.div className="relative ">
        <motion.div
          // style={{ opacity: exitOpacity, y: exitY }}
          className=" pt-[5vh] min-h-screen -mt-[90vh] px-2 sm:px-4 lg:px-10 xl:px-16 2xl:px-24 will-change-transform sticky top-0 flex flex-col items-start justify-center gap-4 lg:gap-6 2xl:gap-8 mx-auto -z-0 w-screen "
        >
          <div className="overflow-hidden ">
            <motion.h3
              style={{ y: titleY, opacity: titleOpacity }}
              className="font-black leading-none tracking-wide text-left text-[12vw] md:text-[9vw] max-w-[80vw] big-shoulders text-neutral-content"
            >
              SERVICIILE NOASTRE
            </motion.h3>
          </div>
          <motion.div className="flex w-full flex-col items-start gap-4 lg:gap-6 2xl:gap-8">
            <motion.div
              style={{ scaleX: dividerScaleX, opacity: dividerOpacity }}
              className="h-[1px] w-full origin-left bg-neutral-content/20"
            />

            <motion.div
              style={{ opacity: contentOpacity }}
              className="max-w-sm sm:max-w-lg md:max-w-3xl lg:max-w-4xl xl:max-w-5xl px-1 lg:px-2"
            >
              <CharacterReveal progress={characterRevealProgress} />
            </motion.div>
          </motion.div>
        </motion.div>
        <div
          className="h-[120vh] mt-[10vh] mb-[0vh] w-0 bg-red-500"
          ref={trackedRef}
        ></div>
      </motion.div>
    </motion.div>
  );
};

export default Header;
