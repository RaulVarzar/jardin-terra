"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { STEPS } from "../../../utils/data";
import useScreenWidth from "../../../utils/useScreenWidth";

const StepsScrollCarousel = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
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
  const activeSegmentProgress = useTransform(carouselProgress, (progress) =>
    progress >= 1 ? "100%" : `${((progress * STEPS.length) % 1) * 100}%`,
  );
  useMotionValueEvent(carouselProgress, "change", (progress) => {
    const nextIndex = Math.min(
      Math.floor(progress * STEPS.length),
      STEPS.length - 1,
    );
    setActiveIndex((currentIndex) =>
      currentIndex === nextIndex ? currentIndex : nextIndex,
    );
  });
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
                isMobile={isMobile}
              />
            ))}
          </motion.div>
        </motion.div>
        <div
          role="progressbar"
          aria-label="Progresul etapelor"
          aria-valuemin={1}
          aria-valuemax={STEPS.length}
          aria-valuenow={activeIndex + 1}
          className="pointer-events-none absolute bottom-3 sm:bottom-6 left-1/2 z-20 flex w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2 gap-1 sm:gap-2"
        >
          {STEPS.map((step, index) => {
            const segmentProgress =
              index < activeIndex
                ? "100%"
                : index === activeIndex
                  ? activeSegmentProgress
                  : "0%";

            return (
              <div
                key={step.title}
                aria-hidden="true"
                className="h-1 flex-1 overflow-hidden rounded-sm bg-secondary-content"
              >
                <motion.span
                  className="block h-full rounded-sm bg-neutral-content brightness-65"
                  style={{ width: segmentProgress }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const StepSlide = ({
  step,
  index,
  numberOfSteps,
  carouselProgress,
  isMobile,
}) => {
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
      className="grid h-full min-h-0 shrink-0 content-start grid-rows-[auto_auto] items-start gap-4  px-4 pt-6 lg:py-[5dvh] md:grid-cols-[1.2fr_0.8fr] md:grid-rows-1 md:content-normal md:items-center md:gap-6 md:px-12 md:pt-0 xl:gap-8 xl:px-36 2xl:px-48 3xl:px-60"
      style={{
        flex: `0 0 ${100 / numberOfSteps}%`,
        "--card-viewport-progress": viewportProgress,
      }}
    >
      <div className="relative h-[30dvh] max-h-[30dvh] min-h-0 w-full overflow-hidden rounded-2xl sm:aspect-[5/4] sm:h-auto sm:max-h-[38dvh] sm:max-w-[47.5dvh] sm:justify-self-center md:max-h-[70dvh] md:max-w-[80dvh] md:aspect-4/5 2xl:max-h-[80dvh] 2xl:max-w-[80dvh]">
        <motion.div
          style={!isMobile ? { x: imageX, scale: 1.18 } : undefined}
          className="absolute inset-0 will-change-transform"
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

      <div className="flex min-h-0 h-auto flex-col justify-start pb-4 md:h-full md:max-h-[70dvh] md:justify-start md:pb-0 md:pt-8">
        <p className="mb-0 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-neutral-content/55 sm:text-xs">
          Etapa {String(index + 1).padStart(2, "0")} /{" "}
          {String(numberOfSteps).padStart(2, "0")}
        </p>
        <h2 className="mb-2 text-3xl font-black uppercase leading-tight tracking-wide text-neutral-content big-shoulders sm:text-4xl md:mb-4 md:text-6xl lg:text-7xl 2xl:text-8xl">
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
