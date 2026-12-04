"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { STEPS } from "../../../utils/data";
import useScreenWidth from "../../../utils/useScreenWidth";

const StepsScrollCarousel = () => {
  const sectionRef = useRef(null);
  const isMobile = useScreenWidth();
  const endHoldScreens = isMobile ? 0.05 : 0.95;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const horizontalTravelProgress =
    (STEPS.length - 1) / (STEPS.length - 1 + endHoldScreens);
  const endX = `-${((STEPS.length - 1) / STEPS.length) * 100}%`;
  const carouselProgress = useTransform(
    scrollYProgress,
    [0, horizontalTravelProgress, 1],
    [0, 1, 1],
  );
  const x = useTransform(carouselProgress, [0, 1], ["0%", endX]);
  const scale = useTransform(
    scrollYProgress,
    [horizontalTravelProgress, 1],
    [1, isMobile ? 1 : 0.75],
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: `${(STEPS.length + endHoldScreens) * 100}svh` }}
    >
      <div className="sticky top-0 z-0 h-dvh w-full overflow-hidden">
        <motion.div style={{ scale }} className="h-full w-full">
          <motion.div
            style={{ x, width: `${STEPS.length * 100}%` }}
            className="flex h-full"
          >
            {STEPS.map((step, index) => (
              <StepSlide
                key={step.title}
                step={step}
                index={index}
                numberOfSteps={STEPS.length}
                carouselProgress={carouselProgress}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const StepSlide = ({ step, index, numberOfSteps, carouselProgress }) => {
  const transitionCount = Math.max(numberOfSteps - 1, 1);
  const viewportProgress = useTransform(
    carouselProgress,
    [(index - 1) / transitionCount, (index + 1) / transitionCount],
    [0, 1],
  );
  const imageX = useTransform(viewportProgress, [0, 1], ["-20%", "20%"]);

  return (
    <motion.article
      aria-label={`Etapa ${String(index + 1).padStart(2, "0")} din ${String(numberOfSteps).padStart(2, "0")}: ${step.title}`}
      className="grid h-full min-h-0 shrink-0 grid-rows-[minmax(0,0.8fr)_minmax(0,1fr)] items-center gap-4 px-4 py-[5dvh] md:grid-cols-[1.2fr_0.8fr] md:grid-rows-1 md:gap-6 md:px-12 xl:gap-8 xl:px-36 2xl:px-48 3xl:px-60"
      style={{
        flex: `0 0 ${100 / numberOfSteps}%`,
        "--card-viewport-progress": viewportProgress,
      }}
    >
      <div className="relative h-full max-h-[30dvh] min-h-0 w-full overflow-hidden rounded-2xl sm:aspect-[5/4] sm:h-auto sm:max-h-[38dvh] sm:max-w-[47.5dvh] sm:justify-self-center md:max-h-[70dvh] md:max-w-[80dvh] 2xl:aspect-square 2xl:max-h-[80dvh] 2xl:max-w-[80dvh]">
        <motion.div
          style={{ x: imageX, scale: 1.18 }}
          className="absolute inset-0"
        >
          <Image
            src={`/images/how-it-works/${step.image}`}
            alt={step.title}
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover"
          />
        </motion.div>
      </div>

      <div className="flex min-h-0 h-full flex-col justify-center pb-4 md:max-h-[70dvh] md:justify-start md:pb-0 md:pt-8">
        <p className="mb-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-neutral-content/55 sm:text-xs">
          Etapa {String(index + 1).padStart(2, "0")} /{" "}
          {String(numberOfSteps).padStart(2, "0")}
        </p>
        <h2 className="mb-3 text-3xl font-black uppercase leading-tight tracking-wider text-neutral-content big-shoulders sm:text-4xl md:mb-4 md:text-6xl lg:text-7xl 2xl:text-8xl">
          {step.title}
        </h2>
        <div className="space-y-2 text-xs font-light leading-snug tracking-wide text-neutral-content/75 sm:space-y-3 sm:text-sm md:space-y-4 md:text-base 2xl:text-xl">
          {step.content.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{paragraph}</p>
          ))}
        </div>
      </div>
    </motion.article>
  );
};

export default StepsScrollCarousel;
