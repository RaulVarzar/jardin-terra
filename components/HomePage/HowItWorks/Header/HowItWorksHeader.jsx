"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import PricingButton from "./PricingButton.jsx";

import { useRef } from "react";
import useScreenWidth from "../../../utils/useScreenWidth";
import TitleRowReveal from "../../../utils/TitleRowReveal";
import WordOpacityAnimation from "../../../utils/WordOpacityAnimation";

export const HowItWorksHeader = () => {
  const exitHelper = useRef(null);
  const elementRef = useRef(null);
  const isMobile = useScreenWidth();

  // const { scrollYProgress } = useScroll({
  //   target: exitHelper,
  //   offset: ["end 0.7", "end 0.5"],
  // });
  // const { scrollYProgress: headerExit } = useScroll({
  //   target: exitHelper,
  //   offset: ["start end", "end 0.5"],
  // });
  // const { scrollYProgress: elementProgress } = useScroll({
  //   target: elementRef,
  //   offset: ["start end", "start"],
  // });

  // const opacity = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);
  // const scale = useTransform(scrollYProgress, [0, 1], ["100%", "97%"]);
  // const y = useTransform(elementProgress, [0, 1], ["20vh", "0vh"]);
  // const exitY = useTransform(headerExit, [0, 1], ["0vh", "-15vh"]);

  return (
    <>
      <motion.div
        // style={{ opacity, y }}
        ref={elementRef}
        className={
          "flex gap-3 lg:gap-12 xl:gap-16 3xl:gap-10 sm:px-12  relative top-[0vh] z-1 mx-auto inset-x-0 2xl:min-w-[1200px] px-4 md:px-10 xl:px-16 2xl:px-32 3xl:px-48 max-w-[2560px] flex-col md:flex-row w-full  md:items-start justify-center items-center pt-[20vh] lg:pt-[30vh] mb-12 xl:mb-16 " +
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
    <TitleRowReveal className="flex w-full flex-wrap items-baseline gap-x-3  text-left md:text-left big-shoulders text-neutral-content leading-none tracking-tight uppercase">
      <TitleRowReveal.Row
        startThreshold={0.2}
        endThreshold={0.45}
        className="text-[23vw] font-bold  md:text-9xl lg:text-[8rem]  2xl:text-[7.5vw] 3xl:text-[8.5vw]"
      >
        Modul de
      </TitleRowReveal.Row>
      <TitleRowReveal.Row
        startThreshold={0.2}
        endThreshold={0.45}
        className="text-[30vw] font-bold  md:text-[9rem] lg:text-[11rem]  2xl:text-[7.5vw] 3xl:text-[8.5vw]"
      >
        lucru
      </TitleRowReveal.Row>
    </TitleRowReveal>
  );
};

export default HowItWorksHeader;

const HowItWorksIntro = () => {
  return (
    <motion.span className="  w-full flex flex-row flex-wrap md:mt-8 xl:mt-12 justify-end max-w-lg 2xl:max-w-xl 3xl:max-w-[600px] ">
      <WordOpacityAnimation
        startThreshold={0.3}
        completeThreshold={0.83}
        startOpacity={0.0}
        blur
        blurAmount={3}
        blurStartThreshold={0.32}
        blurCompleteThreshold={0.88}
        text="Înainte de a trece la lopată și săpăligă, analizăm dimensiunile și forma
        spațiului tău verde. Apoi, ascultăm cu atenție dorințele tale și începem
        proiectarea grădinii."
        className="text-right text-pretty text-3xl md:text-2xl lg:text-4xl xl:text-5xl 3xl:text-5xl big-shoulders text-base-content font-medium leading-tight tracking-normal"
      />
    </motion.span>
  );
};
