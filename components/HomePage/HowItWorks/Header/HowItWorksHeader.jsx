"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import PricingButton from "./PricingButton.jsx";

import { useRef } from "react";
import { TextReveal } from "../../../utils/animations.jsx";
import useScreenWidth from "../../../utils/useScreenWidth";
import SplitLinesAnimation from "../../../utils/SplitLinesAnimation.jsx";

const titleVariants = {
  hidden: {
    y: "10%",
    filter: "blur(10px)",
    opacity: 0,
    transition: { duration: 0.7, delay: 0.1, ease: [0.45, 0, 0.15, 1] },
  },
  visible: {
    y: "0%",
    filter: "blur(0px)",
    opacity: 1,
    transition: { duration: 1.2, delay: 0.2, ease: [0.45, 0, 0.15, 1] },
  },
  exit: {
    y: "15%",
    filter: "blur(10px)",
    opacity: 0,
    transition: { duration: 0.8, delay: 0, ease: [0.45, 0, 0.15, 1] },
  },
};

export const HowItWorksHeader = () => {
  const exitHelper = useRef(null);
  const elementRef = useRef(null);
  const isMobile = useScreenWidth();

  const { scrollYProgress } = useScroll({
    target: exitHelper,
    offset: ["end 0.7", "end 0.5"],
  });
  const { scrollYProgress: headerExit } = useScroll({
    target: exitHelper,
    offset: ["start end", "end 0.5"],
  });
  const { scrollYProgress: elementProgress } = useScroll({
    target: elementRef,
    offset: ["start end", "start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  const scale = useTransform(scrollYProgress, [0, 1], ["100%", "97%"]);
  const y = useTransform(elementProgress, [0, 1], ["20vh", "0vh"]);
  const exitY = useTransform(headerExit, [0, 1], ["0vh", "-15vh"]);

  return (
    <>
      <motion.div
        // style={{ opacity, y }}
        ref={elementRef}
        className={
          "flex gap-3 lg:gap-12 xl:gap-16 3xl:gap-10 sm:px-12  relative top-[0vh] z-1 mx-auto inset-x-0 2xl:min-w-[1200px] px-4 md:px-20 xl:px-36 2xl:px-48 3xl:px-48 max-w-[2560px] flex-col md:flex-row w-full justify-center items-center pt-[20vh] lg:pt-[30vh] mb-12 xl:mb-16 " +
          (isMobile ? " " : " ")
        }
      >
        <motion.div className="flex flex-col z-[100] justify- w-full h-full items-start ">
          <HowItWorksTitle />
          <PricingButton />
        </motion.div>
        <HowItWorksIntro />
      </motion.div>
      <div ref={exitHelper} className="md:h-[1vh] w-full " />
    </>
  );
};

const HowItWorksTitle = () => {
  return (
    <TextReveal duration={0.9} threshold={10}>
      <motion.h3 className="text-7xl font-black text-left md:text-left big-shoulders text-neutral-content leading-none uppercase md:text-8xl xl:text-8xl  2xl:text-[5.6vw]">
        Modul de lucru
      </motion.h3>
    </TextReveal>
  );
};

export default HowItWorksHeader;

const HowItWorksIntro = () => {
  return (
    <motion.span className="  w-full flex flex-row flex-wrap  justify-end max-w-lg 2xl:max-w-xl 3xl:max-w-[720px] ">
      <SplitLinesAnimation
        initialDelay={0.1}
        duration={1}
        once={true}
        margin={15}
        textAlign="right"
        text="Înainte de a trece la lopată și săpăligă, analizăm dimensiunile și forma
        spațiului tău verde. Apoi, ascultăm cu atenție dorințele tale și începem
        proiectarea grădinii. Suntem consultanții peisagiști pe care te poți
        baza pentru a avea propriul tău colț de natură, în armonie cu nevoile
        tale personale sau profesionale."
        className="text-center xl:text-md 2xl:text-lg 3xl:text-2xl  text-base-content font-light leading-tight tracking-tight  text-base"
      />
    </motion.span>
  );
};
