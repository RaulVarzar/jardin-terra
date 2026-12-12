"use client";

import {
  useMotionTemplate,
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import { useRef } from "react";
import Accordion from "./components/Accordion";
import Header from "./components/Header";
import Description from "./components/Description";
import Photos from "./components/Photos";
import useScreenWidth from "../../utils/useScreenWidth";

const Sustainability = () => {
  const isMobile = useScreenWidth();
  const sectionRef = useRef(null);

  // GENERAL SCROLL PROGRESS
  const { scrollYProgress: sectionEnter } = useScroll({
    target: sectionRef,
    offset: ["start end", "0.1 start"],
  });
  const { scrollYProgress: topEdgeProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start -0.1"],
  });
  const { scrollYProgress: titleProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.9", "start 0"],
  });

  const topRowY = useTransform(titleProgress, [0.55, 0.8], ["110%", "0%"]);
  const bottomRowY = useTransform(titleProgress, [0.45, 0.8], ["110%", "0%"]);
  const descriptionY = useTransform(sectionEnter, [0, 1], ["18vh", "0vh"]);
  const photoY = useTransform(sectionEnter, [0, 1], ["40vh", "0vh"]);
  const photoYY = useTransform(sectionEnter, [0, 1], ["39vh", "-5vh"]);

  const sectionY = useTransform(sectionEnter, [0, 1], ["50vh", "0vh"]);
  const topEdgeAngle = useTransform(topEdgeProgress, [0.5, 1], ["14vh", "0vh"]);
  const topEdgeClip = useMotionTemplate`polygon(0 ${topEdgeAngle}, 100% 0, 100% 100%, 0 100%)`;

  return (
    <section ref={sectionRef} className={!isMobile ? "-mt-[135vh]" : ""}>
      <motion.div style={!isMobile && { y: sectionY }}>
        {/* <motion.h1
          style={{ y: titleY }}
          className="mx-auto w-full borde text-secondary-content text-[8vw] opacity-20 saturate-[70%] tracking-wide font-bold text-center  leading-none"
        >
          SUSTENABILITATE
        </motion.h1> */}
        <motion.div
          id="sustenabilitate"
          style={!isMobile ? { clipPath: topEdgeClip } : undefined}
          className={
            "flex flex-col px-3 sm:px-6 md:px-12 lg:px-16 relative justify-center bg-secondary z-10 shadow-lg rounded-b-3xl pb-[15vh] gap-8 md:gap-12 xl:gap-16 2xl:gap-24  " +
            (isMobile ? " mt-36" : " ")
          }
        >
          <MainContent
            topRowY={topRowY}
            bottomRowY={bottomRowY}
            descriptionY={descriptionY}
            photoY={photoY}
            photoYY={photoYY}
          />
          <Accordion />
        </motion.div>
      </motion.div>
    </section>
  );
};

const MainContent = ({
  topRowY,
  bottomRowY,
  descriptionY,
  photoY,
  photoYY,
}) => {
  return (
    <div className="flex flex-col items-center relative pt-16 md:pt-24 xl:pt-48 gap-y-16  sm:gap-y-24 md:gap-y-32 xl:gap-y-48">
      <motion.div
        // style={{ y: titleY, opacity: titleOpacity }}
        className="max-md:pt-12 md:top-[10vh] 2xl:top-[15vh] w-full  gap-y-4 items-between justify-start z-10 flex flex-col  "
      >
        <div className="flex flex-col-reverse px-1.5 sm:px-8 lg:flex-row gap-y-4 justify-start max-w-[2200px] mx-auto w-full items-start text-center lg:text-left">
          <Description descriptionY={descriptionY} />
          <Header topRowY={topRowY} bottomRowY={bottomRowY} />
        </div>
      </motion.div>

      <Photos photoY={photoY} photoYY={photoYY} />
    </div>
  );
};

export default Sustainability;
